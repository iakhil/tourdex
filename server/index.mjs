import http from 'node:http';
import OpenAI from 'openai';

const port = Number(process.env.PORT || 8787);
const model = process.env.OPENAI_MODEL || 'gpt-5.6-luna';
const maxImageBytes = 7_000_000;
const rateWindowMs = 60_000;
const rateLimit = 20;
const clients = new Map();

const landmarkSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    identified: { type: 'boolean' },
    name: { type: 'string' },
    localName: { type: 'string' },
    category: { type: 'string' },
    city: { type: 'string' },
    country: { type: 'string' },
    built: { type: 'string' },
    era: { type: 'string' },
    summary: { type: 'string' },
    story: { type: 'string' },
    architecture: { type: 'array', items: { type: 'string' }, minItems: 2, maxItems: 6 },
    funFacts: { type: 'array', items: { type: 'string' }, minItems: 2, maxItems: 4 },
    visitingTip: { type: 'string' },
    confidence: { type: 'number', minimum: 0, maximum: 1 },
  },
  required: ['identified', 'name', 'localName', 'category', 'city', 'country', 'built', 'era', 'summary', 'story', 'architecture', 'funFacts', 'visitingTip', 'confidence'],
};

function send(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  });
  res.end(JSON.stringify(body));
}

async function readJson(req) {
  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (body.length > maxImageBytes * 1.5) throw new Error('Image is too large.');
  }
  return JSON.parse(body || '{}');
}

function isRateLimited(address) {
  const now = Date.now();
  const previous = clients.get(address) || [];
  const active = previous.filter((time) => now - time < rateWindowMs);
  active.push(now);
  clients.set(address, active);
  return active.length > rateLimit;
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204, {});
  if (req.method === 'GET' && req.url === '/health') return send(res, 200, { ok: true, model });
  if (req.method !== 'POST' || req.url !== '/analyze') return send(res, 404, { error: 'Not found' });

  if (!process.env.OPENAI_API_KEY) return send(res, 503, { error: 'The server is missing OPENAI_API_KEY.' });
  if (isRateLimited(req.socket.remoteAddress || 'unknown')) return send(res, 429, { error: 'Too many scans. Try again in a minute.' });

  try {
    const { imageBase64, coordinates } = await readJson(req);
    if (typeof imageBase64 !== 'string' || !imageBase64.length) return send(res, 400, { error: 'imageBase64 is required.' });
    if (Buffer.byteLength(imageBase64, 'base64') > maxImageBytes) return send(res, 413, { error: 'Image is too large.' });

    const locationContext = coordinates && Number.isFinite(coordinates.latitude) && Number.isFinite(coordinates.longitude)
      ? `The photo was taken near latitude ${coordinates.latitude}, longitude ${coordinates.longitude}. Use this only as supporting identification context.`
      : 'No location context is available.';

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model,
      store: false,
      instructions: `You are Tourdex, an expert visual field guide for buildings, monuments, public art, and notable places. Identify only what the image and location reasonably support. Never invent an exact identity. If uncertain, set identified false, use "Unidentified place" as the name, describe the visible architectural category, keep confidence below 0.45, and explain what additional angle or signage would help. When identified, be vivid, concise, culturally respectful, and historically careful. Treat visiting details as general guidance, not guaranteed live information. Return all text in English except localName, which may use the locally appropriate script.`,
      input: [{
        role: 'user',
        content: [
          { type: 'input_text', text: `${locationContext}\nCreate a compact Tourdex field entry for the place in this image.` },
          { type: 'input_image', image_url: `data:image/jpeg;base64,${imageBase64}`, detail: 'high' },
        ],
      }],
      text: {
        format: {
          type: 'json_schema',
          name: 'tourdex_landmark_entry',
          strict: true,
          schema: landmarkSchema,
        },
      },
    });

    const entry = JSON.parse(response.output_text);
    return send(res, 200, entry);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Landmark analysis failed.';
    console.error(message);
    return send(res, 500, { error: 'The scan could not be completed. Please try another angle.' });
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log(`Tourdex API listening on http://0.0.0.0:${port}`);
});

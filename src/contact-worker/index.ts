/**
 * TrackVault Contact Form Proxy Worker
 * Receives form submissions from the frontend and forwards them to Formspree.
 * Keeps the Formspree endpoint and ID server-side.
 */

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xbgrlvge';

const ALLOWED_ORIGINS = [
  'http://localhost:5173',
  'https://trackvault-contact.cliftonweatherapp.workers.dev',
  'https://trackvault.vercel.app',
];

interface FormBody {
  name: string;
  email: string;
  reason: string;
  message: string;
}

function isValidOrigin(origin: string | null): boolean {
  if (!origin) return false;
  return ALLOWED_ORIGINS.includes(origin);
}

function isValidBody(body: unknown): body is FormBody {
  if (!body || typeof body !== 'object') return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.name === 'string' && b.name.trim().length > 0 &&
    typeof b.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email) &&
    typeof b.reason === 'string' && b.reason.trim().length > 0 &&
    typeof b.message === 'string' && b.message.trim().length >= 12
  );
}

export default {
  async fetch(request: Request): Promise<Response> {
    const origin = request.headers.get('origin');
    const url = new URL(request.url);

    // Only accept POST or OPTIONS to /contact
    if (url.pathname !== '/contact') {
      return new Response(JSON.stringify({ error: 'Not found' }), {
        status: 404,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': origin ?? '*',
        },
      });
    }

    // Handle preflight OPTIONS requests
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': origin ?? '*',
          'Access-Control-Allow-Methods': 'POST',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Max-Age': '86400',
        },
      });
    }

    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), {
        status: 405,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': origin ?? '*',
        },
      });
    }

    // Block requests from untrusted origins
    if (!isValidOrigin(origin)) {
      return new Response(JSON.stringify({ error: 'Forbidden' }), {
        status: 403,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': origin ?? '*',
        },
      });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!isValidBody(body)) {
      return new Response(JSON.stringify({ error: 'Invalid form data' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Forward to Formspree
    const formspreeResponse = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: body.name,
        email: body.email,
        reason: body.reason,
        message: body.message,
      }),
    });

    const data = await formspreeResponse.json();

    return new Response(JSON.stringify(data), {
      status: formspreeResponse.status,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': origin ?? '*',
      },
    });
  },
};

import { type ContactRequestPayload, handleContactSubmission } from '../lib/contactMailer.ts';

interface VercelRequestLike {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
}

interface VercelResponseLike {
  status: (code: number) => VercelResponseLike;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

export default async function handler(req: VercelRequestLike, res: VercelResponseLike) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ ok: false, error: 'Método no permitido.' });
    return;
  }

  let payload: ContactRequestPayload = {};
  if (typeof req.body === 'string') {
    try {
      payload = JSON.parse(req.body) as ContactRequestPayload;
    } catch {
      res.status(400).json({ ok: false, error: 'Formato JSON inválido.' });
      return;
    }
  } else if (req.body && typeof req.body === 'object') {
    payload = req.body as ContactRequestPayload;
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp = Array.isArray(forwarded)
    ? forwarded[0]
    : typeof forwarded === 'string'
      ? forwarded.split(',')[0].trim()
      : req.socket?.remoteAddress || 'unknown';

  const result = await handleContactSubmission(payload, clientIp);
  res.status(result.status).json(result.body);
}

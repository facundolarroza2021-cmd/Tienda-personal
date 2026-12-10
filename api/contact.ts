const ALLOWED_SERVICES = new Set(['Web', 'Software', 'B2B', 'Consultoría']);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

interface ContactRequestPayload {
  name?: unknown;
  email?: unknown;
  service?: unknown;
  message?: unknown;
  website?: unknown;
}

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

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function checkRateLimit(clientIp: string): boolean {
  const now = Date.now();
  if (rateLimitStore.size > 500) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (entry.resetAt <= now) {
        rateLimitStore.delete(key);
      }
    }
  }

  const existing = rateLimitStore.get(clientIp);
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(clientIp, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  existing.count += 1;
  return true;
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

  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    res.status(200).json({ ok: true, message: 'Consulta recibida.' });
    return;
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp = Array.isArray(forwarded)
    ? forwarded[0]
    : typeof forwarded === 'string'
      ? forwarded.split(',')[0].trim()
      : req.socket?.remoteAddress || 'unknown';

  if (!checkRateLimit(clientIp)) {
    res.status(429).json({
      ok: false,
      code: 'RATE_LIMITED',
      error: 'Demasiados envíos en pocos minutos. Intentá nuevamente más tarde.',
    });
    return;
  }

  const rawName = typeof payload.name === 'string' ? stripHeaderBreaks(payload.name) : '';
  const rawEmail = typeof payload.email === 'string' ? stripHeaderBreaks(payload.email) : '';
  const rawService =
    typeof payload.service === 'string' ? stripHeaderBreaks(payload.service) : 'Web';
  const rawMessage = typeof payload.message === 'string' ? payload.message.trim() : '';

  if (rawName.length < 2 || rawName.length > 100) {
    res.status(400).json({ ok: false, code: 'VALIDATION_ERROR', error: 'Ingresá un nombre válido.' });
    return;
  }

  if (!EMAIL_REGEX.test(rawEmail) || rawEmail.length > 254) {
    res.status(400).json({ ok: false, code: 'VALIDATION_ERROR', error: 'Ingresá un correo válido.' });
    return;
  }

  const safeService = ALLOWED_SERVICES.has(rawService) ? rawService : 'Web';

  if (rawMessage.length < 10 || rawMessage.length > 3000) {
    res.status(400).json({
      ok: false,
      code: 'VALIDATION_ERROR',
      error: 'El mensaje debe tener entre 10 y 3000 caracteres.',
    });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    res.status(503).json({
      ok: false,
      code: 'EMAIL_NOT_CONFIGURED',
      error:
        'Falta configurar RESEND_API_KEY en las variables de entorno del servidor (y hacer Redeploy en Vercel).',
    });
    return;
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'fwsagencia2026@gmail.com';
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || 'FWS Web <onboarding@resend.dev>';

  const safeHtmlName = escapeHtml(rawName);
  const safeHtmlEmail = escapeHtml(rawEmail);
  const safeHtmlService = escapeHtml(safeService);
  const safeHtmlMessage = escapeHtml(rawMessage).replace(/\n/g, '<br />');

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: rawEmail,
        subject: `Nueva consulta FWS — ${safeService} (${rawName})`,
        text: [
          `Nueva consulta desde fwsagencia.com`,
          `Nombre: ${rawName}`,
          `Correo: ${rawEmail}`,
          `Categoría: ${safeService}`,
          '',
          'Mensaje:',
          rawMessage,
        ].join('\n'),
        html: `
          <div style="font-family: Arial, sans-serif; color: #111111; line-height: 1.5; max-width: 560px;">
            <h2 style="margin: 0 0 16px; font-size: 18px;">Nueva consulta web — FWS</h2>
            <p style="margin: 4px 0;"><strong>Nombre:</strong> ${safeHtmlName}</p>
            <p style="margin: 4px 0;"><strong>Correo:</strong> ${safeHtmlEmail}</p>
            <p style="margin: 4px 0;"><strong>Categoría:</strong> ${safeHtmlService}</p>
            <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 16px 0;" />
            <p style="margin: 0; white-space: normal;">${safeHtmlMessage}</p>
          </div>
        `,
      }),
    });

    if (!response.ok) {
      const errData = (await response.json().catch(() => ({}))) as { message?: string };
      const msg = typeof errData.message === 'string' ? errData.message : '';

      if (msg.toLowerCase().includes('only send testing emails')) {
        res.status(403).json({
          ok: false,
          code: 'RESEND_SANDBOX_RESTRICTION',
          error:
            'Resend está en modo prueba: verificá el dominio fwsagencia.com en resend.com o usá la misma cuenta de Gmail en Resend.',
        });
        return;
      }

      if (response.status === 401 || response.status === 403) {
        res.status(502).json({
          ok: false,
          code: 'INVALID_CREDENTIALS',
          error:
            'La clave RESEND_API_KEY o el remitente CONTACT_FROM_EMAIL no están autorizados en Resend.',
        });
        return;
      }

      res.status(502).json({
        ok: false,
        code: 'UPSTREAM_ERROR',
        error: 'No pudimos entregar el correo en este momento. Probá por WhatsApp o correo directo.',
      });
      return;
    }

    res.status(200).json({
      ok: true,
      message: 'Consulta enviada correctamente.',
    });
  } catch {
    res.status(502).json({
      ok: false,
      code: 'NETWORK_ERROR',
      error: 'Error de conexión al enviar la consulta. Probá por WhatsApp o correo directo.',
    });
  } finally {
    clearTimeout(timeout);
  }
}

const ALLOWED_SERVICES = new Set(['Web', 'Software', 'B2B', 'Consultoría']);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

export interface ContactRequestPayload {
  name?: unknown;
  email?: unknown;
  service?: unknown;
  message?: unknown;
  website?: unknown;
}

export interface ContactResult {
  status: number;
  body: {
    ok: boolean;
    code?: string;
    message?: string;
    error?: string;
  };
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

export async function handleContactSubmission(
  payload: ContactRequestPayload,
  clientIp: string
): Promise<ContactResult> {
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return {
      status: 200,
      body: { ok: true, message: 'Consulta recibida.' },
    };
  }

  if (!checkRateLimit(clientIp || 'unknown')) {
    return {
      status: 429,
      body: {
        ok: false,
        code: 'RATE_LIMITED',
        error: 'Demasiados envíos en pocos minutos. Intentá nuevamente más tarde.',
      },
    };
  }

  const rawName = typeof payload.name === 'string' ? stripHeaderBreaks(payload.name) : '';
  const rawEmail = typeof payload.email === 'string' ? stripHeaderBreaks(payload.email) : '';
  const rawService =
    typeof payload.service === 'string' ? stripHeaderBreaks(payload.service) : 'Web';
  const rawMessage = typeof payload.message === 'string' ? payload.message.trim() : '';

  if (rawName.length < 2 || rawName.length > 100) {
    return {
      status: 400,
      body: { ok: false, code: 'VALIDATION_ERROR', error: 'Ingresá un nombre válido.' },
    };
  }

  if (!EMAIL_REGEX.test(rawEmail) || rawEmail.length > 254) {
    return {
      status: 400,
      body: { ok: false, code: 'VALIDATION_ERROR', error: 'Ingresá un correo válido.' },
    };
  }

  const safeService = ALLOWED_SERVICES.has(rawService) ? rawService : 'Web';

  if (rawMessage.length < 10 || rawMessage.length > 3000) {
    return {
      status: 400,
      body: {
        ok: false,
        code: 'VALIDATION_ERROR',
        error: 'El mensaje debe tener entre 10 y 3000 caracteres.',
      },
    };
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return {
      status: 503,
      body: {
        ok: false,
        code: 'EMAIL_NOT_CONFIGURED',
        error: 'El envío automático por correo todavía no está configurado en el servidor.',
      },
    };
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
          `Nueva consulta desde fws.studio`,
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
      return {
        status: 502,
        body: {
          ok: false,
          code: 'UPSTREAM_ERROR',
          error: 'No pudimos entregar el correo en este momento. Probá por WhatsApp o correo directo.',
        },
      };
    }

    return {
      status: 200,
      body: {
        ok: true,
        message: 'Consulta enviada correctamente.',
      },
    };
  } catch {
    return {
      status: 502,
      body: {
        ok: false,
        code: 'NETWORK_ERROR',
        error: 'Error de conexión al enviar la consulta. Probá por WhatsApp o correo directo.',
      },
    };
  } finally {
    clearTimeout(timeout);
  }
}

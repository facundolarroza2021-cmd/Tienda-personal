import { AlertCircle, Check, Copy, MessageCircle, Send } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';

interface ContactSectionProps {
  preselectedService: string;
}

const SERVICE_OPTIONS = ['Web', 'Software', 'B2B', 'Consultoría'];

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface SubmittedData {
  name: string;
  email: string;
  service: string;
}

interface ContactApiResponse {
  ok?: boolean;
  code?: string;
  error?: string;
}

export default function ContactSection({ preselectedService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('Web');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedData | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setService(preselectedService);
      setSubmitted(null);
      setSubmitError(null);
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Ingresá tu nombre.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Ingresá un correo válido.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Contanos brevemente qué necesitás (mínimo 10 caracteres).';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setSubmitError(null);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          service,
          message: message.trim(),
          website,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as ContactApiResponse;

      if (!response.ok || !data.ok) {
        setSubmitError(
          data.error ||
            'No pudimos enviar la consulta automáticamente. Podés enviarla por WhatsApp o correo.'
        );
        return;
      }

      setSubmitted({
        name: name.trim(),
        email: email.trim(),
        service,
      });
    } catch {
      setSubmitError(
        'No se pudo conectar con el servidor. Probá enviarnos tu consulta por WhatsApp o correo.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setWebsite('');
    setErrors({});
    setSubmitError(null);
    setSubmitted(null);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('fwsagencia2026@gmail.com');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const fallbackMailto = `mailto:fwsagencia2026@gmail.com?subject=${encodeURIComponent(
    `Consulta FWS — ${service}`
  )}&body=${encodeURIComponent(
    `Nombre: ${name.trim()}\nCorreo: ${email.trim()}\nCategoría: ${service}\n\nMensaje:\n${message.trim()}`
  )}`;

  const fallbackWhatsapp = `https://wa.me/5493454260083?text=${encodeURIComponent(
    `Hola FWS, soy ${name.trim() || 'un interesado'} (${email.trim()}). Consulta por ${service}: ${message.trim()}`
  )}`;

  return (
    <section id="contacto" className="relative py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-medium text-neutral-400">Contacto</p>
              <h2 className="font-display text-2xl lg:text-3xl font-semibold tracking-tight text-white">
                Contanos tu idea.
              </h2>
              <p className="text-sm lg:text-base text-neutral-300 leading-relaxed">
                Respondemos en menos de 24 h hábiles para coordinar una reunión breve sin costo.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3 text-sm">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="mailto:fwsagencia2026@gmail.com"
                  className="font-medium text-white hover:underline mr-1"
                >
                  fwsagencia2026@gmail.com
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-neutral-200 border border-white/15 hover:border-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
                <a
                  href="https://wa.me/5493454260083?text=Hola%20FWS%2C%20quiero%20consultar%20por%20un%20proyecto."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-neutral-950 bg-white hover:bg-neutral-200 transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
              <p className="text-xs text-neutral-400">Buenos Aires · Remoto LATAM y España</p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#0b0b0e]/90 border border-white/15 p-6 sm:p-8">
            {submitted ? (
              <div className="py-4 space-y-5" role="status" aria-live="polite">
                <div className="inline-flex items-center justify-center w-10 h-10 bg-white text-neutral-950">
                  <Check className="w-5 h-5" aria-hidden="true" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-xl font-semibold text-white">
                    Consulta enviada
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    Gracias, {submitted.name}. Recibimos tu mensaje sobre{' '}
                    <span className="text-white font-medium">{submitted.service}</span> y te
                    responderemos a{' '}
                    <span className="text-white font-medium">{submitted.email}</span> dentro de las
                    próximas 24 h hábiles.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-white border border-white/20 hover:border-white transition-colors cursor-pointer"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div
                  role="group"
                  aria-label="Categoría del proyecto"
                  className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 bg-white/[0.03] border border-white/15"
                >
                  {SERVICE_OPTIONS.map((option) => {
                    const active = service === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setService(option)}
                        className={`px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-white text-neutral-950'
                            : 'bg-transparent text-neutral-300 hover:text-white hover:bg-white/[0.04]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs text-neutral-300">
                      Nombre
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Tu nombre"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 bg-white/[0.03] border border-white/15 focus:border-white focus:outline-none transition-colors"
                    />
                    {errors.name && (
                      <p className="flex items-center gap-1.5 text-xs text-white font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs text-neutral-300">
                      Correo electrónico
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="nombre@empresa.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 bg-white/[0.03] border border-white/15 focus:border-white focus:outline-none transition-colors"
                    />
                    {errors.email && (
                      <p className="flex items-center gap-1.5 text-xs text-white font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-xs text-neutral-300">
                    Mensaje
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Contanos qué necesitás construir o mejorar."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 bg-white/[0.03] border border-white/15 focus:border-white focus:outline-none transition-colors resize-y"
                  />
                  {errors.message && (
                    <p className="flex items-center gap-1.5 text-xs text-white font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="p-3.5 border border-white/25 bg-white/[0.04] space-y-3"
                  >
                    <p className="flex items-start gap-2 text-xs text-white leading-relaxed">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{submitError}</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={fallbackWhatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-950 bg-white hover:bg-neutral-200 transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Enviar por WhatsApp</span>
                      </a>
                      <a
                        href={fallbackMailto}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white border border-white/20 hover:border-white transition-colors"
                      >
                        <Send className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Abrir en correo</span>
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-neutral-950 bg-white hover:bg-neutral-200 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{isSubmitting ? 'Enviando...' : 'Enviar consulta'}</span>
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

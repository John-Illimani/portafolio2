import { useState } from 'react';

function ContactLogo({ kind }) {
  switch (kind) {
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#25D366" />
          <path
            fill="#fff"
            d="M16.6 14.3c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.7.9-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.4.1-.5.1-.1.2-.3.3-.4.1-.1.2-.3.2-.4.1-.2 0-.3 0-.4-.1-.1-.5-1.3-.7-1.8-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.3c.1.2 1.6 2.5 3.9 3.4.5.2 1 .4 1.3.5.6.2 1.1.1 1.5.1.5-.1 1.4-.6 1.6-1.1.2-.6.2-1.1.1-1.2-.1-.1-.2-.2-.5-.3z"
          />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="igGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F58529" />
              <stop offset="50%" stopColor="#DD2A7B" />
              <stop offset="100%" stopColor="#8134AF" />
            </linearGradient>
          </defs>
          <rect width="20" height="20" x="2" y="2" rx="6" fill="url(#igGrad)" />
          <circle cx="12" cy="12" r="4" fill="none" stroke="#fff" strokeWidth="1.8" />
          <circle cx="17.2" cy="6.8" r="1.2" fill="#fff" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" fill="#1877F2" />
          <path
            fill="#fff"
            d="M15.4 13.4l.4-2.6h-2.5V9.1c0-.7.3-1.4 1.5-1.4h1.2V5.5s-1.1-.2-2.1-.2c-2.2 0-3.6 1.3-3.6 3.7v1.8H8.3v2.6h2.4V20h2.6v-6.6h2.1z"
          />
        </svg>
      );
    case 'github':
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7 shrink-0 fill-current text-indigo-950 dark:text-white"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="4" fill="#0A66C2" />
          <path
            fill="#fff"
            d="M8.3 10.2H6V17h2.3v-6.8zM7.15 6.8a1.35 1.35 0 100 2.7 1.35 1.35 0 000-2.7zM18 13.2c0-2-1.1-3.2-2.8-3.2-1.3 0-1.8.7-2.1 1.2v-1h-2.3V17h2.3v-3.5c0-.9.2-1.8 1.4-1.8 1.1 0 1.2 1 1.2 1.9V17H18v-3.8z"
          />
        </svg>
      );
    default:
      return null;
  }
}

const CONTACTOS = [
  {
    id: 'whatsapp',
    kind: 'whatsapp',
    name: 'WhatsApp',
    handle: '69993273',
    badge: 'Directo',
    href: 'https://wa.me/59169993273',
    cta: 'Enviar mensaje',
    copyValue: '69993273',
  },
  {
    id: 'instagram',
    kind: 'instagram',
    name: 'Instagram',
    handle: '@john_illimani_09',
    badge: 'Social',
    href: 'https://www.instagram.com/john_illimani_09/',
    cta: 'Ver perfil',
  },
  {
    id: 'facebook',
    kind: 'facebook',
    name: 'Facebook',
    handle: 'John Illimani',
    badge: 'Social',
    href: 'https://www.facebook.com/profile.php?id=61571093745611',
    cta: 'Visitar página',
  },
  {
    id: 'github',
    kind: 'github',
    name: 'GitHub',
    handle: 'John-Illimani',
    badge: 'Código',
    href: 'https://github.com/John-Illimani',
    cta: 'Ver repositorios',
  },
  {
    id: 'linkedin',
    kind: 'linkedin',
    name: 'LinkedIn',
    handle: 'john-illimani-6924a5301',
    badge: 'Profesional',
    href: 'https://www.linkedin.com/in/john-illimani-6924a5301?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
    cta: 'Conectar',
  },
];

export default function Contactos() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = async (id, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section className="mt-5 rounded-3xl bg-gradient-to-br from-amber-100/80 via-orange-50/55 to-teal-100/75 px-4 py-16 dark:bg-none dark:px-0 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-block rounded bg-orange-500 px-3 py-1 text-xs font-bold text-white shadow-sm dark:bg-[#64f4ac] dark:text-[#1f2023] dark:shadow-none">
            Contactos
          </span>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {CONTACTOS.map((item) => {
          const isCopied = copiedId === item.id;
          return (
            <div
              key={item.id}
              className="group flex flex-col justify-between rounded-2xl border border-amber-200/90 bg-white/95 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-500 dark:border-zinc-800 dark:bg-[#1e1f24] dark:hover:border-[#64f4ac]/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <ContactLogo kind={item.kind} />
                  <span className="rounded-md bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-orange-700 dark:bg-[#27282d] dark:font-semibold dark:text-zinc-300">
                    {item.badge}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-semibold text-indigo-950 dark:text-white">
                  {item.name}
                </h3>
                <p className="mt-1 truncate font-mono text-xs text-slate-600 dark:text-zinc-400">
                  {item.handle}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-amber-200/80 pt-4 text-xs font-semibold dark:border-zinc-800">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-orange-600 transition hover:opacity-80 dark:text-[#64f4ac]"
                >
                  <span>{item.cta}</span>
                  <span aria-hidden="true">↗</span>
                </a>

                {item.copyValue && (
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.copyValue)}
                    className="rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-indigo-900 transition hover:border-orange-500 dark:border-zinc-700 dark:bg-[#25262b] dark:font-normal dark:text-zinc-300"
                  >
                    {isCopied ? 'Copiado' : 'Copiar'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
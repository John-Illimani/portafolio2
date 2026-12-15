function TechLogo({ name }) {
  switch (name) {
    case 'HTML5':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path fill="#E34F26" d="M3 2l1.6 18L12 22l7.4-2L21 2H3zm13.8 6.4H8.6l.2 2.2h7.8l-.6 6.5L12 18.4l-4-1.3-.3-3.1h2.1l.1 1.5 2.1.6 2.1-.6.2-2.4H6.8L6.2 6.4h10.8l-.2 2z" />
        </svg>
      );
    case 'CSS3':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path fill="#1572B6" d="M3 2l1.6 18L12 22l7.4-2L21 2H3zm13.9 6.3H8.5l.2 2.2h7.9l-.6 6.7-4 1.2-4-1.2-.3-3.1h2.1l.1 1.5 2 .6 2-.6.2-2.4H6.7L6.1 6.3h11l-.2 2z" />
        </svg>
      );
    case 'Sass':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#CD6799" />
          <path
            fill="#fff"
            d="M15.8 7.6c-1.8 0-4.2 1.2-5.4 2.4-.7.7-1.1 1.4-1.1 1.9 0 .4.2.7.5.9-.9.4-1.7 1.1-1.7 2 0 1.2 1.2 1.8 2.6 1.8 1.3 0 2.5-.5 3.1-1.1.3.5.7.9 1.3.9.8 0 1.5-.6 1.5-1.4 0-.5-.3-.9-.8-1.1 1.1-.8 2.1-2.1 2.1-3.5 0-1.6-1-2.8-2.6-2.8zm-2.3 6.9c-.6.6-1.5 1-2.4 1-.8 0-1.4-.3-1.4-.8 0-.5.6-1 1.4-1.3.7.4 1.6.8 2.4 1.1zm2.8-5.7c.7 0 1.2.5 1.2 1.3 0 1.1-.8 2.1-1.8 2.8-.5-.5-1.1-1-1.8-1.4 1-.6 1.8-1.5 2.4-2.7z"
          />
        </svg>
      );
    case 'JavaScript':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0 rounded" aria-hidden="true">
          <rect width="24" height="24" rx="3" fill="#F7DF1E" />
          <path
            fill="#111"
            d="M11.3 17.5c.3.5.7.9 1.3.9.6 0 1-.2 1-.8v-4.1h1.7v4.2c0 1.5-.9 2.2-2.3 2.2-1.2 0-2-.6-2.4-1.4l.7-.9zm-4.6.2c.2.4.5.7 1 .7.5 0 .8-.2.8-.7v-4.2h1.6v4.3c0 1.4-.8 2.1-2.1 2.1-1.1 0-1.8-.5-2.1-1.3l.8-1z"
          />
        </svg>
      );
    case 'TypeScript':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0 rounded" aria-hidden="true">
          <rect width="24" height="24" rx="3" fill="#3178C6" />
          <path
            fill="#fff"
            d="M11.6 11.4H9.3V19H7.4v-7.6H5.1V9.8h6.5v1.6zm2.6 4.7c.4.4 1 .7 1.7.7.8 0 1.3-.4 1.3-.9 0-.5-.4-.8-1.5-1.1-1.6-.4-2.5-1.1-2.5-2.4 0-1.4 1.2-2.4 2.9-2.4.9 0 1.7.2 2.2.6l-.6 1.5c-.4-.3-.9-.5-1.6-.5-.7 0-1.1.3-1.1.8 0 .5.4.8 1.6 1.1 1.6.4 2.4 1.2 2.4 2.5 0 1.5-1.2 2.5-3.1 2.5-1.1 0-2-.3-2.5-.7l.9-1.5z"
          />
        </svg>
      );
    case 'React':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.4">
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );
    case 'Bootstrap':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0 rounded" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#7952B3" />
          <path
            fill="#fff"
            d="M8.5 7h4.2c1.8 0 2.9.9 2.9 2.2 0 1-.6 1.8-1.5 2 1.1.2 1.8 1.1 1.8 2.3 0 1.5-1.2 2.5-3.1 2.5H8.5V7zm2 3.7h2c.8 0 1.3-.4 1.3-1.1 0-.7-.5-1.1-1.3-1.1h-2v2.2zm0 4.5h2.2c.9 0 1.4-.4 1.4-1.2 0-.7-.5-1.1-1.4-1.1h-2.2v2.3z"
          />
        </svg>
      );
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path fill="#5FA04E" d="M12 2l8.5 4.9v9.8L12 21.6l-8.5-4.9V6.9L12 2z" />
          <path
            fill="#fff"
            d="M9.4 15.2V8.8h1.5l2.7 3.9V8.8h1.4v6.4h-1.4l-2.8-4v4H9.4z"
          />
        </svg>
      );
    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path
            fill="#336791"
            d="M12 3c4.4 0 7.5 2.5 7.5 6.3 0 2.1-.9 4-2.1 5.3.4 1.4.3 3.2-.7 4.4-.7.8-1.8.8-2.6.2-.5-.4-.8-1-1-1.6-.8.2-1.7.2-2.5 0-.2.6-.5 1.2-1 1.6-.8.6-1.9.6-2.6-.2-1-1.2-1.1-3-.7-4.4C5.4 13.3 4.5 11.4 4.5 9.3 4.5 5.5 7.6 3 12 3z"
          />
          <circle cx="9.8" cy="9.5" r="0.9" fill="#fff" />
          <circle cx="14.2" cy="9.5" r="0.9" fill="#fff" />
        </svg>
      );
    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path
            fill="#00758F"
            d="M4.5 15.5c2.2.4 4.4-.3 6.2-1.8 1.4-1.2 2.8-2.9 4.8-3.4 1.6-.4 3.2.2 4 1.4-.6-.2-1.3-.1-1.8.3 1 .2 1.8 1 2 2-.6-.2-1.3-.1-1.8.3.9.3 1.5 1.1 1.6 2-.8-.3-1.7-.2-2.4.3-1.8 1.2-4.3 1.4-6.5.8-2.7-.7-4.9-1-6.9-1.6z"
          />
        </svg>
      );
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0 fill-current text-slate-800 dark:text-zinc-200" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );
    case 'CLI / Terminal':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0 rounded" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#18181B" />
          <path
            fill="none"
            stroke="#64F4AC"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7 8l4 4-4 4M12.5 16H17"
          />
        </svg>
      );
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path fill="#3776AB" d="M11.9 3c-3.1 0-2.9 1.3-2.9 1.3v1.4h3v.4H7.8S5.5 5.8 5.5 9.5s2 3.6 2 3.6h1.2v-1.7s-.1-2 2-2h3.4s1.9 0 1.9-1.9V4.8S16.3 3 11.9 3zm-1.9 1.1a.6.6 0 110 1.2.6.6 0 010-1.2z" />
          <path fill="#FFD43B" d="M12.1 21c3.1 0 2.9-1.3 2.9-1.3v-1.4h-3v-.4h4.2s2.3.3 2.3-3.4-2-3.6-2-3.6h-1.2v1.7s.1 2-2 2h-3.4s-1.9 0-1.9 1.9v2.7S7.7 21 12.1 21zm1.9-1.1a.6.6 0 110-1.2.6.6 0 010 1.2z" />
        </svg>
      );
    case '.NET':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0 rounded" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#512BD4" />
          <text x="12" y="15" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="bold" fontFamily="monospace">
            .NET
          </text>
        </svg>
      );
    case 'Java':
      return (
        <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
          <path
            fill="#EA2D2E"
            d="M8.5 16.8c2.2.7 5.3.6 7-.3.5-.3.9-.1.6.4-1 1.5-4.7 1.8-8.1 1-.6-.1-.2-.9.5-1.1zm.6-2.4c2 .6 4.7.5 6.2-.3.4-.2.8.1.5.5-.9 1.2-4.1 1.5-7.1.8-.5-.1-.2-.8.4-1zM13.3 4c1.3 1.4-.3 2.7-1.4 3.6-1 .8-1.3 1.3-.8 2.1.3.5.7.8.9 1.1-.8-.5-1.7-1.2-1.8-2.1-.2-1.1.8-1.8 1.8-2.6.9-.7 1.4-1.3 1.3-2.1z"
          />
        </svg>
      );
    default:
      return null;
  }
}

const HABILIDADES = [
  { name: 'HTML5', level: 'Intermedio' },
  { name: 'CSS3', level: 'Intermedio' },
  { name: 'Sass', level: 'Intermedio' },
  { name: 'JavaScript', level: 'Intermedio' },
  { name: 'TypeScript', level: 'Intermedio' },
  { name: 'React', level: 'Intermedio' },
  { name: 'Bootstrap', level: 'Intermedio' },
  { name: 'Node.js', level: 'Intermedio' },
  { name: 'PostgreSQL', level: 'Intermedio' },
  { name: 'MySQL', level: 'Intermedio' },
  { name: 'GitHub', level: 'Intermedio' },
  { name: 'CLI / Terminal', level: 'Intermedio' },
  { name: 'Python', level: 'Básico' },
  { name: '.NET', level: 'Básico' },
  { name: 'Java', level: 'Básico' },
];

export default function Habilidades() {
  return (
    <section className="py-16">
      <span className="rounded bg-orange-500 px-3 py-1 text-xs font-bold text-white shadow-sm dark:bg-[#64f4ac] dark:text-slate-950 dark:shadow-none">
        Habilidades
      </span>
      <h2 className="mt-5 text-3xl font-normal text-indigo-950 dark:text-white">
        Stack 
      </h2>

      {/* Contenedor principal: Tecnologías y metodologías */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-amber-200/90 bg-gradient-to-br from-amber-50/90 via-white to-teal-50/70 shadow-sm dark:border-zinc-800 dark:bg-none dark:bg-[#1e1f24]">
        <div className="flex items-center justify-between border-b border-amber-200/80 bg-amber-100/60 px-5 py-3 text-xs dark:border-zinc-800 dark:bg-transparent">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500 dark:bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500 dark:bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
            <span className="ml-2 font-mono text-indigo-900/75 dark:text-zinc-400">
              habilidades.js
            </span>
          </div>
        </div>

        <div className="p-5 font-mono text-xs sm:text-sm">
          <p className="text-slate-600 dark:text-zinc-400">
            <span className="font-semibold text-teal-700 dark:text-[#64f4ac]">const</span> habilidades = {'{'}
          </p>

          <div className="my-4 grid grid-cols-1 gap-3 pl-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 sm:pl-6">
            {HABILIDADES.map((skill) => {
              const isBasic = skill.level === 'Básico';
              return (
                <div
                  key={skill.name}
                  className="flex items-center gap-3 rounded-xl border border-amber-200/80 bg-white/95 px-3.5 py-3 shadow-xs transition hover:-translate-y-0.5 hover:border-orange-400 dark:border-zinc-800 dark:bg-[#25262b] dark:shadow-none dark:hover:border-zinc-700"
                >
                  <TechLogo name={skill.name} />
                  <div className="min-w-0">
                    <p className="truncate font-bold text-indigo-950 dark:text-white">
                      {skill.name}
                    </p>
                    <p
                      className={`text-xs font-medium ${
                        isBasic
                          ? 'text-orange-600 dark:text-amber-300'
                          : 'text-teal-700 dark:text-[#64f4ac]'
                      }`}
                    >
                      {skill.level}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 pl-3 text-xs sm:pl-6 sm:text-sm">
            <p className="text-slate-800 dark:text-zinc-200">
              <span className="font-semibold text-indigo-700 dark:text-sky-400">metodologias</span>:{' '}
              <span className="text-slate-600 dark:text-zinc-400">[</span>
              <span className="font-medium text-orange-600 dark:text-amber-300">&apos;Kanban&apos;</span>
              <span className="text-slate-600 dark:text-zinc-400">, </span>
              <span className="font-medium text-orange-600 dark:text-amber-300">&apos;Scrum&apos;</span>
              <span className="text-slate-600 dark:text-zinc-400">]</span>
            </p>
          </div>

          <p className="mt-3 text-slate-600 dark:text-zinc-400">{'};'}</p>
        </div>
      </div>

      {/* Contenedor inferior separado: IA, Agentes y Vibe Coding */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-teal-200/90 bg-gradient-to-br from-teal-50/85 via-white to-amber-50/75 shadow-sm dark:border-zinc-800 dark:bg-none dark:bg-[#1e1f24]">
        <div className="flex items-center justify-between border-b border-teal-200/80 bg-teal-100/60 px-5 py-3 text-xs dark:border-zinc-800 dark:bg-transparent">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500 dark:bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500 dark:bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
            <span className="ml-2 font-mono text-indigo-900/75 dark:text-zinc-400">
              flujo-ia.js
            </span>
          </div>
          <span className="rounded-md bg-orange-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-orange-700 dark:bg-[#64f4ac]/15 dark:font-semibold dark:text-[#64f4ac]">
            Vibe Coding
          </span>
        </div>

        <div className="p-5 font-mono text-xs sm:text-sm">
          <p className="text-slate-600 dark:text-zinc-400">
            <span className="font-semibold text-teal-700 dark:text-[#64f4ac]">const</span> flujoIA = {'{'}
          </p>

          <div className="my-3 space-y-2 pl-3 sm:pl-6">
            <p className="text-slate-800 dark:text-zinc-200">
              <span className="font-semibold text-indigo-700 dark:text-sky-400">modelos</span>:{' '}
              <span className="text-slate-600 dark:text-zinc-400">[</span>
              <span className="font-medium text-orange-600 dark:text-amber-300">&apos;Gemini&apos;</span>
              <span className="text-slate-600 dark:text-zinc-400">, </span>
              <span className="font-medium text-orange-600 dark:text-amber-300">&apos;DeepSeek&apos;</span>
              <span className="text-slate-600 dark:text-zinc-400">],</span>
            </p>
            <p className="text-slate-800 dark:text-zinc-200">
              <span className="font-semibold text-indigo-700 dark:text-sky-400">trabajoConAgentes</span>:{' '}
              <span className="font-bold text-teal-700 dark:text-[#64f4ac]">true</span>,
            </p>
            <p className="text-slate-800 dark:text-zinc-200">
              <span className="font-semibold text-indigo-700 dark:text-sky-400">enfoque</span>:{' '}
              <span className="font-medium text-orange-600 dark:text-amber-300">
                &apos;Vibe coding ágil asistido por IA y agentes para prototipar, iterar y resolver código&apos;
              </span>
            </p>
          </div>

          <p className="text-slate-600 dark:text-zinc-400">{'};'}</p>
        </div>
      </div>
    </section>
  );
}

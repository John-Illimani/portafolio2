import { useState } from 'react';

const PROYECTOS = [
  {
    id: 'descubre-tu-carrera',
    title: 'Descubre Tu Carrera',
    badge: 'ML + Full-Stack',
    image: '/vocacional.jpg',
    description:
      'Sistema de orientación vocacional con predicción de carreras mediante Random Forest (en demo no es tan efectivo por el tamaño del dataset). Login con JWT y tokens. El rol más importante a probar es el de estudiante, con tests de razonamiento matemático, verbal, CHASIDE, abstracto y mecánico, entre otros.',
    stack: {
      front: 'React + Vite + Tailwindcss + JS',
      back: 'Django (Python) + JWT',
      bd: 'PostgreSQL',
    },
    demoUrl: 'https://descubre-tu-carrera.pages.dev/',
    repoUrl: '',
    highlightRole: 'Rol principal a probar: Estudiante',
    credentials: [
      { role: 'Estudiante', user: 'vperez', pass: 'victor_perez' },
      { role: 'Director', user: 'avillanueva', pass: 'alan_villanueva' },
      { role: 'Profesor', user: 'mcatari', pass: 'miguel_catari' },
    ],
    notes: [
      'Predicción con Random Forest (efectividad limitada en demo por tamaño de datos).',
      'Autenticación JWT con tokens.',
      'Tests: razonamiento matemático, verbal, CHASIDE, abstracto, mecánico y más.',
    ],
  },
  {
    id: 'actass-blockchain',
    title: 'Actas Blockchain',
    badge: 'Blockchain + JWT',
    image: '/blockchain.jpg',
    description:
      'Emisión de actas con 4 roles y autenticación JWT/tokens. En el centralizador incluye código de barras PDF417 y verificador con cámara; contrato en Remix IDE, Alchemy, MetaMask y red de prueba Sepolia.',
    stack: {
      front: 'React + Vite + Tailwindcss + JS',
      back: 'Node.js + Express + JWT + blockchain',
      bd: 'PostgreSQL',
    },
    demoUrl: 'https://actass.pages.dev/',
    repoUrl: '',
    highlightRole: '',
    credentials: [
      { role: 'Admin', user: 'jose_10023458', pass: '10023458*' },
      { role: 'Docente acompañante', user: 'cmamani', pass: '123456abcABC***@@' },
      { role: 'Guía', user: 'rmendoza', pass: '123456abcABC***@@' },
      { role: 'Estudiante', user: 'rocio_15900695', pass: '15900695*' },
    ],
    notes: [
      'Centralizador con código de barras PDF417 y verificador con cámara.',
      'Smart contract desplegado con Remix IDE, Alchemy y MetaMask en Sepolia.',
      'Login con JWT y tokens.',
    ],
  },
  {
    id: 'calculadora-1',
    title: 'Calculadora Web',
    badge: 'Web App',
    image: '/calculadora.jpg',
    description:
      'Aplicación de calculadora interactiva con interfaz limpia, operaciones matemáticas rápidas y diseño adaptable a distintos tamaños de pantalla.',
    stack: {
      front: 'React + Tailwindcss',
    },
    demoUrl: 'https://aveuno.github.io/calculadora1/',
    repoUrl: 'https://github.com/aveuno/calculadora1',
  },
  {
    id: 'village',
    title: 'Village Landing',
    badge: 'Web App',
    image: '/village.jpg',
    description:
      'Página web con enfoque visual y diseño responsive, cuidando la composición, tipografía y presentación de secciones.',
    stack: {
      front: 'HTML / CSS / JS',
      back: '—',
      bd: '—',
    },
    demoUrl: 'https://aveuno.github.io/village/',
    repoUrl: 'https://github.com/aveuno/village',
  },
  {
    id: 'slaider',
    title: 'Slider Interactivo',
    badge: 'UI Component',
    image: '/slaider.jpg',
    description:
      'Carrusel / slider interactivo para presentar contenido visual de forma dinámica y fluida en escritorio y móvil.',
    stack: {
      front: 'HTML / CSS / JS',
    },
    demoUrl: 'https://aveuno.github.io/slaider/',
    repoUrl: 'https://github.com/aveuno/slaider',
  },

  // {
  //   id: 'proyecto-6',
  //   title: 'Nombre Proyecto 06',
  //   badge: 'API / Backend',
  //   image: '/proyecto6.jpg',
  //   description:
  //     'Espacio reservado para tu sexto proyecto. Describe aquí el propósito del servicio, base de datos o automatización.',
  //   stack: {
  //     front: '',
  //     back: '',
  //     bd: '',
  //   },
  //   demoUrl: '',
  //   repoUrl: '',
  // },
  // {
  //   id: 'proyecto-7',
  //   title: 'Nombre Proyecto 07',
  //   badge: 'Frontend',
  //   image: '/proyecto7.jpg',
  //   description:
  //     'Espacio reservado para tu séptimo proyecto. Destaca el diseño responsive, accesibilidad o interacción del usuario.',
  //   stack: {
  //     front: '',
  //     back: '',
  //     bd: '',
  //   },
  //   demoUrl: '',
  //   repoUrl: '',
  // },
  // {
  //   id: 'proyecto-8',
  //   title: 'Nombre Proyecto 08',
  //   badge: 'Full-Stack',
  //   image: '/proyecto8.jpg',
  //   description:
  //     'Espacio reservado para tu octavo proyecto. Completa el enlace de vista previa y repositorio cuando lo tengas listo.',
  //   stack: {
  //     front: '',
  //     back: '',
  //     bd: '',
  //   },
  //   demoUrl: '',
  //   repoUrl: '',
  // },
];

// Filas de tecnologías: etiqueta + clases del chip (modo claro y oscuro)
const STACK_ROWS = [
  {
    key: 'front',
    label: 'Front',
    chip: 'bg-[#DBEAFE] text-[#1D4ED8] dark:bg-transparent dark:px-0 dark:py-0 dark:text-sky-400',
  },
  {
    key: 'back',
    label: 'Back',
    chip: 'bg-[#FFEDD5] text-[#C2410C] dark:bg-transparent dark:px-0 dark:py-0 dark:text-[#64f4ac]',
  },
  {
    key: 'bd',
    label: 'BD',
    chip: 'bg-[#0B2545] text-[#FDBA74] dark:bg-transparent dark:px-0 dark:py-0 dark:text-amber-300',
  },
];

function ProjectCredentialsModal({ project, onClose }) {
  const [copiedKey, setCopiedKey] = useState('');

  if (!project) return null;

  const copyText = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1500);
    } catch {
      setCopiedKey('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2545]/75 p-4 dark:bg-black/80"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border-2 border-[#C9D8EA] bg-[#F3F7FC] p-6 text-[#0B2545] shadow-2xl dark:border-zinc-700 dark:bg-[#1e1f24] dark:text-zinc-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#C9D8EA] pb-4 dark:border-zinc-800">
          <div>
            <span className="inline-block rounded-md bg-[#0B2545] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#FDBA74] dark:bg-[#27282d] dark:text-[#64f4ac]">
              {project.badge}
            </span>
            <h3 className="mt-2 text-xl font-black">{project.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#C2410C] px-3 py-1 text-xs font-extrabold text-white hover:bg-[#1D4ED8] dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            Cerrar
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#44607F] dark:text-zinc-300">
          {project.description}
        </p>

        {project.notes?.length > 0 && (
          <ul className="mt-4 space-y-1.5 rounded-xl border border-[#C9D8EA] bg-white p-3.5 text-xs text-[#0B2545] dark:border-zinc-800 dark:bg-[#25262b] dark:text-zinc-300">
            {project.notes.map((note) => (
              <li key={note} className="flex items-start gap-2">
                <span className="font-black text-[#F97316] dark:text-[#64f4ac]">•</span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        )}

        {project.credentials?.length > 0 && (
          <div className="mt-5 space-y-2.5">
            <h4 className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#1D4ED8] dark:text-[#64f4ac]">
              Accesos JWT
            </h4>
            {project.credentials.map((cred) => {
              const key = `${cred.role}-${cred.user}`;
              return (
                <div
                  key={key}
                  className="flex flex-col justify-between gap-2 rounded-xl border border-[#C9D8EA] bg-white p-3 text-xs sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-[#25262b]"
                >
                  <div className="min-w-0">
                    <div className="font-extrabold text-[#0B2545] dark:text-white">
                      {cred.role}
                    </div>
                    <div className="mt-1 space-y-0.5 font-mono text-[11px] text-[#44607F] dark:text-zinc-300">
                      <div className="break-all">
                        user: <strong className="text-[#0B2545] dark:text-inherit">{cred.user}</strong>
                      </div>
                      <div className="break-all">
                        pass: <strong className="text-[#0B2545] dark:text-inherit">{cred.pass}</strong>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(`${cred.user} / ${cred.pass}`, key)}
                    className="shrink-0 rounded-lg bg-[#1D4ED8] px-3 py-1.5 font-mono text-[11px] font-bold text-white hover:bg-[#C2410C] dark:bg-[#64f4ac] dark:text-[#1f2023] dark:hover:bg-[#64f4ac]"
                  >
                    {copiedKey === key ? 'Copiado' : 'Copiar'}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Proyectos() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="mt-5 rounded-3xl  px-4 py-16 text-[#0B2545] dark:border-transparent dark:bg-none dark:px-0 dark:py-16 dark:text-inherit sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-2 rounded-md bg-[#0B2545] px-3 py-1 text-xs font-extrabold text-[#FDBA74] dark:bg-[#64f4ac] dark:text-[#1f2023]">
            <span>Proyectos</span>
            <span className="h-2 w-2 rounded-full bg-[#F97316] dark:bg-[#1f2023]" />
          </span>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#44607F] dark:text-zinc-400">
            Proyectos web, interfaces interactivas, IA y blockchain construidos
            con enfoque responsive, front-end, back-end, BD y código limpio.
          </p>
        </div>

        <span className="inline-block rounded-md bg-[#FFEDD5] px-3 py-1 font-mono text-xs font-extrabold text-[#C2410C] dark:bg-transparent dark:px-0 dark:py-0 dark:text-zinc-400">
          {String(PROYECTOS.length).padStart(2)} proyectos
        </span>
      </div>

      {/* Grid responsive de 8 cards: 1 col en móvil, 2 en tablet, 4 en escritorio */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {PROYECTOS.map((project, index) => (
          <article
            key={project.id}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#C9D8EA] bg-white text-[#0B2545] transition duration-300 hover:-translate-y-1 hover:border-[#F97316] dark:border-zinc-800 dark:bg-[#1e1f24] dark:text-white dark:hover:border-[#64f4ac]/50"
          >
            <div>
              {/* Foto del proyecto */}
              <div className="relative h-40 w-full overflow-hidden border-b-2 border-[#C9D8EA] bg-[#0B2545] dark:border-zinc-800 dark:bg-[#25262b]">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-mono text-xs text-[#C9D8EA] dark:text-zinc-500">
                    Sin foto
                  </div>
                )}
              </div>

              <div className="p-5 pb-0">
                {/* Cabecera del card */}
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-[#FFEDD5] px-2 py-0.5 font-mono text-xs font-black text-[#C2410C] dark:bg-transparent dark:px-0 dark:py-0 dark:text-[#64f4ac]">
                    #{String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="rounded-md bg-[#E3ECF7] px-2.5 py-1 text-[11px] font-bold text-[#1D4ED8] dark:bg-[#27282d] dark:font-semibold dark:text-zinc-300">
                    {project.badge}
                  </span>
                </div>

                {/* Nombre y descripción */}
                <h3 className="mt-4 text-lg font-extrabold text-[#0B2545] transition-colors group-hover:text-[#C2410C] dark:text-white dark:group-hover:text-[#64f4ac]">
                  {project.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#44607F] sm:text-sm dark:text-zinc-400">
                  {project.description}
                </p>

                {/* Credenciales: cada una con user y pass en líneas separadas */}
                {project.credentials?.length > 0 && (
                  <div className="mt-3 space-y-2.5 rounded-xl border border-[#C9D8EA] bg-[#F3F7FC] p-2.5 font-mono text-[10px] text-[#0B2545] dark:border-zinc-800 dark:bg-[#25262b] dark:text-zinc-300">
                    {project.highlightRole && (
                      <div className="rounded bg-[#0B2545] px-2 py-1 font-sans text-[10px] font-bold text-[#FDBA74] dark:bg-[#1e1f24] dark:text-[#64f4ac]">
                        {project.highlightRole}
                      </div>
                    )}
                    {project.credentials.map((cred) => (
                      <div
                        key={`${cred.role}-${cred.user}`}
                        className="border-b border-[#C9D8EA] pb-2 leading-snug last:border-b-0 last:pb-0 dark:border-zinc-800"
                      >
                        <div className="font-sans text-[11px] font-extrabold text-[#0B2545] dark:text-white">
                          {cred.role}
                        </div>
                        <div className="mt-0.5 break-all">
                          user: <span className="font-bold">{cred.user}</span>
                        </div>
                        <div className="break-all">
                          pass:{' '}
                          <span className="font-bold text-[#C2410C] dark:text-[#64f4ac]">
                            {cred.pass}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Tecnologías (mismo formato que las credenciales) y enlaces */}
            <div className="mt-6 p-5 pt-0">
              <div className="space-y-2.5 rounded-xl border border-[#C9D8EA] bg-[#F3F7FC] p-2.5 font-mono text-[11px] dark:border-zinc-800 dark:bg-[#25262b]">
                {STACK_ROWS.map((row) => (
                  <div
                    key={row.key}
                    className="border-b border-[#C9D8EA] pb-2 leading-snug last:border-b-0 last:pb-0 dark:border-zinc-800"
                  >
                    <span
                      className={`inline-block rounded px-1.5 py-0.5 font-sans text-[10px] font-extrabold uppercase tracking-wide ${row.chip}`}
                    >
                      {row.label}
                    </span>
                    <div className="mt-1 break-words font-bold text-[#0B2545] dark:text-zinc-300">
                      {project.stack?.[row.key] || '—'}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#C9D8EA] pt-4 text-xs font-semibold dark:border-zinc-800">
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-md bg-[#1D4ED8] px-2.5 py-1 font-extrabold text-white transition hover:bg-[#C2410C] dark:bg-transparent dark:px-0 dark:py-0 dark:text-[#64f4ac] dark:hover:bg-transparent dark:hover:opacity-80"
                  >
                    <span>Ver demo</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="text-[#44607F]/70 dark:text-zinc-500">
                    Próximamente
                  </span>
                )}

                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-[#0B2545] underline decoration-[#F97316] decoration-2 underline-offset-4 transition hover:text-[#C2410C] dark:text-zinc-400 dark:no-underline dark:hover:text-white"
                  >
                    Código
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-[#44607F]/70 dark:text-zinc-600">
                    En progreso
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <ProjectCredentialsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
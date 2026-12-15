const PROYECTOS = [
  {
    id: 'calculadora-1',
    title: 'Calculadora Web',
    badge: 'Web App',
    image: '/calculadora.jpg',
    description:
      'Aplicación de calculadora interactiva con interfaz limpia, operaciones matemáticas rápidas y diseño adaptable a distintos tamaños de pantalla.',
    stack: {
      front: '',
      back: '',
      bd: '',
    },
    demoUrl: 'https://aveuno.github.io/calculadora1/',
    repoUrl: 'https://github.com/aveuno/calculadora1',
  },
  {
    id: 'village',
    title: 'Village Landing',
    badge: 'Frontend',
    image: '/village.jpg',
    description:
      'Página web con enfoque visual y diseño responsive, cuidando la composición, tipografía y presentación de secciones.',
    stack: {
      front: '',
      back: '',
      bd: '',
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
      front: '',
      back: '',
      bd: '',
    },
    demoUrl: 'https://aveuno.github.io/slaider/',
    repoUrl: 'https://github.com/aveuno/slaider',
  },
  {
    id: 'proyecto-4',
    title: 'Nombre Proyecto 04',
    badge: 'Full-Stack',
    image: '/proyecto4.jpg',
    description:
      'Espacio reservado para tu cuarto proyecto. Agrega aquí el resumen de lo que resuelve y cómo está construido.',
    stack: {
      front: '',
      back: '',
      bd: '',
    },
    demoUrl: '',
    repoUrl: '',
  },
  {
    id: 'proyecto-5',
    title: 'Nombre Proyecto 05',
    badge: 'Web System',
    image: '/proyecto5.jpg',
    description:
      'Espacio reservado para tu quinto proyecto. Ideal para sistemas de gestión, formularios o paneles administrativos.',
    stack: {
      front: '',
      back: '',
      bd: '',
    },
    demoUrl: '',
    repoUrl: '',
  },
  {
    id: 'proyecto-6',
    title: 'Nombre Proyecto 06',
    badge: 'API / Backend',
    image: '/proyecto6.jpg',
    description:
      'Espacio reservado para tu sexto proyecto. Describe aquí el propósito del servicio, base de datos o automatización.',
    stack: {
      front: '',
      back: '',
      bd: '',
    },
    demoUrl: '',
    repoUrl: '',
  },
  {
    id: 'proyecto-7',
    title: 'Nombre Proyecto 07',
    badge: 'Frontend',
    image: '/proyecto7.jpg',
    description:
      'Espacio reservado para tu séptimo proyecto. Destaca el diseño responsive, accesibilidad o interacción del usuario.',
    stack: {
      front: '',
      back: '',
      bd: '',
    },
    demoUrl: '',
    repoUrl: '',
  },
  {
    id: 'proyecto-8',
    title: 'Nombre Proyecto 08',
    badge: 'Full-Stack',
    image: '/proyecto8.jpg',
    description:
      'Espacio reservado para tu octavo proyecto. Completa el enlace de vista previa y repositorio cuando lo tengas listo.',
    stack: {
      front: '',
      back: '',
      bd: '',
    },
    demoUrl: '',
    repoUrl: '',
  },
];

export default function Proyectos() {
  return (
    <section className="mt-5 rounded-3xl bg-gradient-to-br from-amber-100/75 via-orange-50/50 to-teal-100/70 px-4 py-16 dark:bg-none dark:px-0 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-block rounded bg-orange-500 px-3 py-1 text-xs font-bold text-white shadow-sm dark:bg-[#64f4ac] dark:text-[#1f2023] dark:shadow-none">
            Proyectos
          </span>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-700 dark:text-zinc-400">
            Proyectos web, interfaces interactivas y desarrollos construidos con
            enfoque responsive, front-end, back-end, BD y código limpio.
          </p>
        </div>

        <span className="font-mono text-xs font-semibold text-indigo-800 dark:text-zinc-400">
          {String(PROYECTOS.length).padStart(2, '0')} proyectos
        </span>
      </div>

      {/* Grid responsive de 8 cards: 1 col en móvil, 2 en tablet, 4 en escritorio */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {PROYECTOS.map((project, index) => (
          <article
            key={project.id}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-amber-200/90 bg-white/95 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-500 dark:border-zinc-800 dark:bg-[#1e1f24] dark:hover:border-[#64f4ac]/50"
          >
            <div>
              {/* Espacio para la foto del proyecto */}
              <div className="relative h-40 w-full overflow-hidden border-b border-amber-200/80 bg-gradient-to-tr from-amber-100 to-teal-100 dark:border-zinc-800 dark:bg-none dark:bg-[#25262b]">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-mono text-xs text-slate-500 dark:text-zinc-500">
                    Sin foto
                  </div>
                )}
              </div>

              <div className="p-5 pb-0">
                {/* Cabecera del card */}
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-teal-700 dark:text-[#64f4ac]">
                    #{String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="rounded-md bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-orange-700 dark:bg-[#27282d] dark:font-semibold dark:text-zinc-300">
                    {project.badge}
                  </span>
                </div>

                {/* Nombre y descripción */}
                <h3 className="mt-4 text-lg font-semibold text-indigo-950 transition-colors group-hover:text-orange-600 dark:text-white dark:group-hover:text-[#64f4ac]">
                  {project.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-zinc-400">
                  {project.description}
                </p>
              </div>
            </div>

            {/* Front, Back, BD y enlaces */}
            <div className="mt-6 p-5 pt-0">
              <div className="space-y-1.5 rounded-xl border border-amber-200/80 bg-amber-50/70 p-3 font-mono text-[11px] dark:border-zinc-800 dark:bg-[#25262b]">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-bold text-blue-600 dark:text-sky-400">Front:</span>
                  <span className="truncate text-right text-slate-700 dark:text-zinc-300">
                    {project.stack.front || '—'}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-bold text-teal-700 dark:text-[#64f4ac]">Back:</span>
                  <span className="truncate text-right text-slate-700 dark:text-zinc-300">
                    {project.stack.back || '—'}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-bold text-orange-600 dark:text-amber-300">BD:</span>
                  <span className="truncate text-right text-slate-700 dark:text-zinc-300">
                    {project.stack.bd || '—'}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-amber-200/80 pt-4 text-xs font-semibold dark:border-zinc-800">
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-orange-600 transition hover:opacity-80 dark:text-[#64f4ac]"
                  >
                    <span>Ver demo</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="text-slate-400 dark:text-zinc-500">Próximamente</span>
                )}

                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-indigo-800 transition hover:text-orange-600 dark:text-zinc-400 dark:hover:text-white"
                  >
                    Código
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-slate-400 dark:text-zinc-600">
                    En progreso
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

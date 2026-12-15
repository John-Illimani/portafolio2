import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="mt-4 relative flex min-h-[calc(100vh-100px)] flex-col justify-between rounded-3xl bg-gradient-to-br from-amber-100/90 via-orange-50/70 to-emerald-100/80 px-5 py-10 shadow-sm dark:bg-none dark:px-0 dark:shadow-none md:py-16">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Columna izquierda: Texto principal */}
        <div className="z-10 lg:col-span-7">
          <span className="inline-block rounded bg-orange-500 px-3 py-1 text-xs font-bold tracking-wide text-white shadow-sm dark:bg-[#64f4ac] dark:text-[#1f2023]">
            Desarrollador Web
          </span>

          <h1 className="mt-7 text-4xl font-normal leading-tight tracking-tight text-indigo-950 sm:text-5xl md:text-[3.4rem] dark:text-white">
            John Limber
            <br />
            Illimani Choqueta
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-relaxed text-slate-700 sm:text-base dark:text-zinc-300">
            Apasionado por la tecnología, la programación y los nuevos desafíos. Impulso la{' '}
            <span className="font-semibold text-teal-800 dark:text-white">
              transformación digital y la accesibilidad
            </span>{' '}
            para crear soluciones web rápidas, escalables y verdaderamente inclusivas. Mi mayor
            fortaleza es la{' '}
            <span className="font-semibold text-amber-700 dark:text-white">versatilidad</span>,
            combinando lógica, creatividad y aprendizaje continuo para adaptarme a cualquier entorno
            y convertir ideas en código limpio y funcional.
          </p>

          <div className="mt-10">
            <Link
              to="/contacts"
              className="inline-block border-b-2 border-orange-600 pb-1 text-sm font-bold tracking-widest text-orange-600 transition hover:opacity-80 dark:border-[#64f4ac] dark:text-[#64f4ac]"
            >
              ¡HABLEMOS!
            </Link>
          </div>
        </div>

        {/* Columna derecha: Imagen foto.png + círculos de tecnologías */}
        <div className="relative flex items-center justify-center lg:col-span-5">
          <div className="relative flex h-72 w-72 items-center justify-center rounded-full bg-gradient-to-tr from-amber-300/80 via-sky-200/80 to-emerald-300/80 p-2 shadow-2xl dark:bg-none dark:bg-[#25262a] sm:h-96 sm:w-96">
            {/* Contenedor circular de la foto */}
            <div className="h-full w-full overflow-hidden rounded-full border-4 border-amber-400/90 dark:border-zinc-700/70">
              <img
                src="/foto.png"
                alt="John Limber Illimani Choqueta"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Círculo izquierdo: React */}
            <div
              title="React"
              className="absolute -left-4 top-1/2 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full border-2 border-sky-400 bg-sky-50 shadow-xl transition-transform duration-300 hover:-translate-y-[58%] dark:border-zinc-700 dark:bg-[#222327] sm:h-20 sm:w-20"
            >
              <span className="text-xs font-bold text-sky-600 dark:text-sky-500 sm:text-sm">
                React
              </span>
            </div>

            {/* Círculo superior derecho: Python */}
            <div
              title="Python"
              className="absolute -top-2 right-4 flex h-14 w-14 items-center justify-center rounded-full border-2 border-amber-400 bg-amber-50 shadow-xl transition-transform duration-300 hover:-translate-y-1 dark:border-zinc-700 dark:bg-[#222327] sm:h-16 sm:w-16"
            >
              <span className="text-xs font-bold text-amber-600 dark:text-amber-400 sm:text-sm">
                Py
              </span>
            </div>

            {/* Círculo inferior derecho: JavaScript */}
            <div
              title="JavaScript"
              className="absolute -bottom-3 right-3 flex h-16 w-16 items-center justify-center rounded-full border-2 border-emerald-400 bg-emerald-50 shadow-xl transition-transform duration-300 hover:-translate-y-1 dark:border-zinc-700 dark:bg-[#222327] sm:h-20 sm:w-20"
            >
              <span className="rounded border-2 border-emerald-600 px-1.5 py-0.5 text-xs font-extrabold text-emerald-700 dark:border-[#64f4ac] dark:text-[#64f4ac] sm:text-sm">
                JS
              </span>
            </div>

            {/* Círculo inferior izquierdo: Node.js */}
            <div
              title="Node.js"
              className="absolute -bottom-2 left-6 flex h-14 w-14 items-center justify-center rounded-full border-2 border-teal-400 bg-teal-50 shadow-xl transition-transform duration-300 hover:-translate-y-1 dark:border-zinc-700 dark:bg-[#222327] sm:h-16 sm:w-16"
            >
              <span className="text-[11px] font-bold text-teal-700 dark:text-[#64f4ac] sm:text-xs">
                Node
              </span>
            </div>

            {/* Punto verde decorativo */}
            <span className="absolute -right-2 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-orange-500 dark:bg-[#64f4ac]" />
          </div>
        </div>
      </div>

      {/* Métricas inferiores */}
      <div className="mt-14 flex flex-wrap items-center gap-12 pt-6">
        <div className="flex items-center gap-4">
          <span className="text-4xl font-light text-orange-600 dark:text-white">10+</span>
          <span className="text-[11px] uppercase leading-tight tracking-wider text-slate-600 dark:text-zinc-500">
            Proyectos
            <br />
            Completados
          </span>
        </div>
      </div>
    </section>
  );
}

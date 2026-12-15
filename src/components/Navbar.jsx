import { Link, NavLink } from 'react-router-dom';
import { Mail, Sun, Moon, Menu, X } from 'lucide-react';
import { useState } from 'react';

function GithubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedinIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.75C8 9.75 8.48 9.24 8.48 8.6C8.47 7.95 8 7.46 7.25 7.46C6.5 7.46 6 7.95 6 8.6C6 9.24 6.48 9.75 7.22 9.75H7.23ZM18 17.34V13.52C18 11.47 16.91 10.52 15.45 10.52C14.28 10.52 13.76 11.16 13.47 11.61V10.67H11.26C11.29 11.29 11.26 17.34 11.26 17.34H13.47V13.62C13.47 13.42 13.49 13.22 13.55 13.08C13.71 12.68 14.07 12.27 14.68 12.27C15.47 12.27 15.79 12.87 15.79 13.75V17.34H18Z" />
    </svg>
  );
}

export default function Navbar({ isDark, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: 'Inicio', path: '/' },
    { name: 'Habilidades', path: '/habilidades' },
    { name: 'Proyectos', path: '/works' },
    { name: 'Contacto', path: '/contacts' },
  ];

  return (
    <header className="sticky top-0 z-30 w-full border-b border-amber-200/80 bg-gradient-to-r from-amber-50/90 via-orange-50/85 to-teal-50/90 backdrop-blur-md transition-colors duration-300 dark:border-emerald-500/20 dark:bg-gradient-to-r dark:from-[#181a1f]/95 dark:via-[#1e2028]/95 dark:to-[#162220]/95">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-12">
        {/* Marca / Nombre */}
        <Link
          to="/"
          className="group flex items-center gap-2 text-xl tracking-tight transition-transform duration-300 hover:scale-[1.02]"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-orange-500 shadow-sm transition-transform duration-300 group-hover:scale-125 dark:bg-[#64f4ac] dark:shadow-[0_0_10px_rgba(100,244,172,0.7)]" />
          <span className="bg-gradient-to-r from-indigo-950 via-orange-600 to-teal-700 bg-clip-text font-bold text-transparent dark:from-white dark:via-[#64f4ac] dark:to-sky-400">
            John
          </span>{' '}
          <span className="font-light text-indigo-800/80 transition-colors group-hover:text-orange-600 dark:text-zinc-300 dark:group-hover:text-[#64f4ac]">
            Illimani
          </span>
        </Link>

        {/* Links centrales (Desktop) */}
        <ul className="hidden items-center gap-7 text-sm md:flex">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `group relative inline-flex items-center py-1.5 transition-all duration-300 ${
                    isActive
                      ? 'font-semibold text-orange-600 dark:text-[#64f4ac]'
                      : 'font-medium text-indigo-950/80 hover:-translate-y-0.5 hover:text-orange-600 dark:text-zinc-300 dark:hover:text-[#64f4ac]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="transition-transform duration-300">
                      {isActive ? `< ${item.name} >` : item.name}
                    </span>
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 rounded-full bg-gradient-to-r from-orange-500 to-teal-500 transition-all duration-300 dark:from-[#64f4ac] dark:to-sky-400 ${
                        isActive ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Redes, tema y contacto (Desktop) */}
        <div className="hidden items-center gap-3.5 text-xs md:flex">
         

          

          {/* Botón Toggle Modo Claro / Oscuro */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Cambiar tema claro u oscuro"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-amber-300/90 bg-gradient-to-tr from-amber-200 to-orange-100 text-orange-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:rotate-12 hover:scale-105 hover:from-orange-500 hover:to-amber-500 hover:text-white dark:border-emerald-500/30 dark:bg-gradient-to-tr dark:from-[#242830] dark:to-[#1d2b2a] dark:text-[#64f4ac] dark:hover:border-[#64f4ac] dark:hover:text-amber-300"
          >
            {isDark ? (
              <Sun className="h-4 w-4 transition-transform duration-300" />
            ) : (
              <Moon className="h-4 w-4 transition-transform duration-300" />
            )}
          </button>

          {/* Icono de correo circular */}
          <Link
            to="/contacts"
            aria-label="Ir a contacto"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-orange-500 to-teal-500 text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-lg dark:from-[#64f4ac] dark:to-sky-400 dark:text-[#181a1f]"
          >
            <Mail className="h-4 w-4" />
          </Link>
        </div>

        {/* Controles Móvil */}
        <div className="flex items-center gap-2.5 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Cambiar tema"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-amber-300 bg-amber-100 text-orange-700 shadow-xs transition-all duration-300 active:scale-95 dark:border-emerald-500/30 dark:bg-[#242830] dark:text-[#64f4ac]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-amber-300/80 bg-white/80 text-indigo-950 transition-all duration-300 active:scale-95 dark:border-zinc-700 dark:bg-[#24262e] dark:text-white"
          >
            {menuOpen ? (
              <X className="h-5 w-5 text-orange-600 dark:text-[#64f4ac]" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Menú desplegable móvil con animación suave */}
      <div
        className={`overflow-hidden transition-all duration-300 ease-out md:hidden ${
          menuOpen ? 'max-h-96 opacity-100 pb-4' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="mx-6 rounded-2xl border border-amber-200 bg-gradient-to-br from-white via-amber-50/90 to-teal-50/80 p-5 shadow-xl backdrop-blur dark:border-emerald-500/20 dark:bg-gradient-to-br dark:from-[#22242c]/95 dark:to-[#1a2423]/95">
          <ul className="flex flex-col gap-3.5 text-sm">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-3 py-2 transition-all duration-200 ${
                      isActive
                        ? 'bg-orange-500/15 font-bold text-orange-600 dark:bg-[#64f4ac]/15 dark:text-[#64f4ac]'
                        : 'font-medium text-indigo-950 hover:bg-amber-200/50 hover:text-orange-600 dark:text-zinc-300 dark:hover:bg-zinc-800/70 dark:hover:text-[#64f4ac]'
                    }`
                  }
                >
                  <span>{item.name}</span>
                  <span className="text-xs opacity-70">→</span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex items-center justify-between border-t border-amber-200/80 pt-4 dark:border-zinc-800">
            <div className="flex items-center gap-2.5">
              <a
                href="https://github.com/John-Illimani"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-300 bg-white text-indigo-950 transition hover:bg-orange-500 hover:text-white dark:border-zinc-700 dark:bg-[#2a2c36] dark:text-zinc-200 dark:hover:bg-[#64f4ac] dark:hover:text-[#181a1f]"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/john-illimani-6924a5301?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-amber-300 bg-white text-blue-700 transition hover:bg-blue-600 hover:text-white dark:border-zinc-700 dark:bg-[#2a2c36] dark:text-sky-400 dark:hover:bg-sky-400 dark:hover:text-[#181a1f]"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            </div>

            <Link
              to="/contacts"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-teal-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:opacity-95 dark:from-[#64f4ac] dark:to-sky-400 dark:text-[#181a1f]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Escribir</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

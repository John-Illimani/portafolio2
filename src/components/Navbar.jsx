import { Link, NavLink } from 'react-router-dom';
import { Mail, Sun, Moon, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar({ isDark, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: 'Inicio', path: '/' },
    { name: 'Habilidades', path: '/habilidades' },
    { name: 'Proyectos', path: '/works' },
    { name: 'Contacto', path: '/contacts' },
  ];

  return (
    <>
      {/* Espaciador: evita que el contenido quede debajo del navbar fijo */}
      <div aria-hidden="true" className="h-[77px] md:h-[81px]" />

      <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-[#13315C] bg-[#0B2545] shadow-md transition-colors duration-300 dark:border-zinc-800 dark:bg-[#181a1f] dark:shadow-none">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-12">
          {/* Marca / Nombre */}
          <Link
            to="/"
            className="group flex items-center gap-2 text-xl tracking-tight transition-transform duration-300 hover:scale-[1.02]"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#F97316] transition-transform duration-300 group-hover:scale-125 dark:bg-[#64f4ac]" />
            <span className="font-bold text-white">John</span>{' '}
            <span className="font-light text-[#FDBA74] transition-colors group-hover:text-white dark:text-[#64f4ac] dark:group-hover:text-teal-700">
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
                        ? 'font-semibold text-[#FDBA74] dark:text-[#64f4ac]'
                        : 'font-medium text-[#DCE7F5] hover:-translate-y-0.5 hover:text-[#FDBA74] dark:text-zinc-300 dark:hover:text-[#64f4ac]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="transition-transform duration-300">
                        {isActive ? `< ${item.name} >` : item.name}
                      </span>
                      <span
                        className={`absolute bottom-0 left-0 h-0.5 rounded-full bg-[#F97316] transition-all duration-300 dark:bg-[#64f4ac] ${
                          isActive ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Tema y contacto (Desktop) */}
          <div className="hidden items-center gap-3.5 text-xs md:flex">
            {/* Botón Toggle Modo Claro / Oscuro */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Cambiar tema claro u oscuro"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#2B4C7E] bg-[#13315C] text-[#FDBA74] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:rotate-12 hover:scale-105 hover:bg-[#F97316] hover:text-[#0B2545] dark:border-zinc-700 dark:bg-[#24262e] dark:text-[#64f4ac] dark:hover:border-[#64f4ac] dark:hover:bg-[#24262e] dark:hover:text-[#64f4ac]"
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
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F97316] text-[#0B2545] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#FB923C] dark:bg-[#64f4ac] dark:text-[#181a1f] dark:hover:bg-[#4ee39a]"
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
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#2B4C7E] bg-[#13315C] text-[#FDBA74] shadow-xs transition-all duration-300 active:scale-95 dark:border-zinc-700 dark:bg-[#24262e] dark:text-[#64f4ac]"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Abrir menú"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#2B4C7E] bg-[#13315C] text-white transition-all duration-300 active:scale-95 dark:border-zinc-700 dark:bg-[#24262e] dark:text-white"
            >
              {menuOpen ? (
                <X className="h-5 w-5 text-[#FDBA74] dark:text-[#64f4ac]" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>

        {/* Menú desplegable móvil con fondo sólido y animación suave */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-out md:hidden ${
            menuOpen ? 'max-h-96 opacity-100 pb-4' : 'max-h-0 opacity-0 pointer-events-none'
          }`}
        >
          <div className="mx-6 rounded-2xl border-2 border-[#2B4C7E] bg-[#13315C] p-5 shadow-xl transition-transform duration-300 dark:border-emerald-500/40 dark:bg-[#1f2128]">
            <ul className="flex flex-col gap-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-3.5 py-2.5 transition-all duration-200 ${
                        isActive
                          ? 'bg-[#F97316] font-bold text-[#0B2545] shadow-xs dark:bg-[#64f4ac] dark:text-[#181a1f]'
                          : 'font-semibold text-white hover:translate-x-1 hover:bg-[#1D3F72] hover:text-[#FDBA74] dark:text-zinc-200 dark:hover:bg-[#2a2d37] dark:hover:text-[#64f4ac]'
                      }`
                    }
                  >
                    <span>{item.name}</span>
                    <span className="text-xs">→</span>
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-center justify-end border-t border-[#2B4C7E] pt-4 dark:border-zinc-800">
              <Link
                to="/contacts"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#F97316] px-3.5 py-2 text-xs font-bold text-[#0B2545] shadow-xs transition-transform duration-200 hover:scale-105 hover:bg-[#FB923C] dark:bg-[#64f4ac] dark:text-[#181a1f] dark:hover:bg-[#4ee39a]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Escribir</span>
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
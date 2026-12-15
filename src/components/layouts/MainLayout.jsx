import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar';
import GlitterCanvas from '../GlitterCanvas';

export default function MainLayout() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true; // Inicia en modo oscuro como la imagen
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#2d2e32] dark:text-white">
      {/* Fondo interactivo de brillantina */}
      <GlitterCanvas isDark={isDark} />

      {/* Navbar en componente aparte */}
      <Navbar isDark={isDark} toggleTheme={() => setIsDark((prev) => !prev)} />

      {/* Contenido dinámico de las rutas */}
      <main className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <Outlet />
      </main>
    </div>
  );
}
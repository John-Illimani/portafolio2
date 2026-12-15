import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layouts/MainLayout';
import Home from './pages/Home';
import Habilidades from './pages/Habilidades';
import Proyectos from './pages/Proyectos';
import Contactos from './pages/Contactos';

// Vistas placeholder listas para que agregues tu contenido
function Services() {
  return (
    <section className="py-16">
      <span className="rounded bg-emerald-500 px-3 py-1 text-xs font-bold text-slate-950 dark:bg-[#64f4ac]">
        Servicios
      </span>
      <h2 className="mt-5 text-3xl font-normal">Desarrollo Web &amp; APIs</h2>
      <p className="mt-3 max-w-xl text-sm text-slate-600 dark:text-zinc-400">
        Creación de aplicaciones Full-Stack, automatización de procesos, integración de pagos y
        sistemas a medida.
      </p>
    </section>
  );
}

function Works() {
  return (
    <section className="py-16">
      <span className="rounded bg-emerald-500 px-3 py-1 text-xs font-bold text-slate-950 dark:bg-[#64f4ac]">
        Portafolio
      </span>
      <h2 className="mt-5 text-3xl font-normal">Proyectos Destacados</h2>
      <p className="mt-3 max-w-xl text-sm text-slate-600 dark:text-zinc-400">
        Aquí puedes listar tus sistemas desplegados con enlace a demo y repositorio.
      </p>
    </section>
  );
}

function Notes() {
  return (
    <section className="py-16">
      <span className="rounded bg-emerald-500 px-3 py-1 text-xs font-bold text-slate-950 dark:bg-[#64f4ac]">
        Notas
      </span>
      <h2 className="mt-5 text-3xl font-normal">Apuntes Técnicos</h2>
      <p className="mt-3 max-w-xl text-sm text-slate-600 dark:text-zinc-400">
        Artículos breves sobre arquitectura, React, backend y despliegue.
      </p>
    </section>
  );
}

function Contacts() {
  return (
    <section className="py-16">
      <span className="rounded bg-emerald-500 px-3 py-1 text-xs font-bold text-slate-950 dark:bg-[#64f4ac]">
        Contacto
      </span>
      <h2 className="mt-5 text-3xl font-normal">Hablemos de tu proyecto</h2>
      <p className="mt-3 max-w-xl text-sm text-slate-600 dark:text-zinc-400">
        Escríbeme por correo o GitHub para colaborar en desarrollo web o freelance.
      </p>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter >
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="habilidades" element={<Habilidades />} />
          <Route path="works" element={<Proyectos />} />
          <Route path="notes" element={<Notes />} />
          <Route path="contacts" element={<Contactos />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
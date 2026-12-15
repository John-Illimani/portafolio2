import { useEffect, useRef } from 'react';

export default function GlitterCanvas({ isDark }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    const mouse = { x: null, y: null };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      // Genera destellos que siguen al cursor
      for (let i = 0; i < 3; i++) {
        particles.push(createParticle(mouse.x, mouse.y, true));
      }
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    function createParticle(x, y, fromMouse = false) {
      return {
        x: x ?? Math.random() * canvas.width,
        y: y ?? Math.random() * canvas.height,
        size: fromMouse ? Math.random() * 2.5 + 1 : Math.random() * 1.8 + 0.5,
        speedX: (Math.random() - 0.5) * (fromMouse ? 1.8 : 0.4),
        speedY: (Math.random() - 0.5) * (fromMouse ? 1.8 : 0.4),
        alpha: fromMouse ? 1 : Math.random() * 0.6 + 0.2,
        decay: fromMouse ? Math.random() * 0.02 + 0.015 : 0,
        twinkleSpeed: Math.random() * 0.04 + 0.01,
        twinkleDir: Math.random() > 0.5 ? 1 : -1,
        isAccent: Math.random() > 0.35, // 65% verde esmeralda, 35% blanco/gris brillante
      };
    }

    // Partículas ambientales iniciales (ligeras para máximo rendimiento)
    const ambientCount = Math.min(55, Math.floor((window.innerWidth * window.innerHeight) / 22000));
    for (let i = 0; i < ambientCount; i++) {
      particles.push(createParticle());
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.decay > 0) {
          p.alpha -= p.decay;
          if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }
        } else {
          // Efecto titileo suave en partículas ambientales
          p.alpha += p.twinkleSpeed * p.twinkleDir;
          if (p.alpha >= 0.85 || p.alpha <= 0.15) p.twinkleDir *= -1;

          // Rebote en bordes
          if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
          if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

          // Atracción sutil hacia el cursor
          if (mouse.x !== null && mouse.y !== null) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 140 && dist > 1) {
              p.x += (dx / dist) * 0.45;
              p.y += (dy / dist) * 0.45;
            }
          }
        }

        const color = p.isAccent
          ? isDark
            ? `rgba(100, 244, 172, ${p.alpha})`
            : `rgba(16, 185, 129, ${p.alpha})`
          : isDark
          ? `rgba(255, 255, 255, ${p.alpha * 0.8})`
          : `rgba(30, 41, 59, ${p.alpha * 0.55})`;

        ctx.beginPath();
        // Dibuja un destello en forma de rombo/estrella sutil
        ctx.fillStyle = color;
        ctx.shadowBlur = p.isAccent ? 8 : 4;
        ctx.shadowColor = isDark ? '#64f4ac' : '#10b981';
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.shadowBlur = 0;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  );
}
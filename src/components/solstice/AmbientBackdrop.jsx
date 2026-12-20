import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

export default function AmbientBackdrop() {
  const canvasRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const glow = glowRef.current;
    if (!canvas || !glow) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let frame = 0;
    let particles = [];

    const seed = () => {
      particles = Array.from({ length: 44 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.3 + 0.35,
        vy: -(Math.random() * 0.16 + 0.04),
        vx: (Math.random() - 0.5) * 0.07,
        a: Math.random() * 0.28 + 0.06,
        gold: Math.random() > 0.55,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const paint = (move) => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (move) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold ? `rgba(228,190,120,${p.a})` : `rgba(239,68,84,${p.a * 0.9})`;
        ctx.fill();
      }
    };

    const animate = () => {
      paint(true);
      frame = requestAnimationFrame(animate);
    };

    resize();

    const reduced = prefersReducedMotion();
    if (reduced) {
      paint(false);
    } else {
      frame = requestAnimationFrame(animate);
    }

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        glow.style.transform = `translate3d(0, ${Math.min(window.scrollY * 0.07, 220)}px, 0)`;
        ticking = false;
      });
    };

    const onVisibility = () => {
      if (reduced) return;
      if (document.hidden) {
        cancelAnimationFrame(frame);
      } else {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(animate);
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div
          ref={glowRef}
          className="absolute inset-0 will-change-transform"
          style={{
            backgroundImage:
              "radial-gradient(1200px 700px at 20% 8%, rgba(168,28,58,0.30), transparent 65%), radial-gradient(1000px 650px at 85% 18%, rgba(126,34,92,0.28), transparent 65%), radial-gradient(900px 620px at 55% 96%, rgba(217,119,6,0.16), transparent 65%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 50% 0%, transparent 35%, rgba(11,9,16,0.55) 100%)",
          }}
        />
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-70" />
      </div>
      <div aria-hidden="true" className="grain-overlay" />
    </>
  );
}
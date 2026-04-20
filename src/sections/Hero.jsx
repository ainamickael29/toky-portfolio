import pdp from "../assets/profil/photo_profil.jpg";
import { useEffect, useRef } from "react";
import gsap from "gsap";

function Hero() {
  const nameRef = useRef(null);

  useEffect(() => {
    const el = nameRef.current;
    const text = el.innerText;
    el.innerHTML = "";
    const chars = text.split("");
    chars.forEach((char) => {
      const span = document.createElement("span");
      span.innerText = char === " " ? "\u00A0" : char;
      span.classList.add("char");
      el.appendChild(span);
    });

    gsap.from(".char", {
      opacity: 0,
      y: 80,
      rotateX: 90,
      filter: "blur(8px)",
      duration: 0.8,
      stagger: 0.04,
      ease: "power4.out",
    });
  }, []);

  return (
    <div className="relative min-h-screen flex items-center px-6 md:px-10 py-20 overflow-hidden">

      {/* ── IMAGE DE PROFIL EN ARRIÈRE-PLAN ── */}
      <img
        src={pdp}
        alt="Toky Angelot"
        className="absolute right-0 top-0 h-full w-1/2 object-cover object-top pointer-events-none select-none"
        style={{
          filter: "grayscale(100%) contrast(1.05)",
          opacity: 0.7,
          maskImage: `
            linear-gradient(to left, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0) 75%),
            linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 5%, rgba(0,0,0,1) 90%, rgba(0,0,0,0) 100%)
          `,
          WebkitMaskImage: `
            linear-gradient(to left, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0) 75%),
            linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 5%, rgba(0,0,0,1) 90%, rgba(0,0,0,0) 100%)
          `,
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      />

      {/* Fondu gauche pour protéger le texte */}
      <div
        className="absolute left-0 top-0 bottom-0 w-3/5 pointer-events-none"
        style={{
          background: "linear-gradient(to right, var(--bg-primary, #0a0a0a) 55%, transparent)",
          zIndex: 1,
        }}
      />

      {/* ── CONTENU ── */}
      <div className="relative z-10 w-full flex flex-col gap-10">
<div className="flex items-center gap-4"> <div className="w-0.5 h-32 bg-[var(--bg-tertiary)]"></div> </div>
        <div className="flex flex-col gap-4">
          <p className="lexend text-[var(--text-secondary)] uppercase text-xs">
            Web Designer — Développeur Frontend
          </p>
          <h1 ref={nameRef} className="name text-[var(--text-primary)] break-words">
            Toky <br /> Angelot
          </h1>
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-10">
          <div className="md:w-1/3 text-[var(--text-secondary)] lexend text-xs leading-relaxed">
            <span className="uppercase text-[10px]">Communiquons avec une interface innovante car :</span> <br />
            <span className="text-[var(--text-primary)]">
              {" "}"L'expérience et l'interface n'est pas juste un métier, c'est une responsabilité"
            </span>
          </div>

          <div className="flex flex-col gap-3 md:items-end">
            <button className="flex items-center gap-2 px-5 h-8 rounded-full bg-[var(--bg-secondary)] border border-green-600 text-green-600 uppercase text-xs">
              <div className="w-2 h-2 rounded-full bg-green-600" />
              disponible pour travailler
            </button>
            <button className="px-5 h-8 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] uppercase text-xs text-[var(--text-secondary)]">
              Antananarivo, Madagascar
            </button>
            <button className="px-5 h-8 rounded-full bg-[var(--bg-secondary)] border border-[var(--border-color)] uppercase text-xs text-[var(--text-secondary)]">
              Freelance
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Hero;
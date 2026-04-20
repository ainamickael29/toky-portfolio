import { useEffect, useRef } from "react";
import gsap from "gsap";

function Loader() {
  const textRef = useRef(null);
  const barRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // animation du texte TK
    tl.fromTo(
      textRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.8, ease: "power3.out" }
    );

    // barre de chargement
    tl.fromTo(
      barRef.current,
      { width: "0%" },
      { width: "100%", duration: 2, ease: "power2.inOut" },
      "-=0.3"
    );

    // sortie loader
    tl.to(containerRef.current, {
      opacity: 0,
      delay: 0.3,
      duration: 0.6,
      ease: "power2.out",
    });

  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 flex flex-col items-center justify-center 
      bg-[var(--bg-primary)] text-[var(--text-primary)] lexend z-50"
    >

      {/* TEXT TK */}
      <h1
        ref={textRef}
        className="text-6xl font-bold tracking-widest name"
      >
        TK
      </h1>

      {/* BAR */}
      <div className="w-64 h-[2px] bg-[var(--border-color)] mt-6 overflow-hidden">
        <div
          ref={barRef}
          className="h-full bg-[var(--text-primary)]"
        />
      </div>

    </div>
  );
}

export default Loader;
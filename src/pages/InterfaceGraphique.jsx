import BackButton from "../components/BackButton";
import ThemeToggle from "../components/ThemeToogle";
import Section from "../components/SectionInterfaceGraph";

import {
  projectsDone,
  projectsOngoing,
  researchProjects,
} from "../data/projectsInterfaceGraph"; // ou developpementAppli

function InterfaceGraphique() {
  return (
    <div className="px-6 md:px-20 py-10 md:py-20 lexend relative">

      {/* THEME TOGGLE */}
      <div className="fixed bottom-5 md:bottom-20 right-5 md:right-20 z-40">
        <ThemeToggle />
      </div>

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5">

        <BackButton />

        <h1 className="text-xl md:text-2xl lg:text-3xl title text-[var(--text-primary)] text-center md:text-left">
          Interface Graphique
        </h1>

      </div>

      {/* SECTIONS */}
      <Section title="Projets réalisés" data={projectsDone} />

      <Section title="Projets en cours" data={projectsOngoing} />

      <Section title="Projet de recherche" data={researchProjects} />

    </div>
  );
}

export default InterfaceGraphique;
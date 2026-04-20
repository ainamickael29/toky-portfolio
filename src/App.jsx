import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import Hero from "./sections/Hero";
import BarSeparation from "./sections/BarSeparation";
import ProjectsDone from "./sections/ProjectsDone";
import Contact from "./sections/Contact";
import Skills from "./sections/Skills";
import InterfaceGraphique from "./pages/InterfaceGraphique";
import DeveloppementAppli from "./pages/DeveloppementAppli";
import Loader from "./components/Loader";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <>
      <ScrollToTop /> {/* 👈 AJOUT ICI */}

      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <div className="text-[var(--text-secondary)]">
                <section id="home"><Hero /></section>
                <section id="bar-separations"><BarSeparation /></section>
                <section id="projects-done"><ProjectsDone /></section>
                <section id="skills"><Skills /></section>
                <section id="contact"><Contact /></section>
              </div>
            </>
          }
        />

        {/* PAGES */}
        <Route path="/interface-graphique" element={<InterfaceGraphique />} />
        <Route path="/developpement-application" element={<DeveloppementAppli />} />

      </Routes>
    </>
  );
}
export default App;
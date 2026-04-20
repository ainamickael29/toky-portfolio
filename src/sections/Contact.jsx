import { GoArrowUpRight } from "react-icons/go";

function Contact() {
  return (
    <div className="mt-20 md:mt-40 mb-10 px-6 sm:px-10 md:px-20 lexend">
      
      <p className="mt-4 text-[var(--text-secondary)] uppercase text-xs">
        Entrer en contact
      </p>

      <h1 className="contact text-[var(--text-primary)] mt-10 text-4xl sm:text-6xl md:text-8xl">
        Dites Bonjour !
      </h1>

      <a href="mailto:tonemail@gmail.com?subject=Contact%20Portfolio&body=Bonjour%20je%20souhaite%20discuter%20avec%20vous">
        <h1 className="flex items-center gap-2 text-[var(--text-primary)] mt-5 hover:text-yellow-500 text-xl xs:text-xl sm:text-2xl md:text-3xl">
          Parlons-en <GoArrowUpRight />
        </h1>
      </a>

      {/* Infos */}
      <div className="mt-16 md:mt-20 w-full flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        
        <div>
          <p className="text-[var(--text-secondary)] text-xs">
            angelotferdinand@gmail.com
          </p>
          <p className="mt-2 text-[var(--text-secondary)] text-xs">
            Antananarivo - Madagascar
          </p>
        </div>

        <div className="flex flex-wrap gap-6 uppercase text-xs text-[var(--text-secondary)]">
          <p>e-mail</p>
          <p>linkedin</p>
          <p>git</p>
          <p>discord</p>
        </div>
      </div>

      <div className="mt-10 w-full border-b border-[var(--border-color)]"></div>

      <div className="flex justify-center text-xs mt-4 text-[var(--text-secondary)] text-center">
        © 2026 Toky Angelot · Web designer - Intégrateur web
      </div>
    </div>
  );
}

export default Contact;
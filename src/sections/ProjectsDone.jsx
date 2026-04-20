import designImage from "../assets/toky.jpg";
import { GoArrowRight } from "react-icons/go";
import { Link } from "react-router-dom";
import devapp from "../assets/projets_image/devapp.png";


function ProjectsDone() {
  return (
    <div className="my-20 px-6 md:px-20 lexend">

      <div className="mt-20 md:mt-40 mb-10 text-sm uppercase">
        projet réalisé
      </div>

      <div className="w-full mb-10 border-b border-[var(--border-color)]"></div>

      {/* SECTION 1 */}
      <div className="w-full flex flex-col md:flex-row gap-10 items-start">

        {/* LEFT */}
        <div className="w-full md:w-1/2 border border-[var(--border-color)] p-6 md:p-20">
          <div className="text-xs uppercase">Interface graphique</div>
          <div className="w-20 h-0.5 bg-[var(--bg-tertiary)] mt-1"></div>

          <h1 className="text-[var(--text-primary)] text-2xl md:text-4xl font-bold pt-6 md:pt-10 pb-5">
            Proposer des interfaces apaisantes pour partager une passion.
          </h1>

          <div className="flex flex-wrap gap-3 md:gap-5">
            {["Design Graphique", "Web Design", "Branding"].map((item) => (
              <button
                key={item}
                className="px-4 md:px-5 h-8 rounded-full border border-[var(--border-color)]
                hover:bg-[var(--hover-bg)] uppercase transition text-xs"
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="w-full md:w-1/2 flex flex-col items-end">

          <Link to="/interface-graphique">
            <button className="flex items-center gap-2 px-5 h-8 rounded-full mb-5
              bg-[var(--bg-secondary)]
              border border-[var(--border-color)]
              hover:bg-[var(--hover-bg)]
              uppercase transition text-xs">
              <span>voir</span>
              <GoArrowRight />
            </button>
          </Link>

          <img
            src={designImage}
            alt=""
            className="w-full border border-[var(--border-color)]"
          />
        </div>
      </div>

      {/* SECTION 2 */}
      <div className="w-full flex flex-col md:flex-row gap-10 my-20 items-start">

        {/* LEFT */}
        <div className="w-full md:w-1/2 border border-[var(--border-color)] p-6 md:p-20">
          <div className="text-xs uppercase">Développement d'application</div>
          <div className="w-20 h-0.5 bg-[var(--bg-tertiary)] mt-1"></div>

          <h1 className="text-[var(--text-primary)] text-2xl md:text-4xl font-bold pt-6 md:pt-10 pb-5">
            Codage soigné pour une meilleure expérience utilisateur.
          </h1>

          <div className="flex flex-wrap gap-3 md:gap-5">
            {["CSS / JS", "Angular", "React"].map((item) => (
              <button
                key={item}
                className="px-4 md:px-5 h-8 rounded-full border border-[var(--border-color)]
                hover:bg-[var(--hover-bg)] uppercase transition text-xs"
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="w-full md:w-1/2 flex flex-col items-end">

          <Link to="/developpement-application">
            <button className="flex items-center gap-2 px-5 h-8 rounded-full mb-5
              bg-[var(--bg-secondary)]
              border border-[var(--border-color)]
              hover:bg-[var(--hover-bg)]
              uppercase transition text-xs">
              <span>voir</span>
              <GoArrowRight />
            </button>
          </Link>

          <img
            src={devapp}
            alt=""
            className="w-full border border-[var(--border-color)]"
          />
        </div>
      </div>

      <div className="w-full mb-10 border-b border-[var(--border-color)]"></div>
    </div>
  );
}

export default ProjectsDone;
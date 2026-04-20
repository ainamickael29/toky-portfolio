import { GoArrowUpRight } from "react-icons/go";
import cvFile from "../assets/files/cv.pdf"

function Skills() {
const handleDownloadCV = () => {
  window.open(cvFile, "_blank"); // ouvre dans un nouvel onglet
};

  const experiences = [
    {
      title: "Universite Fianarantsoa - PNUD",
      date: "2024 - 2025",
      role: "Designer Web",
    },
    {
      title: "AIT Tourisme",
      date: "2024",
      role: "Integrateur web",
    },
    {
      title: "Watered",
      date: "2023",
      role: "Conception design - Realisation projet web",
    },
    {
      title: "EMIT",
      date: "2022 - 2024",
      role: "Graphique Designer",
    },
    {
      title: "ESCA Antanimena",
      date: "2022",
      role: "Web designer - Integrateur web",
    },
  ];

  const skills = [
    "Adobe XD",
    "Photoshop",
    "Illustrator",
    "Spline",
    "Figma",
    "HTML / CSS",
    "JavaScript",
    "Angular",
    "React",
    "PrimeNG",
    "GSAP",
    "Object2VR",
    "Pano2VR",
  ];

  return (
    <div className="my-20 px-6 md:px-20 lexend">
      <div className="my-20 md:my-40 text-sm uppercase">MON HISTOIRE</div>

      <div className="w-full border-b border-[var(--border-color)]"></div>

      {/* MAIN GRID */}
      <div className="flex flex-col md:flex-row justify-between my-10 gap-10">
        {/* LEFT */}
        <div className="w-full md:w-1/2 text-base md:text-xl">
          <p>
            {" "}
            Je suis né en mai 2002 à Antananarivo. J’ai été étudiant à l’ESCA
            Antanimena, où j’ai obtenu mon baccalauréat dans la série Technique
            tertiaire en 2020. Déjà passionné par le développement de logiciels,
            j’ai poursuivi mon parcours à l’EMIT Fianarantsoa en 2021.{" "}
          </p>
          <br />{" "}
          <p>
            {" "}
            Dès ma première année, je me suis consacré à l’étude de l’interface
            web en commençant par les langages de base. Les trois années
            suivantes ont suivi la même orientation, mais avec des langages de
            programmation plus avancés. En deuxième année, je me suis posé la
            question suivante : « Pourquoi ne pas créer moi-même mes propres
            designs et les réaliser ensuite ? » C’est à ce moment-là que j’ai
            commencé à me former aux outils Adobe. Par la suite, plusieurs
            collègues et clients m’ont sollicité pour la création de logos,
            d’affiches, de roll-ups, ainsi que de web designs.{" "}
          </p>
          <br />{" "}
          <p>
            {" "}
            À la suite de mon stage chez Watred actuellement <a href="https://www.waterskystudio.com/" className="text-yellow-500 flex items-center">Watersky <GoArrowUpRight /></a>, j’ai
            acquis des compétences dans le domaine de la 3D et de la
            visualisation architecturale. Mon rôle consistait à rechercher des
            solutions d’interaction 3D pour une plateforme, notamment sous forme
            de <a href="https://www.youtube.com/watch?v=-p6qO0HRSkM"  className="text-yellow-500 flex items-center">maquette orbitale<GoArrowUpRight />.</a>
            Au cours de ma deuxième année, on a participé au concours EMIHACK. Malheureusement, nous n’avons pas obtenu de prix.
            En troisième année, j’ai pris part à un deuxième concours : Acces DevHub, où on etait en 4ᵉ place en tant qu’intégrateur web. La même année, j’ai également participé au Hackathon du Mois de l’Innovation, organisé par le PNUD et l’Université de Fianarantsoa, où j’ai remporté la 1ʳᵉ place.
            {" "}
          </p>
          <br />{" "}
          <p>
            {" "}
            En quatrième année, j’ai suivi un parcours en Ingénierie géospatiale et technologies de l’information. Cette orientation était cohérente avec mes acquis en traitement d’image et en design, ainsi que ma compréhension des systèmes de transmission d’information. Mon profil de designer et d’intégrateur web constitue un atout dans des domaines tels que la photogrammétrie et les bases de données géospatiales.
            {" "}
            {" "}
L’un des aspects les plus intéressants de ce parcours réside dans sa finalité : grâce au traitement d’image et aux technologies géospatiales, il est possible d’assurer le suivi de chantier et la modélisation de bâtiments.            {" "}
          </p>
        </div>

        {/* RIGHT */}
        <div className="w-full md:w-1/2 md:ml-40">
          {/* EXPERIENCE */}
          <div className="text-xs uppercase">experience</div>

          <div className="my-10">
            {experiences.map((exp, index) => (
              <div key={index} className="my-5">
                <div className="flex flex-col md:flex-row md:justify-between gap-1">
                  <span className="title text-[var(--text-primary)] text-sm md:text-base">
                    {exp.title}
                  </span>

                  <span className="text-xs text-[var(--text-secondary)]">
                    {exp.date}
                  </span>
                </div>

                <div className="text-xs py-2 text-[var(--text-secondary)]">
                  {exp.role}
                </div>

                <div className="w-full border-b border-[var(--border-color)]"></div>
              </div>
            ))}
          </div>

          {/* SKILLS */}
          <div className="text-xs uppercase">competences</div>

          <div className="my-10 flex flex-wrap gap-2 md:gap-3">
            {skills.map((skill, index) => (
              <button
                key={index}
                className="flex items-center px-3 md:px-5 h-7 md:h-8 rounded-full
              border border-[var(--border-color)]
              hover:bg-[var(--hover-bg)]
              uppercase transition duration-300 text-[var(--primary)] text-[10px] md:text-xs"
              >
                {skill}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full border-b border-[var(--border-color)]"></div>
      <div className=" text-[12px] mt-10">
        En tant que designer, je m’intègre facilement au sein d’une équipe et je comprends rapidement les besoins des utilisateurs. Cela me permet de guider efficacement les développeurs sur des projets web ou mobiles.
        En tant que développeur, mes designs ne se limitent pas à des interfaces statiques : avant même la conception, je m’assure de leur faisabilité technique en explorant différentes solutions possibles.
      </div>
      {/* BUTTON */}
<button
  onClick={handleDownloadCV}
  className="flex items-center justify-center md:justify-end gap-2 px-5 h-9 md:h-8 rounded-full my-10
  bg-[var(--bg-secondary)] 
  border border-[var(--border-color)]
  hover:bg-[var(--hover-bg)]
  uppercase transition duration-300 text-[var(--primary)] text-xs w-full md:w-auto"
>
  Télécharger CV <GoArrowUpRight />
</button>
    </div>
  );
}

export default Skills;

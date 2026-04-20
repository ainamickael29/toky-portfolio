import toky from "../assets/toky.jpg";
import none from "../assets/projets_image/aucune image.png";
import esca from "../assets/projets_image/esca.png";
import ait from "../assets/projets_image/ait.png";
import matac from "../assets/projets_image/web matac 1.PNG";
import photogramm from "../assets/projets_image/maquette.png";


export const projectsDone = [
  {
    title: "ESCA Antanimena",
    category: "Conception et realisation du site : https://esca.mg/",
    image: esca,
  },
  {
    title: "AIT Madagascar",
    category: "Integration web front-office et back-office (70%) : https://ait-madagascar.mg/",
    image: ait,
  },
  {
    title: "MATAC Madagascar",
    category: "Designer - Integrateur web back-office",
    image: matac,
  },
];

export const projectsOngoing = [
  {
    title: "Devellopement - Integration 3D - Visualisation architecturale",
    category: "Gestion de reservation et location d'appartement a l'aide du maquette orbitale",
    image: none,
  },
];

export const researchProjects = [
  {
    title: "Photogrammetrie",
    category: "Solution pour une suivie de chantier a partir d'une sequence d'image",
    image: photogramm,
  },
];
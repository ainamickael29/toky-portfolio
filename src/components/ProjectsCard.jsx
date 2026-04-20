function ProjectCard({ project }) {
  return (
    <div className="relative group w-full">

      {/* BACK */}
      <div className="absolute inset-0 -translate-x-3 -translate-y-3 md:-translate-x-5 md:-translate-y-5
        border border-[var(--border-color)]
        transition-all duration-500
        group-hover:translate-x-0 group-hover:translate-y-0"
      />

      {/* FRONT */}
      <div className="relative border border-[var(--border-color)] overflow-hidden bg-black">

        <img
          src={project.image}
          className="w-full h-[250px] sm:h-[320px] md:h-[450px] object-cover
          opacity-60 group-hover:opacity-80 transition duration-500
          group-hover:scale-105 md:group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-black/50" />

        {/* TEXT */}
        <div className="absolute bottom-0 p-4 md:p-5 w-full
          translate-y-20 md:translate-y-40
          group-hover:translate-y-0 transition duration-500">

          <div className="text-[10px] md:text-xs uppercase text-white opacity-70">
            {project.category}
          </div>

          <h2 className="text-white text-sm md:text-lg mt-1 md:mt-2">
            {project.title}
          </h2>

        </div>

      </div>
    </div>
  );
}

export default ProjectCard;
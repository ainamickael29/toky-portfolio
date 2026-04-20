import ProjectCard from "./ProjectsCard";

function Section({ title, data }) {
  return (
    <div className="my-20 px-6 md:px-20">

      <h2 className="text-sm uppercase text-[var(--text-secondary)] my-10 md:my-20">
        {title}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 lg:gap-20">

        {data.map((project, i) => (
          <ProjectCard key={i} project={project} />
        ))}

      </div>

    </div>
  );
}

export default Section;
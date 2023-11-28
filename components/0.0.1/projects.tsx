import { ProjectsProps } from "@/types";
import { Project } from "./project";

export function Projects({ title, projects }: ProjectsProps) {
  return (
    <section
      id="projects"
      className="w-full flex flex-col items-center justify-center py-12">
      <div className="w-full flex justify-center items-center mb-12">
        <h1 className="text-4xl  font-extrabold text-primary-500">{title} </h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-6 gap-4 justify-center items-center">
        {projects.map((project) => (
          <Project key={project.name} {...project} />
        ))}
      </div>
    </section>
  );
}

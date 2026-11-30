import ProjectCard from './ProjectCard';
import { Project } from '@/lib/projects-db';

interface ProjectListProps {
  projects: Project[];
  currentUserId?: number | null;
}

export default function ProjectList({
  projects,
  currentUserId = null,
}: ProjectListProps) {
  return (
      <section className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            id={project.id}
            ownerId={project.ownerId}
            title={project.title}
            description={project.description}
            technologies={project.technologies}
            link={project.link}
            currentUserId={currentUserId}
          />
        ))}
      </section>
  );
}
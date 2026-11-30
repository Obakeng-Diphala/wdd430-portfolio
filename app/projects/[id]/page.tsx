import { notFound } from "next/navigation";
import { getProjectById } from "@/lib/projects-db";

export default async function ProjectPage(props: {
    params: Promise<{ id: string }>;
}) {
  const { id: idString } = await props.params;
  const id = Number(idString);

  if (Number.isNaN(id)) {
    notFound();    
  }
  
  const project = await getProjectById(id);  
  
  if (!project) {
    notFound();    
  } 
  
    return (
        <article className="mx-auto max-w-3xl p-6">
          <h1 className="mb-4 text-3xl font-bold">{project.title}</h1>
          <p>project.description</p>

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-blue-600 hover:underline"
            >
              Visit Project
            </a>
          )}
        </article>
    );  
}
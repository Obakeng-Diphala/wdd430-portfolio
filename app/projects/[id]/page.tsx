import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectById } from "@/lib/projects-db";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id: idString } = await params;
  const id = Number(idString);

  if (Number.isNaN(id)) {
    return {
      title: "Project Not Found",
      description: "The requested portfolio project could not be found.",
    };
  }
  
  const project = await getProjectById(id);

  if (!project) {
    return {
      title: "Project Not Found",
      description: "The requested portfolio project could not be found.",
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
    },
  };
}  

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
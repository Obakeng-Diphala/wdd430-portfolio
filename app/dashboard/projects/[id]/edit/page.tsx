import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import ProjectForm from "@/components/ProjectForm";
import { getProjectById } from "@/lib/projects-db";
import { updateProject } from "@/lib/actions";

export default async function EditProjectPage(props: {
  params: Promise<{ id: string }>;  
}) {
  // Protect the page even though middleware already covers /dashboard
  const session = await auth();
    
    if (!session?.user?.id) {
        redirect("/login");
  }

    const { id: projectId } = await props.params;
    const id = Number(projectId);

    if (Number.isNaN(id)) {
        notFound();
    }

    const project = await getProjectById(id);

    if (!project) {
        notFound();
    }

    const updateProjectWithId = updateProject.bind(null, id);

    return (
      <main className="mx-auto max-w-2xl p-6">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Edit Project</h1>

          <Link
            href="/projects"
            className="text-sm text-gray-600 hover:underline"
          >
            ← Back to Projects
          </Link>
        </div>
            
        <ProjectForm
          action={updateProjectWithId}
          submitLabel="Save Changes" 
          project={{
            title: project.title,
            description: project.description,
            technologies: project.technologies,
            type: project.type,
            link: project.link,
          }}
        />    
      </main>
    );
}
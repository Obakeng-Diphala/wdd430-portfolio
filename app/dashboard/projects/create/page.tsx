import { redirect } from "next/navigation";
import { auth } from "@/auth";
import Link from "next/link";
import ProjectForm from "@/components/ProjectForm";    
import { createProject } from "@/lib/actions";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "New Project",
  description: "Create and publish a new portfolio project from the dashboard.",   
};

export default async function CreateProjectPage() {
    const session = await auth();
  
    if (!session?.user?.id) {
        redirect("/login");
    }

    return (
        <main className="mx-auto max-w-2xl p-6">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold">Create New Project</h1>
            
                <Link
                    href="/projects"
                    className="text-sm text-gray-600 hover:underline"
                >
                    ← Back to Projects
                </Link>
            </div>

            <ProjectForm
                action={createProject}
                submitLabel="Create Project"
            />
        </main>
    );
}
    

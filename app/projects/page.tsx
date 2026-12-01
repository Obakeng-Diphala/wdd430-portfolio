import Link from "next/link";
import { auth } from "@/auth";
import ProjectList from "@/components/ProjectList";
import ProjectSearch from "@/components/ProjectSearch";
import Pagination from "@/components/Pagination";
import { fetchFilteredProjects, fetchProjectPages } from "@/lib/projects-db";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "projects",
  description: "Browse full-stack web development and software engineering projects."
};  

export default async function ProjectsPage(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const session = await auth();
  const currentUserId = session?.user?.id
    ? Number(session.user.id)
    : null;
  
  const canManage = currentUserId !== null;

  const searchParams = await props.searchParams;
  const query = searchParams?.query || "";
  const currentPage = Number(searchParams?.page) || 1;

  const [projects, totalPages] = await Promise.all([
    fetchFilteredProjects(query, currentPage),
    fetchProjectPages(query),
  ]);

  const projectListItems = projects.map((project) => ({
    ...project,
    link: project.link ?? undefined,
  }));

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="mb-4 text-2xl font-bold">Projects Overview</h1>
      <ProjectSearch placeholder="Search by title or description..." />

      {canManage && (
        <Link
          href="/dashboard/projects/create"
          className="mb-4 inline-block rounded-md bg-blue-600 px-4 py-2 text-white"
        >
          Create Project
        </Link>
      )}

      <ProjectList projects={projectListItems} currentUserId={currentUserId} />

      <Pagination totalPages={totalPages} />
    </main>
  );
}

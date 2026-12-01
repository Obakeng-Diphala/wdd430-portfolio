import ProjectList from "@/components/ProjectList";
import type { Project } from "@/lib/projects-db";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Open Source",
  description: "Open-source software contributions and community projects.",
};

export default async function OpenSourceProjectsPage() {

  const baseURL = process.env.APP_BASE_URL ?? "http://localhost:3000";
  const response = await fetch(
    new URL("/api/projects?type=opensource", baseURL),
    {
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch open source projects");
  }

  const projects = (await response.json()) as Project[];
  const projectListItems = projects.map((project) => ({
    ...project,
    link: project.link ?? undefined,
  }));

  return (
    <main>
      <h1>Open Source Projects</h1>
      <ProjectList projects={projectListItems} />
    </main>
  );
}

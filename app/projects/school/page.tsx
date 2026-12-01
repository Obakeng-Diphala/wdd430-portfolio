import { Suspense } from "react";
import SchoolProjectList from "@/components/SchoolProjectList";
import ProjectListSkeleton from "@/components/ProjectListSkeleton";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "School Projects",
  description: "Academic web development and software coursework projects.", 
};

export default function SchoolProjectsPage() {
  return (
    <main>
      <h1>School Projects</h1>
      <Suspense fallback={<ProjectListSkeleton />}>
        <SchoolProjectList />
      </Suspense>
    </main>
  );
}
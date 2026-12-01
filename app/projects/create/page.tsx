import type { Metadata } from 'next';
import { redirect } from "next/navigation";


export const metadata: Metadata = {
  title: "Create Project",
  description: "Add a new project to the portfolio."  
};

export default function CreateProjectRedirect() {
    redirect("/dashboard/projects/create");  
}
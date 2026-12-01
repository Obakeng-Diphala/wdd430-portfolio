import { redirect } from "next/navigation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Manage portfolio projects and account settings."
};

export default function DashboardPage() {
  redirect("/projects");  
}

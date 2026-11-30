import { redirect } from "next/navigation";

export default function CreateProjectRedirect() {
    redirect("/dashboard/projects/create");  
}
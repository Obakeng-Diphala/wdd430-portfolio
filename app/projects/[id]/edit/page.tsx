import { redirect } from "next/navigation";

export default async function EditProjectRedirect(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;

  redirect(`/dashboard/projects/${id}/edit`);
}  
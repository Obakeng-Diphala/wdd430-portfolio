"use server";

import { auth } from "@/auth";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  insertProject,
  updateProjectById,
  deleteProjectById,
} from "./projects-db";

async function requireOwnerSession(): Promise<number> {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("Not authenticated");
  }

  const ownerId = Number(session.user.id);

  if (!Number.isInteger(ownerId)) {
    throw new Error("Invalid owner ID");
  }

  return ownerId;
}

const ProjectFormSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  technologies: z.string().min(1, "Technologies are required"),
  type: z.enum(["opensource", "school"]).default("school"),
  link: z.string().optional(),
});

export type ProjectFormState = {
  message: string;
  errors: Partial<
    Record<"title" | "description" | "technologies" | "type" | "link", string[]>
  >;
};

export async function createProject(
  _prevState: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  const ownerId = await requireOwnerSession();

  const validateFields = ProjectFormSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    technologies: formData.get("technologies"),
    type: formData.get("type") || "school",
    link: formData.get("link") || undefined,
  });

  if (!validateFields.success) {
    return {
      message: "Please correct the highlighted fields.",
      errors: validateFields.error.flatten().fieldErrors,
    };
  }

  const { title, description, technologies, type, link } = validateFields.data;
  const techArray = technologies
    .split(",")
    .map((tech) => tech.trim())
    .filter(Boolean);

  await insertProject({
    ownerId,
    title,
    description,
    type,
    technologies: techArray,
    link,
  });

  revalidatePath("/projects");
  redirect("/projects");
}

export async function updateProject(
  id: number,
  _prevState: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  const ownerId = await requireOwnerSession();

  const validateFields = ProjectFormSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    technologies: formData.get("technologies"),
    type: formData.get("type") || "school",
    link: formData.get("link") || undefined,
  });

  if (!validateFields.success) {
    return {
      message: "Please correct the highlighted fields.",
      errors: validateFields.error.flatten().fieldErrors,
    };
  }

  const { title, description, technologies, type, link } = validateFields.data;
  const techArray = technologies
    .split(",")
    .map((tech) => tech.trim())
    .filter(Boolean);

  const updated = await updateProjectById(id, ownerId, {
    title,
    description,
    type,
    technologies: techArray,
    link: link || null,
  });

  if (!updated) {
    throw new Error("Not authorized");
  }

  revalidatePath("/projects");
  redirect("/projects");
}

export async function deleteProject(id: number) {
  const ownerId = await requireOwnerSession();
    
  const deleted = await deleteProjectById(id, ownerId);

  if (!deleted) {
    throw new Error("Not authorized");
  }
  revalidatePath("/projects");
}

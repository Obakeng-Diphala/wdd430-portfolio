import { neon } from "@neondatabase/serverless";

export interface Project {
  id: number;
  ownerId: number;
  title: string;
  description: string;
  type: "opensource" | "school";
  technologies: string[];
  link?: string | null;
}

function getSql() {
  const databaseUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!databaseUrl)
    throw new Error("DATABASE_URL environment variable is not set");
  return neon(databaseUrl);
}

function mapProject(row: Record<string, unknown>): Project {
  return {
    id: Number(row.id),
    ownerId: Number(row.owner_id),
    title: String(row.title),
    description: String(row.description),
    type: row.type as "opensource" | "school",
    technologies: row.technologies as string[],
    link: (row.link as string | null) ?? null,
  };
}

export async function getProjects(type?: string | null): Promise<Project[]> {
  const sql = getSql();
  const rows = type
    ? await sql`SELECT * FROM projects WHERE type = ${type} ORDER BY id ASC`
    : await sql`SELECT * FROM projects ORDER BY id ASC`;
  
  return rows.map((row) => mapProject(row));
}

export async function getProjectById(id: number): Promise<Project | null> {
  const sql = getSql();
  const rows = await sql`SELECT * FROM projects WHERE id = ${id} LIMIT 1`;

  return rows[0] ?mapProject(rows[0]) : null;
}

const ITEMS_PER_PAGE = 6;

export async function fetchFilteredProjects(
  query: string,
  currentPage: number,
): Promise<Project[]> {
  const sql = getSql();
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;
  const searchPattern = `%${query}%`;
  const rows = await sql`
    SELECT * FROM projects
    WHERE title ILIKE ${searchPattern} OR description ILIKE ${searchPattern}
    ORDER BY id ASC LIMIT ${ITEMS_PER_PAGE} OFFSET ${offset}
  `;
  return rows.map((row) => mapProject(row));
}

export async function fetchProjectPages(query: string): Promise<number> {
  const sql = getSql();
  const searchPattern = `%${query}%`;
  const rows = await sql`
    SELECT COUNT(*) AS count FROM projects
    WHERE title ILIKE ${searchPattern} OR description ILIKE ${searchPattern}
  `;
  const totalCount = Number(rows[0]?.count ?? 0);
  return Math.max(1, Math.ceil(totalCount / ITEMS_PER_PAGE));
}

export async function insertProject(data: {
  ownerId: number;
  title: string;
  description: string;
  type: "opensource" | "school";
  technologies: string[];
  link?: string | null;
}) {
  const sql = getSql();

  await sql`
    INSERT INTO projects (owner_id, title, description, type, technologies, link)
    VALUES ( ${data.ownerId}, ${data.title}, ${data.description}, ${data.type}, ${data.technologies}, ${data.link ?? null})
  `;
}

export async function updateProjectById(
  id: number,
  ownerId: number,
  data: {
    title: string;
    description: string;
    type: "opensource" | "school";
    technologies: string[];
    link?: string | null;
  },
): Promise<boolean> {
  const sql = getSql();

  const rows = await sql`
    UPDATE projects
    SET title = ${data.title}, description = ${data.description}, type = ${data.type},
        technologies = ${data.technologies}, link = ${data.link ?? null}
    WHERE id = ${id}
      AND owner_id = ${ownerId}
    RETURNING id  
  `;

  return rows.length > 0;
}

export async function deleteProjectById(
  id: number,
  ownerId: number,
): Promise<boolean> {
  const sql = getSql();

  const rows = await sql`
    DELETE FROM projects
    WHERE id = ${id}
      AND owner_id = ${ownerId}
    RETURNING id  
  `;

  return rows.length > 0;
}

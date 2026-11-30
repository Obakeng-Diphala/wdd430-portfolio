import { neon } from "@neondatabase/serverless";

export interface AuthUser {
  id: number;
  email: string;
  passwordHash: string;
}

export async function getUserByEmail(email: string): Promise<AuthUser | null> {
  const databaseUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!databaseUrl)
    throw new Error("DATABASE_URL environment variable is not set");

  const sql = neon(databaseUrl);
  const rows = await sql`
    SELECT id, email, password_hash AS "passwordHash"
    FROM users
    WHERE email = ${email}
    LIMIT 1
  `;

  return (rows[0] as AuthUser | undefined) ?? null;
}

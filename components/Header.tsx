import Link from "next/link";
import { auth } from "@/auth";

export default async function Header() {
  const session = await auth();

  return (
    <header className="bg-blue-600 text-white py-4 shadow-md">
      <div className="max-w-4xl mx-auto px-4 flex justify-between items-center">
        <div id="header-title" className="text-2xl font-bold">
          Obakeng Diphala
        </div>

        <nav>
          <ul className="flex items-center gap-6">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              <Link href="/projects">Projects</Link>
            </li>

            {session?.user && (
              <li>
                Welcome, {session.user.email}
              </li>
            )}  
          </ul>
        </nav>
      </div>
    </header>
  );
}

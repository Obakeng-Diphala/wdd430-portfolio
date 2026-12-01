import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn more about Obakeng Diphala, my background, and technical skills',
}

export default function About() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12">      
       <h2 className="text-3xl font-bold mb-4">About Me</h2>
       <p className="text-lg text-gray-700">
         This page shares more information about my background and my work.
       </p>
    </main>
  );
}       
          
        
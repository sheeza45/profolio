"use client";

import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-8">
      {/* Profile Section */}
      <div className="text-center mb-10">
        <Image
          src="/profile.jpg" // ✅ image ko public/profile.jpg me rakho
          alt="Profile Picture"
          width={150}
          height={150}
          className="rounded-full shadow-lg mx-auto"
        />
        <h1 className="text-3xl font-bold mt-4">Sheeza Fatima</h1>
        <p className="text-gray-600">Frontend Developer | Next.js Enthusiast</p>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        {/* Experience */}
        <div className="border rounded-xl shadow-md p-4 bg-white hover:shadow-lg transition">
          <h2 className="text-xl font-bold text-gray-800">Experience</h2>
          <p className="text-gray-600 mt-2">
            Worked with Next.js, React, and Tailwind CSS on multiple projects.
          </p>
        </div>

        {/* Education */}
        <div className="border rounded-xl shadow-md p-4 bg-white hover:shadow-lg transition">
          <h2 className="text-xl font-bold text-gray-800">Education</h2>
          <p className="text-gray-600 mt-2">
            BS in Computer Science - XYZ University.
          </p>
        </div>

        {/* Skills */}
        <div className="border rounded-xl shadow-md p-4 bg-white hover:shadow-lg transition">
          <h2 className="text-xl font-bold text-gray-800">Skills</h2>
          <p className="text-gray-600 mt-2">
            React, Next.js, Tailwind CSS, TypeScript, Node.js.
          </p>
        </div>

        {/* Projects */}
        <div className="border rounded-xl shadow-md p-4 bg-white hover:shadow-lg transition">
          <h2 className="text-xl font-bold text-gray-800">Projects</h2>
          <p className="text-gray-600 mt-2">
            Built professional websites and web apps with modern design.
          </p>
        </div>
      </div>
    </main>
  );
}

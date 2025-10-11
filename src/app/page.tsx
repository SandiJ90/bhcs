"use client";

import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen text-gray-900 bg-gray-50">
      {/* Hero Section */}
      <section
        className="relative text-center py-24 px-6 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/beestonhill.jpg')",
        }}
      >
        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg mb-4">
            Beeston Hill Community Space
          </h1>
          <p className="text-lg md:text-2xl text-white drop-shadow mb-6">
            A new idea for South Leeds — creating a welcoming, non-religious,
            alcohol-free community hub for everyone.
          </p>
          <button
            className="bg-green-700 hover:bg-green-800 text-white rounded-2xl px-6 py-3 text-lg"
            onClick={() =>
              window.open("https://forms.gle/B66vKECP17FtmguSA", "_blank")
            }
          >
            💚 Share Your Ideas
          </button>
        </div>

        {/* Attribution in bottom-right corner */}
        <p className="absolute bottom-4 right-4 text-xs text-white drop-shadow">
          By Mark Stevenson - John Charles Approach, Leeds, CC BY 2.0
        </p>
      </section>

      {/* About Section */}
      <section className="max-w-3xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-semibold text-green-800 mb-6 text-center">
          Building a Space for Everyone
        </h2>
        <p className="text-gray-800 text-lg md:text-xl leading-relaxed mb-6">
          South Leeds deserves an accessible, neutral, and inclusive community
          space — a place where everyone feels welcome.
        </p>
        <p className="text-gray-800 text-lg md:text-xl leading-relaxed mb-6">
          A group of local residents are exploring the idea of creating a{" "}
          <strong>non-religious, alcohol-free community hub</strong> in South
          Leeds. We are open to considering any suitable location for this
          space.
        </p>
        <p className="text-gray-800 text-lg md:text-xl leading-relaxed">
          Our goal is to create a safe, vibrant space for community groups,
          youth activities, wellbeing sessions, support services, and a food
          pantry — open evenings and weekends when people need it most.
        </p>
      </section>

      {/* Why It Matters */}
      <section className="bg-gray-100 py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-semibold text-green-800 mb-6 text-center">
            Why It Matters
          </h2>
          <ul className="space-y-4 text-lg md:text-xl text-gray-800 list-disc pl-6">
            <li>
              There’s currently no neutral, non-religious venue in the area.
            </li>
            <li>
              Local groups have already shown strong interest — from youth and
              wellbeing projects to family activities and skills workshops.
            </li>
            <li>
              Together, we can create a space that is welcoming and accessible
              to everyone.
            </li>
          </ul>
        </div>
      </section>

      {/* Get Involved */}
      <section className="py-16 px-6 max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-semibold text-green-800 mb-6">
          How You Can Help
        </h2>
        <p className="text-gray-800 text-lg md:text-xl mb-10 leading-relaxed">
          Share your ideas for what you’d like to see in the space. Tell local
          groups or services who might benefit. Spread the word and show local
          demand — or join our steering group to help shape the future.
        </p>

        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <button
            className="bg-green-700 hover:bg-green-800 text-white rounded-2xl px-8 py-4 text-lg md:text-xl"
            onClick={() =>
              window.open("https://forms.gle/fkQB9jWtYRmGM6t47", "_blank")
            }
          >
            📝 Fill in Expression of Interest
          </button>
          <button
            className="border border-green-700 text-green-800 rounded-2xl px-8 py-4 text-lg md:text-xl"
            onClick={() =>
              (window.location.href = "mailto:bhcommunityspace@gmail.com")
            }
          >
            📩 Contact Us
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 bg-green-800 text-white">
        <p>© {new Date().getFullYear()} BH Community Space · South Leeds</p>
        <p className="text-sm mt-2">
          Built by{" "}
          <a
            href="#"
            className="underline hover:text-green-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            J. Sandiman
          </a>
        </p>
      </footer>
    </div>
  );
}

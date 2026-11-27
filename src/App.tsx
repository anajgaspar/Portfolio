"use client";

import { useState, useEffect } from "react";
import Navbar from "./pages/Navbar";
import Hero from "./pages/Hero";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Education from "./pages/Education";
import Additional from "./pages/Additional";
import Contact from "./pages/Contact";

export default function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen bg-gradient-to-br from-white via-purple-50 to-white dark:from-gray-950 dark:via-purple-950 dark:to-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute top-20 right-1/4 w-96 h-96 bg-purple-200 dark:bg-purple-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute -bottom-20 left-1/3 w-96 h-96 bg-purple-200 dark:bg-purple-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <Navbar isDark={isDark} setIsDark={setIsDark} />
        <main>
          <Hero />
          <About />
          <Skills />
          <Additional />
          <Projects />
          <Education />
          <Contact />
        </main>
      </div>
    </div>
  );
}

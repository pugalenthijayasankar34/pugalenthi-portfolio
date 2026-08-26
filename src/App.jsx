import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import About from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";

const SECTION_IDS = ["about", "experience", "projects"];

export default function App() {
  const [activeSection, setActiveSection] = useState("about");

  // Highlights the sidebar nav link matching whichever section is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="layout">
      <Sidebar activeSection={activeSection} />
      <main className="content">
        <About />
        <Experience />
        <Projects />
        <footer className="footer">
          <p>Built with React by Pugalenthi J.</p>
        </footer>
      </main>
    </div>
  );
}

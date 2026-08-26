const PROJECTS = [
  {
    title: "E-Commerce Website",
    desc: "A responsive e-commerce site built with reusable React components, focused on a clean, user-friendly shopping experience.",
    tags: ["HTML", "CSS", "React.js"],
    link: "https://pugalenthijayasankar34.github.io/Ecommersce/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section__heading">
        <span className="section__number">03.</span> Projects
        <span className="section__line" />
      </h2>
      <ul className="project-list">
        {PROJECTS.map((p) => (
          <li key={p.title} className="project">
            <a
              className="project__link"
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="project__body">
                <h3 className="project__title">
                  {p.title} <span className="project__arrow">↗</span>
                </h3>
                <p className="project__desc">{p.desc}</p>
                <ul className="project__tags">
                  {p.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

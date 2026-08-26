const JOBS = [
  {
    range: "Aug — Dec",
    title: "Frontend Web Development Intern · Trusty Bytes Company",
    points: [
      "Developed responsive web pages using HTML, CSS, and React.js.",
      "Gained hands-on experience in frontend development and responsive UI design.",
    ],
    tags: ["HTML", "CSS", "React"],
  },
  {
    range: "Feb — Jul",
    title: "Software Developer Intern · Sourcesol Interactive Technologies Pvt. Ltd.",
    points: [
      "Built a responsive software application using React.js, JavaScript, HTML, CSS, and SQL, focused on user-friendly design.",
      "Implemented CRUD operations, API integration, and database connectivity, improving performance and UX.",
    ],
    tags: ["React", "JavaScript", "SQL"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <h2 className="section__heading">
        <span className="section__number">02.</span> Experience
        <span className="section__line" />
      </h2>
      <ol className="job-list">
        {JOBS.map((job) => (
          <li key={job.title} className="job">
            <div className="job__range">{job.range}</div>
            <div className="job__body">
              <h3 className="job__title">{job.title}</h3>
              <ul className="job__points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <ul className="job__tags">
                {job.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

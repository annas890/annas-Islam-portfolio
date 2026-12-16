function Projects() {
  const projects = [
    {
      number: "01",
      title: "Flight Booking System",
      category: "C++ | Object-Oriented Programming",
      description:
        "A C++ based flight booking system developed to demonstrate programming fundamentals and object-oriented programming concepts.",
      technologies: ["C++", "OOP"],
      github: "https://github.com/annas890/Flight_booking_system_CPP",
    },
    {
      number: "02",
      title: "University Management System",
      category: "C++ | Object-Oriented Programming",
      description:
        "A university management application developed in C++, demonstrating object-oriented programming and structured application design.",
      technologies: ["C++", "OOP"],
      github: "https://github.com/annas890/University_Management_System_CPP",
    },
  ];

  return (
    <section id="projects" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm sm:tracking-[0.3em]">
            My Work
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Featured Projects
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded bg-cyan-400"></div>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            A selection of projects demonstrating my programming knowledge and
            practical development experience.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 sm:gap-7">
          {projects.map((project) => (
            <div
              key={project.number}
              className="group rounded-xl border border-slate-800 bg-slate-900 p-5 transition duration-300 hover:-translate-y-2 hover:border-cyan-400 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-3xl font-bold text-cyan-400/40 sm:text-4xl">
                  {project.number}
                </span>

                <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-cyan-300">
                  {project.category}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-semibold leading-relaxed text-white transition group-hover:text-cyan-400 sm:mt-7 sm:text-2xl">
                {project.title}
              </h3>

              <p className="mt-4 min-h-0 text-sm leading-7 text-slate-400 sm:min-h-20 sm:text-base">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-slate-800 px-3 py-2 text-xs text-cyan-300 sm:text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 transition hover:text-cyan-300 sm:mt-7 sm:text-base"
              >
                View on GitHub
                <span>↗</span>
              </a>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center sm:mt-12">
          <a
            href="https://github.com/annas890"
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-lg border border-cyan-400 px-6 py-3 text-sm font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-slate-950 sm:px-7 sm:text-base"
          >
            Explore My GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;

function Education() {
  const education = [
    {
      number: "01",
      degree: "Bachelor of Science in Computer Science",
      institution: "Muhammad Ali Jinnah University",
      duration: "September 2024 – Present",
      location: "Karachi, Pakistan",
      description:
        "Currently pursuing a BS in Computer Science, developing knowledge in programming, computer systems, software development, and cybersecurity.",
    },
    {
      number: "02",
      degree: "Intermediate",
      institution: "Al-Hamd College of Professional Education",
      duration: "August 2022 – August 2024",
      location: "Karachi, Pakistan",
      description:
        "Completed college-level education and developed an academic foundation for higher studies.",
    },
    {
      number: "03",
      degree: "Matric",
      institution: "Karachi Cadet School",
      duration: "August 2020 – July 2022",
      location: "Karachi, Pakistan",
      description:
        "Completed school education in a disciplined academic environment with opportunities to develop leadership and teamwork skills.",
    },
  ];

  return (
    <section id="education" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm sm:tracking-[0.3em]">
            Academic Background
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Education
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded bg-cyan-400"></div>
        </div>

        <div className="space-y-4 sm:space-y-6">
          {education.map((item) => (
            <div
              key={item.number}
              className="rounded-xl border border-slate-800 bg-slate-950 p-5 transition duration-300 hover:border-cyan-400 sm:p-7"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
                <h3 className="text-lg font-semibold leading-relaxed text-white transition group-hover:text-cyan-400 sm:text-xl">
                  {item.degree}
                </h3>

                <span className="text-xs text-slate-500 sm:text-sm">
                  {item.duration}
                </span>
              </div>

              <p className="mt-1 text-sm font-medium leading-6 text-cyan-400 sm:text-base">
                {item.institution}
              </p>

              <p className="mt-2 text-xs text-slate-400 sm:text-sm">
                {item.location}
              </p>

              <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;

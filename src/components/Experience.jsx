function Experience() {
  const experiences = [
    {
      number: "01",
      role: "Cyber Security Department Head",
      organization: "ACM MAJU Student Chapter",
      duration: "Oct 2026 – Present",
      type: "Leadership",
      description:
        "Leading cybersecurity-related student chapter activities, coordinating departmental initiatives, and contributing to upcoming technical sessions and workshops.",
      skills: [
        "Leadership",
        "Team Coordination",
        "Cybersecurity",
        "Event Management",
      ],
    },
    {
      number: "02",
      role: "SOC Intern",
      organization: "Trillium Information Security Systems",
      duration: "June 2025 – August 2025",
      type: "Internship",
      description:
        "Completed an eight-week SOC internship with exposure to security monitoring, threat detection, incident analysis, IBM QRadar, and Wazuh.",
      skills: ["Network+", "Security+", "IBM QRadar", "Wazuh", "Splunk"],
    },
    {
      number: "03",
      role: "Cyber Security Internee",
      organization: "Code Alpha",
      duration: "May 2026 – August 2026",
      type: "Internship",
      description:
        "Worked on cybersecurity-related tasks, including phishing awareness, website security auditing, and password security.",
      skills: [
        "Phishing Awareness",
        "Website Security Audit",
        "Password Security",
      ],
    },
    {
      number: "04",
      role: "GRC Internee",
      organization: "Graxo Consulting (PVT) LTD",
      duration: "May 2026 – July 2026",
      type: "Training & Internship",
      description:
        "Completed a two-month GRC and Enterprise Security training program covering security frameworks, risk management, compliance, and security auditing. Achieved 49/50 in the final scenario-based evaluation.",
      skills: ["ISO 27001", "ISO 42001", "Risk Management", "BCM", "PDPL"],
    },
    {
      number: "05",
      role: "Head Boy",
      organization: "Al-Hamd College Of Professional Education",
      duration: "August 2023 – August 2024",
      type: "Leadership",
      description:
        "Represented students and contributed to student coordination, communication, and leadership activities.",
      skills: ["Student Representation", "Communication", "Leadership"],
    },
    {
      number: "06",
      role: "Chief Cadet",
      organization: "Karachi Cadet School",
      duration: "May 2021 – August 2022",
      type: "Leadership",
      description:
        "Served as Chief Cadet during classes 9 and 10, developing leadership, discipline, teamwork, and organizational skills. Awarded the Sword of Honor.",
      skills: ["Leadership", "Discipline", "Teamwork", "Sword of Honor"],
    },
  ];

  return (
    <section
      id="experience"
      className="bg-slate-900/50 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm sm:tracking-[0.3em]">
            My Professional Journey
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Experience & Leadership
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded bg-cyan-400"></div>
        </div>

        <h3 className="mb-6 text-xl font-semibold text-white sm:mb-8 sm:text-2xl">
          Professional Experience
        </h3>

        <div className="space-y-4 sm:space-y-6">
          {experiences.map((item) => (
            <div
              key={item.number}
              className="rounded-xl border border-slate-800 bg-slate-950 p-5 transition duration-300 hover:border-cyan-400 sm:p-7"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
                <span className="text-sm font-bold text-cyan-400">
                  {item.type}
                </span>

                {item.duration && (
                  <span className="text-xs text-slate-500 sm:text-sm">
                    {item.duration}
                  </span>
                )}
              </div>

              <h4 className="mt-4 text-lg font-semibold leading-relaxed text-white sm:text-xl">
                {item.role}
              </h4>

              <p className="mt-1 text-sm font-medium leading-6 text-cyan-400 sm:text-base">
                {item.organization}
              </p>

              <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
                {item.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-slate-800 px-3 py-2 text-xs text-cyan-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;

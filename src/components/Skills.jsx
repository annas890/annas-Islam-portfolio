function Skills() {
  const skillCategories = [
    {
      number: "01",
      title: "Security Tools",
      description: "Security monitoring and network analysis tools.",
      skills: ["IBM QRadar", "Wazuh", "Wireshark", "Splunk"],
    },
    {
      number: "02",
      title: "Networking",
      description: "Computer networking and network security fundamentals.",
      skills: ["Cisco Packet Tracer", "TCP/IP", "Network Security"],
    },
    {
      number: "03",
      title: "Operating Systems",
      description:
        "Working with operating systems and command-line environments.",
      skills: ["Windows", "Linux", "Command Line", "PowerShell"],
    },
    {
      number: "04",
      title: "Programming & Development",
      description: "Programming and web development fundamentals.",
      skills: ["HTML", "CSS", "JavaScript", "React", "Nodejs", "MySQL", "C++"],
    },
    {
      number: "05",
      title: "GRC & Security Frameworks",
      description:
        "Governance, risk management, compliance and security standards.",
      skills: [
        "ISO/IEC 27001",
        "ISO/IEC 42001",
        "Risk Management",
        "BCM",
        "Pakistan PDPL",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="bg-slate-900/50 px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm sm:tracking-[0.3em]">
            Technical Knowledge
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Technical Skills
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded bg-cyan-400"></div>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Technologies, tools and security concepts I have explored through
            academic learning, professional training and practical exposure.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 sm:gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.number}
              className="rounded-xl border border-slate-800 bg-slate-950 p-5 transition duration-300 hover:border-cyan-400 sm:p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold leading-relaxed text-white sm:text-xl">
                  {category.title}
                </h3>

                <span className="shrink-0 text-xl font-bold text-cyan-400/40 sm:text-2xl">
                  {category.number}
                </span>
              </div>

              <p className="mt-3 text-sm leading-6 text-slate-400">
                {category.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-cyan-300 transition hover:border-cyan-400 hover:bg-slate-800 sm:px-4 sm:text-sm"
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

export default Skills;

function WhatIDo() {
  const areas = [
    {
      number: "01",
      title: "Security Operations",
      description:
        "Learning security monitoring, threat detection, log analysis, and incident response using tools like IBM QRadar and Wazuh.",
      tags: ["IBM QRadar", "Wazuh", "SOC"],
    },
    {
      number: "02",
      title: "Governance, Risk & Compliance",
      description:
        "Exploring information security governance, risk management, security frameworks, and compliance requirements.",
      tags: ["ISO 27001", "Risk Management", "GRC"],
    },
    {
      number: "03",
      title: "Network Security",
      description:
        "Building knowledge of computer networks, network traffic analysis, and fundamental network security concepts.",
      tags: ["Networking", "Wireshark", "Cisco"],
    },
    {
      number: "04",
      title: "Ethical Hacking",
      description:
        "Developing practical knowledge of ethical hacking, vulnerability identification, and penetration testing fundamentals.",
      tags: ["Linux", "Security Testing", "Learning"],
    },
  ];

  return (
    <section id="focus" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm sm:tracking-[0.3em]">
            My Expertise
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            What I Do
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded bg-cyan-400"></div>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            My primary areas of interest and professional development within the
            field of cybersecurity.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {areas.map((area) => (
            <div
              key={area.number}
              className="rounded-xl border border-slate-800 bg-slate-950 p-5 transition duration-300 hover:border-cyan-400 sm:p-7"
            >
              <span className="text-2xl font-bold text-cyan-400/40 sm:text-3xl">
                {area.number}
              </span>

              <h3 className="mt-4 text-lg font-semibold leading-relaxed text-white transition group-hover:text-cyan-400 sm:mt-5 sm:text-xl">
                {area.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
                {area.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {area.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-slate-700 px-3 py-1 text-xs text-cyan-300"
                  >
                    {tag}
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

export default WhatIDo;

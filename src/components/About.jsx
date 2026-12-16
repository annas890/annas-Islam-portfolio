function About() {
  return (
    <section id="about" className="bg-slate-900/50 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm sm:tracking-[0.3em]">
            Get to know
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            About Me
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded bg-cyan-400"></div>
        </div>

        {/* Main Content */}
        <div className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-10 lg:gap-14">
          {/* Left Side - Introduction */}
          <div>
            <h3 className="mb-5 text-xl font-semibold leading-relaxed text-white sm:text-2xl">
              Computer Science Enthusiast & Cybersecurity Learner
            </h3>

            <p className="text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
              Motivated Computer Science student with a strong interest in
              Cybersecurity and Information Security. Possess a foundation in
              programming and computer networks, with a growing focus on ethical
              hacking, network security, penetration testing, and security
              operations. Eager to gain hands-on experience, strengthen
              technical skills, and contribute to solutions that protect systems
              and digital information. Actively exploring cybersecurity tools,
              industry practices, and emerging security challenges to build
              practical expertise. Committed to continuous learning and
              developing the analytical and problem-solving skills required to
              address real-world security threats.
            </p>
          </div>

          {/* Right Side - Code Profile Card */}
          <div className="w-full overflow-hidden rounded-xl border border-slate-700 bg-[#0b1220] shadow-xl shadow-black/20 transition duration-300 hover:border-cyan-500/50">
            {/* Editor Header */}
            <div className="flex items-center gap-2 border-b border-slate-700 bg-slate-800/70 px-4 py-3 sm:px-5">
              <span className="h-3 w-3 rounded-full bg-red-500"></span>
              <span className="h-3 w-3 rounded-full bg-yellow-400"></span>
              <span className="h-3 w-3 rounded-full bg-green-500"></span>

              <span className="ml-auto text-xs text-slate-500">annas.js</span>
            </div>

            {/* Code Content */}
            <div className="overflow-x-auto px-4 py-4 sm:px-6 sm:py-5">
              <pre className="font-mono text-xs leading-7 sm:text-[13px] sm:leading-7">
                <code>
                  <span className="text-purple-400">const </span>
                  <span className="text-cyan-300">annas </span>
                  <span className="text-white">= </span>
                  <span className="text-yellow-400">{"{"}</span>
                  {"\n"}

                  {"  "}
                  <span className="text-sky-300">name</span>
                  <span className="text-white">: </span>
                  <span className="text-emerald-300">"Annas Islam"</span>
                  <span className="text-white">,</span>
                  {"\n"}

                  {"  "}
                  <span className="text-sky-300">role</span>
                  <span className="text-white">: </span>
                  <span className="text-emerald-300">
                    "Cybersecurity Learner"
                  </span>
                  <span className="text-white">,</span>
                  {"\n"}

                  {"  "}
                  <span className="text-sky-300">education</span>
                  <span className="text-white">: </span>
                  <span className="text-emerald-300">
                    "BS Computer Science"
                  </span>
                  <span className="text-white">,</span>
                  {"\n"}

                  {"  "}
                  <span className="text-sky-300">university</span>
                  <span className="text-white">: </span>
                  <span className="text-emerald-300">
                    "Muhammad Ali Jinnah University"
                  </span>
                  <span className="text-white">,</span>
                  {"\n"}

                  {"  "}
                  <span className="text-sky-300">position</span>
                  <span className="text-white">: </span>
                  <span className="text-emerald-300">
                    "Cyber Security Department Head, ACM MAJU"
                  </span>
                  <span className="text-white">,</span>
                  {"\n"}

                  {"  "}
                  <span className="text-sky-300">focus</span>
                  <span className="text-white">: [</span>
                  <span className="text-emerald-300">
                    "Ethical Hacking", "Network Security", "SOC Operations",
                    "GRC"
                  </span>
                  <span className="text-white">],</span>
                  {"\n"}

                  {"  "}
                  <span className="text-sky-300">goal</span>
                  <span className="text-white">: </span>
                  <span className="text-emerald-300">
                    "Building Cyber Resilience"
                  </span>
                  {"\n"}

                  <span className="text-yellow-400">{"}"};</span>
                </code>
              </pre>
            </div>

            {/* Editor Footer */}
            <div className="flex items-center justify-between border-t border-slate-700 bg-slate-800/50 px-4 py-2 sm:px-5">
              <span className="text-xs text-slate-500">JavaScript</span>

              <span className="text-xs text-cyan-400">Profile.js</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

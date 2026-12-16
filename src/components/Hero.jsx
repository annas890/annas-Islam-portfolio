import profile from "../assets/profile.png";

function Hero() {
  return (
    <section
      id="home"
      className="flex min-h-[85vh] items-center justify-center px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto w-full max-w-3xl text-center">
        <div className="mb-7 flex justify-center sm:mb-8">
          <img
            src={profile}
            alt="Annas Islam"
            className="h-32 w-32 rounded-full border-4 border-cyan-400 object-cover shadow-lg shadow-cyan-500/20 sm:h-40 sm:w-40"
          />
        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm sm:tracking-[0.3em]">
          Welcome to my portfolio
        </p>

        <h1 className="text-4xl font-bold text-white sm:text-5xl md:text-6xl">
          Annas Islam
        </h1>

        <h2 className="mt-4 text-lg font-medium leading-relaxed text-slate-300 sm:mt-5 sm:text-xl md:text-2xl">
          Cyber Security & Technology Enthusiast
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
          I am a Computer Science student at Muhammad Ali Jinnah University,
          passionate about cybersecurity, information security, and exploring
          technologies that help build a safer digital world.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-cyan-500 px-7 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 sm:text-base"
          >
            View My Projects
          </a>

          <a
            href="#contact"
            className="rounded-lg border border-cyan-400 px-7 py-3 text-sm font-semibold text-cyan-400 transition hover:bg-cyan-400 hover:text-slate-950 sm:text-base"
          >
            Contact Me
          </a>
        </div>

        <div className="mt-8 flex justify-center gap-6">
          <a
            href="https://github.com/annas890"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-slate-400 transition hover:text-cyan-400 sm:text-base"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/annas-islam-026214260"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-slate-400 transition hover:text-cyan-400 sm:text-base"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;

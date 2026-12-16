function Contact() {
  return (
    <section id="contact" className="bg-slate-900 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm sm:tracking-[0.3em]">
            Get In Touch
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Let's Connect
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded bg-cyan-400"></div>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
            Interested in Cybersecurity, technology, collaboration, or
            professional opportunities? Feel free to connect with me.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3">
          <a
            href="mailto:annas.islam@gmail.com"
            className="rounded-2xl border border-slate-700 bg-slate-950 p-5 text-center transition duration-300 hover:-translate-y-2 hover:border-cyan-500 sm:p-7"
          >
            <h3 className="text-lg font-bold text-white">Email</h3>
            <p className="mt-3 break-all text-sm text-slate-400">
              annas.islam@gmail.com
            </p>
          </a>

          <a
            href="https://linkedin.com/in/annas-islam-026214260"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-slate-700 bg-slate-950 p-5 text-center transition duration-300 hover:-translate-y-2 hover:border-cyan-500 sm:p-7"
          >
            <h3 className="text-lg font-bold text-white">LinkedIn</h3>
            <p className="mt-3 text-sm text-slate-400">
              Connect professionally
            </p>
          </a>

          <a
            href="https://github.com/annas890"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl border border-slate-700 bg-slate-950 p-5 text-center transition duration-300 hover:-translate-y-2 hover:border-cyan-500 sm:col-span-2 sm:p-7 md:col-span-1"
          >
            <h3 className="text-lg font-bold text-white">GitHub</h3>
            <p className="mt-3 text-sm text-slate-400">Explore my projects</p>
          </a>
        </div>

        <div className="mt-9 text-center sm:mt-12">
          <p className="text-sm leading-7 text-slate-400 sm:text-base">
            Open to learning opportunities, collaboration, and professional
            networking.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Contact;

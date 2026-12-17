function CV() {
  return (
    <section id="cv" className="bg-slate-950 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 text-center sm:rounded-3xl sm:p-8 md:p-12">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm sm:tracking-[0.3em]">
            My Resume
          </p>

          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Curriculum Vitae
          </h2>

          <div className="mx-auto mt-4 h-1 w-16 rounded bg-cyan-400"></div>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Explore my academic background, technical skills, cybersecurity
            experience, projects, and professional achievements.
          </p>

          <div className="mx-auto mt-7 max-w-md rounded-xl border border-slate-700 bg-slate-950 p-5 sm:mt-8 sm:rounded-2xl sm:p-6">
            <div className="mb-4 flex justify-center">
              <div className="rounded-xl bg-cyan-500/10 p-4 sm:p-5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="44"
                  height="44"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="text-cyan-400 sm:h-12 sm:w-12"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path d="M14 2v6h6" />
                  <path d="M8 13h8M8 17h8" />
                </svg>
              </div>
            </div>

            <h3 className="'break-words' text-base font-bold text-white sm:text-lg">
              Annas_Islam (CV).pdf
            </h3>

            <p className="mt-2 text-xs text-slate-400 sm:text-sm">
              Curriculum Vitae · PDF Document
            </p>
          </div>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">
            <a
              href={`${import.meta.env.BASE_URL}documents/Annas_Islam%20(CV).pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-cyan-500 px-7 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 sm:text-base"
            >
              View CV
            </a>

            <a
              href={`${import.meta.env.BASE_URL}documents/Annas_Islam%20(CV).pdf`}
              download="Annas_Islam (CV).pdf"
              className="rounded-lg border border-cyan-500 px-7 py-3 text-sm font-semibold text-cyan-400 transition hover:bg-cyan-500 hover:text-slate-950 sm:text-base"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CV;

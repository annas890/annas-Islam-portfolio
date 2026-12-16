function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-4 py-10 sm:px-6 sm:py-12">
      <div className="relative mx-auto max-w-7xl text-center">
        {/* AI Logo - Non Clickable */}
        <div className="absolute left-0 top-0">
          <span className="text-xl font-bold text-cyan-400 sm:text-2xl">
            AI<span className="text-white">.</span>
          </span>
        </div>

        <p className="mt-3 text-sm text-slate-400 sm:text-base">
          Computer Science Student · Cybersecurity
        </p>

        <p className="mt-3 text-sm font-medium text-cyan-400">
          Always Learning. Always Improving.
        </p>

        <div className="mt-8 border-t border-slate-800 pt-6">
          <p className="text-xs text-slate-500 sm:text-sm">
            © {new Date().getFullYear()} Annas Islam. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

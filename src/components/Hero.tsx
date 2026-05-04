export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center bg-slate-950 px-6 pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-950 to-slate-950" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-300">
          For operations teams
        </div>

        <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          Automate the work{" "}
          <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            that runs your business
          </span>
        </h1>

        <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-400 sm:text-xl">
          AIPiero connects your tools and runs the workflows your team repeats
          every week — fewer errors, less busywork, more time for the work that
          needs a human.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#contact"
            className="w-full rounded-lg bg-indigo-600 px-8 py-3.5 text-base font-medium text-white transition-colors hover:bg-indigo-500 sm:w-auto"
          >
            Get Started
          </a>
          <a
            href="#features"
            className="w-full rounded-lg border border-slate-700 px-8 py-3.5 text-base font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white sm:w-auto"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}

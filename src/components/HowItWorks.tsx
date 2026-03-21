const steps = [
  {
    number: "01",
    title: "Connect",
    description:
      "Link your existing tools and data sources. AIPiero integrates with the platforms you already use.",
  },
  {
    number: "02",
    title: "Configure",
    description:
      "Set up your automation rules with our intuitive AI assistant. No coding required.",
  },
  {
    number: "03",
    title: "Automate",
    description:
      "Sit back while AIPiero handles the rest. Monitor results and optimize as you grow.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-slate-950 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-400">
            Get up and running in three simple steps.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.number} className="relative text-center">
              {/* Connector line (hidden on mobile and last item) */}
              {i < steps.length - 1 && (
                <div className="absolute right-0 top-10 hidden h-0.5 w-full translate-x-1/2 bg-gradient-to-r from-indigo-600 to-indigo-600/0 md:block" />
              )}

              <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-indigo-500/30 bg-indigo-500/10">
                <span className="text-2xl font-bold text-indigo-400">
                  {step.number}
                </span>
              </div>

              <h3 className="mb-3 text-xl font-semibold text-white">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

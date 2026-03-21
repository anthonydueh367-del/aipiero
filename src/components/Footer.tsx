export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div>
          <a href="#" className="text-lg font-bold text-white">
            AI<span className="text-indigo-400">Piero</span>
          </a>
          <p className="mt-1 text-sm text-slate-500">
            AI-powered business automation.
          </p>
        </div>

        <div className="flex gap-6">
          <a
            href="#"
            className="text-sm text-slate-500 transition-colors hover:text-slate-300"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="text-sm text-slate-500 transition-colors hover:text-slate-300"
          >
            Terms of Service
          </a>
        </div>

        <p className="text-sm text-slate-600">
          &copy; {new Date().getFullYear()} AIPiero. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

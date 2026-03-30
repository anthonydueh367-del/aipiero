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

        <div className="flex items-center gap-6">
          {process.env.NEXT_PUBLIC_TELEGRAM_USERNAME && (
            <a
              href={`https://t.me/${process.env.NEXT_PUBLIC_TELEGRAM_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="text-slate-500 transition-colors hover:text-[#229ED9]"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.19 13.913l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.958.646z" />
              </svg>
            </a>
          )}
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

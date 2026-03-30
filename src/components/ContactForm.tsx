"use client";

import { useState, FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

async function sendToTelegram(data: {
  name: string;
  email: string;
  company: string;
  message: string;
}) {
  const token = process.env.NEXT_PUBLIC_TELEGRAM_BOT_TOKEN;
  const chatId = process.env.NEXT_PUBLIC_TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const text = [
    "📬 *New Contact Form Submission*",
    "",
    `*Name:* ${data.name}`,
    `*Email:* ${data.email}`,
    data.company ? `*Company:* ${data.company}` : null,
    "",
    `*Message:*\n${data.message}`,
  ]
    .filter((line) => line !== null)
    .join("\n");

  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "Markdown" }),
  });
}

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");

  const telegramUsername = process.env.NEXT_PUBLIC_TELEGRAM_USERNAME;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");

    const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
    if (!formspreeId && !process.env.NEXT_PUBLIC_TELEGRAM_BOT_TOKEN) {
      setStatus("error");
      return;
    }

    try {
      const results = await Promise.allSettled([
        formspreeId
          ? fetch(`https://formspree.io/f/${formspreeId}`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify(formData),
            })
          : Promise.resolve(null),
        sendToTelegram(formData),
      ]);

      const formspreeResult = results[0];
      const formspreeOk =
        !formspreeId ||
        (formspreeResult.status === "fulfilled" &&
          formspreeResult.value instanceof Response &&
          formspreeResult.value.ok);

      if (formspreeOk) {
        setStatus("success");
        setFormData({ name: "", email: "", company: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  if (status === "success") {
    return (
      <section id="contact" className="bg-slate-900 px-6 py-24">
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20">
            <svg
              className="h-8 w-8 text-green-400"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 12.75l6 6 9-13.5"
              />
            </svg>
          </div>
          <h2 className="mb-4 text-3xl font-bold text-white">Thank You!</h2>
          <p className="text-lg text-slate-400">
            We&apos;ve received your message and will be in touch shortly.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="bg-slate-900 px-6 py-24">
      <div className="mx-auto max-w-xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
            Get In Touch
          </h2>
          <p className="text-lg text-slate-400">
            Ready to automate your business? Tell us about your needs and
            we&apos;ll get back to you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-300">
              Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              minLength={2}
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-500 outline-none transition-colors focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-300">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-500 outline-none transition-colors focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              placeholder="you@company.com"
            />
          </div>

          <div>
            <label htmlFor="company" className="mb-2 block text-sm font-medium text-slate-300">
              Company
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-500 outline-none transition-colors focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              placeholder="Your company (optional)"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-300">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              required
              minLength={10}
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white placeholder-slate-500 outline-none transition-colors focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              placeholder="Tell us about your automation needs..."
            />
          </div>

          {status === "error" && (
            <p className="text-sm text-red-400">
              Something went wrong. Please try again.
            </p>
          )}

          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full rounded-lg bg-indigo-600 px-8 py-3.5 text-base font-medium text-white transition-colors hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "submitting" ? "Sending..." : "Send Message"}
          </button>
        </form>

        {telegramUsername && (
          <div className="mt-8 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-700" />
            <span className="text-sm text-slate-500">or</span>
            <div className="h-px flex-1 bg-slate-700" />
          </div>
        )}

        {telegramUsername && (
          <a
            href={`https://t.me/${telegramUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex w-full items-center justify-center gap-3 rounded-lg border border-slate-700 bg-slate-800 px-8 py-3.5 text-base font-medium text-slate-300 transition-colors hover:border-[#229ED9] hover:text-white"
          >
            <svg
              className="h-5 w-5 text-[#229ED9]"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.19 13.913l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.958.646z" />
            </svg>
            Chat with us on Telegram
          </a>
        )}
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email");
      return;
    }
    // In production, integrate with Resend, Mailchimp, etc.
    setSubmitted(true);
    setTimeout(() => {
      setEmail("");
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section className="py-12 sm:py-20 border-t border-slate-800/50">
      <div className="max-w-2xl mx-auto">
        <div className="glass card-hover p-8 rounded-xl">
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-white">Stay Updated</h2>
            <p className="text-slate-300">
              Get insights on data engineering, system design, and career growth delivered to your inbox.
            </p>
          </div>

          {submitted ? (
            <div className="mt-6 text-center">
              <div className="inline-block px-6 py-3 bg-green-500/20 border border-green-500/50 rounded-lg">
                <p className="text-green-300 font-semibold">✓ Thanks! Check your email.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                className="flex-1 px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          )}

          {error && <p className="text-red-400 text-sm mt-3 text-center">{error}</p>}
        </div>
      </div>
    </section>
  );
}

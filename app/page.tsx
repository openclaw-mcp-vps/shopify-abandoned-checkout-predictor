export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          Shopify App
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Predict which checkouts will abandon{" "}
          <span className="text-[#58a6ff]">before they do</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Real-time ML analyzes mouse movements, form fills, and time-on-page to score abandonment risk — then fires popups, discounts, or exit-intent offers automatically.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Free Trial — $19/mo
        </a>
        <p className="mt-3 text-xs text-[#8b949e]">No credit card required for 14-day trial. Cancel anytime.</p>

        {/* Stats row */}
        <div className="mt-14 grid grid-cols-3 gap-6 border border-[#30363d] rounded-xl p-6">
          {[
            ["23%", "avg. recovery rate"],
            ["<200ms", "prediction latency"],
            ["5 min", "Shopify setup"],
          ].map(([val, label]) => (
            <div key={label}>
              <div className="text-2xl font-bold text-[#58a6ff]">{val}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="border border-[#58a6ff]/40 rounded-2xl p-8 bg-[#161b22]">
          <div className="flex items-end gap-1 mb-1">
            <span className="text-4xl font-bold text-white">$19</span>
            <span className="text-[#8b949e] mb-1">/month</span>
          </div>
          <p className="text-sm text-[#8b949e] mb-6">Per store. Unlimited predictions.</p>
          <ul className="space-y-3 mb-8">
            {[
              "Real-time abandonment scoring",
              "Automated popup & discount triggers",
              "Exit-intent detection",
              "Shopify webhook integration",
              "Analytics dashboard",
              "Email support",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          {[
            [
              "How does the ML model work?",
              "A lightweight JavaScript snippet tracks behavioral signals (cursor velocity, field focus/blur, scroll depth, idle time) and streams them to our prediction API. The model returns a 0–100 risk score in under 200ms, triggering configured interventions when the threshold is crossed.",
            ],
            [
              "Will it slow down my checkout page?",
              "No. The tracking script is under 4 KB, loads asynchronously, and never blocks the critical rendering path. Shopify checkout performance is unaffected.",
            ],
            [
              "What interventions can I configure?",
              "You can enable exit-intent overlays, timed discount popups, free-shipping banners, or custom HTML blocks — all configurable per risk threshold from the dashboard without touching code.",
            ],
          ].map(([q, a]) => (
            <div key={q as string} className="border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] pb-10">
        © {new Date().getFullYear()} Checkout Predictor. All rights reserved.
      </footer>
    </main>
  );
}

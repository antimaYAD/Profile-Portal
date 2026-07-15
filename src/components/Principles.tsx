"use client";

const principles = [
  {
    title: "Clean code",
    desc: "Maintainable, documented systems that others can pick up.",
  },
  {
    title: "Scalability",
    desc: "Architecture designed for growth from day one.",
  },
  {
    title: "Performance",
    desc: "Optimized APIs and database queries.",
  },
  {
    title: "Reliability",
    desc: "Production-first engineering mindset.",
  },
];

export default function Principles() {
  return (
    <section className="border-b border-border-muted">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-sm font-semibold text-fg mb-4">How I work</h2>

        <div className="grid sm:grid-cols-2 gap-3">
          {principles.map((p) => (
            <div key={p.title} className="gh-card p-4">
              <h3 className="text-sm font-semibold text-fg mb-1">{p.title}</h3>
              <p className="text-xs text-fg-muted leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

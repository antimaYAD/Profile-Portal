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
    <section className="relative py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-3">
            How I work
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-x-12 gap-y-8">
          {principles.map((p) => (
            <div key={p.title}>
              <h3 className="text-base font-semibold text-zinc-200 mb-1.5">{p.title}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

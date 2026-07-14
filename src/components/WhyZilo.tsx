"use client";

const skills = [
  "Backend engineering",
  "REST APIs",
  "Microservices",
  "PostgreSQL / MongoDB",
  "AWS",
  "Docker",
  "CI/CD",
  "Debugging production issues",
  "Team collaboration",
];

export default function WhyZilo() {
  return (
    <section className="relative py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-3">
            Why ZILO
          </h2>
          <p className="text-zinc-400 max-w-xl">
            Skills that align with ZILO's high-velocity commerce and engineering culture.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {skills.map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 rounded-lg bg-charcoal-800/40 border border-zinc-800/60 text-sm text-zinc-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

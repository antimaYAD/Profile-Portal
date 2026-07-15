"use client";

const groups = [
  {
    title: "Ship production systems",
    desc: "Design, build, and deploy backend services that handle real traffic at scale.",
    skills: ["REST APIs", "Microservices", "Async Processing"],
  },
  {
    title: "Own the infrastructure",
    desc: "Containerize, deploy, and monitor services on cloud infrastructure.",
    skills: ["AWS", "Docker", "CI/CD"],
  },
  {
    title: "Solve hard problems",
    desc: "Debug production issues, optimize queries, and reduce latency under pressure.",
    skills: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    title: "Work with the team",
    desc: "Communicate clearly, review code, and collaborate across frontend and product.",
    skills: ["Git", "Code Review", "Team Collaboration"],
  },
];

export default function WhyZilo() {
  return (
    <section className="border-b border-border-muted">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-sm font-semibold text-fg mb-1">What I bring</h2>
        <p className="text-xs text-fg-muted mb-4">
          I don't just write code — I ship systems that stay up under real load.
        </p>

        <div className="grid sm:grid-cols-2 gap-3">
          {groups.map((group) => (
            <div key={group.title} className="gh-card p-4">
              <h3 className="text-sm font-semibold text-fg mb-1.5">{group.title}</h3>
              <p className="text-xs text-fg-muted leading-relaxed mb-3">{group.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span key={skill} className="topic-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

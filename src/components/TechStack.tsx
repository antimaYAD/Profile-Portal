"use client";

import { Code, Database, Cloud, Container, Network } from "lucide-react";

const categories = [
  {
    title: "Backend",
    icon: Code,
    items: ["Python", "Django", "FastAPI", "REST APIs", "WebSockets"],
  },
  {
    title: "Database",
    icon: Database,
    items: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    title: "Cloud",
    icon: Cloud,
    items: ["AWS EC2", "AWS S3", "IAM"],
  },
  {
    title: "Infrastructure",
    icon: Container,
    items: ["Docker", "CI/CD", "Linux", "Git"],
  },
  {
    title: "Architecture",
    icon: Network,
    items: ["Microservices", "System Design", "JWT Auth", "RBAC", "Async Processing"],
  },
];

export default function TechStack() {
  return (
    <section id="tech-stack" className="relative py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-3">
            Tech stack
          </h2>
          <p className="text-zinc-400 max-w-xl">
            Tools I use to build, deploy, and maintain backend systems.
          </p>
        </div>

        <div className="space-y-8">
          {categories.map((cat) => (
            <div key={cat.title} className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
              <div className="flex items-center gap-2 md:w-48 flex-shrink-0">
                <cat.icon className="w-4 h-4 text-zinc-500" />
                <h3 className="text-sm font-medium text-zinc-300">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-lg bg-charcoal-800/40 border border-zinc-800/60 text-sm text-zinc-400 hover:border-zinc-700 hover:text-zinc-200 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

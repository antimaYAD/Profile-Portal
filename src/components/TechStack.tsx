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
    <section id="tech-stack" className="border-b border-border-muted">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-sm font-semibold text-fg mb-4">Tech stack</h2>

        <div className="space-y-4">
          {categories.map((cat) => (
            <div key={cat.title} className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6">
              <div className="flex items-center gap-2 sm:w-40 flex-shrink-0">
                <cat.icon className="w-4 h-4 text-fg-subtle" />
                <h3 className="text-sm font-medium text-fg">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cat.items.map((item) => (
                  <span key={item} className="topic-tag">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

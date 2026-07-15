"use client";

import { BookOpen, Star } from "lucide-react";

const projects = [
  {
    title: "StackLogix Analytics Platform",
    repo: "stacklogix-analytics",
    stack: ["FastAPI", "PostgreSQL", "Redis", "AWS"],
    highlights: [
      "Supported 100K+ SKUs",
      "Built real-time APIs",
      "Added Redis caching",
      "Reduced latency by ~40%",
    ],
  },
  {
    title: "Samuel Backend System",
    repo: "samuel-backend",
    stack: ["Django", "Celery", "AWS S3", "PostgreSQL"],
    highlights: [
      "Multi-tenant SaaS backend",
      "RBAC implementation",
      "Secure file management",
      "Async processing",
    ],
  },
  {
    title: "AI Health Assistant",
    repo: "ai-health-assistant",
    stack: ["FastAPI", "MongoDB", "NLP"],
    highlights: [
      "AI-powered backend APIs",
      "Health data processing",
      "10K+ records/user/month",
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="border-b border-border-muted">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-sm font-semibold text-fg mb-4">Repositories</h2>

        <div className="space-y-3">
          {projects.map((project) => (
            <div key={project.repo} className="gh-card p-4">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-fg-subtle" />
                  <a className="text-sm font-semibold text-accent-fg hover:underline cursor-pointer">
                    antimaYAD/{project.repo}
                  </a>
                </div>
                <span className="inline-flex items-center gap-1 text-xs text-fg-muted">
                  <Star className="w-3 h-3" />
                  Public
                </span>
              </div>

              <p className="text-sm text-fg mb-3">{project.title}</p>

              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 mb-3">
                {project.highlights.map((hl, j) => (
                  <li key={j} className="flex items-start gap-1.5 text-xs text-fg-muted">
                    <span className="text-fg-subtle mt-0.5">•</span>
                    {hl}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span key={tech} className="topic-tag">{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

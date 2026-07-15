"use client";

import { Shield, Lock, Zap, Database, Cloud, BookOpen } from "lucide-react";

const layers = [
  {
    name: "API Layer",
    icon: Zap,
    desc: "FastAPI & Django request routing",
    tags: ["OpenAPI", "Versioning"],
  },
  {
    name: "Authentication Middleware",
    icon: Lock,
    desc: "JWT verification & RBAC enforcement",
    tags: ["JWT", "RBAC"],
  },
  {
    name: "Business Services",
    icon: Shield,
    desc: "Domain logic & async processing",
    tags: ["Celery", "Async Workers"],
  },
  {
    name: "Database Layer",
    icon: Database,
    desc: "PostgreSQL, MongoDB & Redis cache",
    tags: ["SQL", "NoSQL", "Cache"],
  },
  {
    name: "Cloud Infrastructure",
    icon: Cloud,
    desc: "AWS EC2, S3 & IAM managed resources",
    tags: ["EC2", "S3", "IAM"],
  },
];

export default function Architecture() {
  return (
    <section id="architecture" className="border-b border-border-muted">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center gap-2 mb-4">
          <BookOpen className="w-4 h-4 text-fg-subtle" />
          <h2 className="text-sm font-semibold text-fg">README.md</h2>
        </div>
        <div className="gh-card p-6">
          <h3 className="text-base font-semibold text-fg mb-1">Architecture</h3>
          <p className="text-sm text-fg-muted mb-6">
            System design showing the request lifecycle from API to cloud infrastructure.
          </p>

          <div className="space-y-0">
            {layers.map((layer, i) => (
              <div key={i}>
                <div className="flex items-center gap-3 py-3 border-t border-border-muted">
                  <layer.icon className="w-4 h-4 text-fg-subtle flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-fg">{layer.name}</h4>
                    <p className="text-xs text-fg-muted mt-0.5">{layer.desc}</p>
                  </div>
                  <div className="hidden sm:flex flex-wrap gap-1.5 justify-end">
                    {layer.tags.map((tag) => (
                      <span key={tag} className="topic-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            <div className="border-t border-border-muted" />
          </div>
        </div>
      </div>
    </section>
  );
}

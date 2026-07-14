"use client";

import { Shield, Lock, Zap, Database, Cloud } from "lucide-react";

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
    <section id="architecture" className="relative py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-3">
            Architecture
          </h2>
          <p className="text-zinc-400 max-w-xl">
            System design showing the request lifecycle from API to cloud infrastructure.
          </p>
        </div>

        <div className="space-y-0">
          {layers.map((layer, i) => (
            <div key={i}>
              <div className="flex items-center gap-4 py-4 border-t border-zinc-800/50">
                <layer.icon className="w-5 h-5 text-zinc-500 flex-shrink-0" />
                <div className="flex-grow">
                  <h3 className="text-sm font-medium text-zinc-200">{layer.name}</h3>
                  <p className="text-sm text-zinc-500 mt-0.5">{layer.desc}</p>
                </div>
                <div className="hidden sm:flex flex-wrap gap-2 justify-end">
                  {layer.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 rounded-md bg-charcoal-800/40 text-zinc-500 border border-zinc-800/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <div className="border-t border-zinc-800/50" />
        </div>
      </div>
    </section>
  );
}

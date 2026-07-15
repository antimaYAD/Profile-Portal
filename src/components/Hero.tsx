"use client";

import { Star, GitFork, Users, BookOpen } from "lucide-react";

const flowSteps = [
  "Client Request",
  "API Gateway",
  "FastAPI / Django",
  "PostgreSQL + MongoDB",
  "Redis Cache",
  "AWS Infrastructure",
];

export default function Hero() {
  return (
    <section className="relative border-b border-border-muted">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Profile header */}
        <div className="flex flex-col sm:flex-row items-start gap-6 mb-8">
          <div className="w-20 h-20 rounded-full bg-canvas-subtle border border-border flex items-center justify-center flex-shrink-0">
            <span className="text-2xl font-semibold text-fg-muted">AY</span>
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-semibold text-fg">Antima Yadav</h1>
            <p className="text-fg-muted text-base mt-0.5">antimaYAD</p>
            <p className="text-fg-muted text-sm mt-3 max-w-lg leading-relaxed">
              Backend engineer building scalable systems. Python developer specializing in Django, FastAPI, microservices, PostgreSQL, and AWS.
            </p>
            <div className="flex flex-wrap items-center gap-3 mt-4">
              <span className="inline-flex items-center gap-1 text-xs text-fg-muted">
                <Users className="w-3.5 h-3.5" />
                2+ years experience
              </span>
              <span className="text-fg-subtle">·</span>
              <span className="inline-flex items-center gap-1 text-xs text-fg-muted">
                <span className="w-2 h-2 rounded-full bg-success-fg" />
                Available for work
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <a
              href="#projects"
              className="btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium"
            >
              <BookOpen className="w-3.5 h-3.5" />
              View work
            </a>
            <a
              href="#contact"
              className="btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium"
            >
              Contact
            </a>
          </div>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap gap-6 pb-6 border-b border-border-muted">
          {[
            { icon: Star, value: "100K+", label: "SKU APIs served" },
            { icon: GitFork, value: "40%", label: "latency reduction" },
            { icon: BookOpen, value: "3", label: "production projects" },
            { icon: Users, value: "AWS", label: "cloud deployment" },
          ].map((stat, i) => (
            <div key={i} className="flex items-center gap-2">
              <stat.icon className="w-4 h-4 text-fg-subtle" />
              <span className="text-sm font-semibold text-fg">{stat.value}</span>
              <span className="text-sm text-fg-muted">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Pinned: Request lifecycle */}
        <div className="mt-6">
          <h2 className="text-sm font-semibold text-fg mb-3">Pinned</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="gh-card p-4">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-4 h-4 text-fg-subtle" />
                <span className="text-sm font-semibold text-accent-fg hover:underline cursor-pointer">
                  antimaYAD/request-lifecycle
              </span>
              </div>
              <p className="text-xs text-fg-muted mb-3">
                Backend request flow from client to cloud infrastructure.
              </p>
              <div className="space-y-0">
                {flowSteps.slice(0, 3).map((step, i) => (
                  <div key={i} className="flex items-center gap-2 py-1">
                    <span className="text-xs text-fg-subtle font-mono w-4">{i + 1}</span>
                    <span className="text-xs text-fg-muted">{step}</span>
                  </div>
                ))}
                <div className="text-xs text-fg-subtle py-1 pl-6">...</div>
              </div>
              <div className="flex gap-1.5 mt-3">
                <span className="topic-tag">FastAPI</span>
                <span className="topic-tag">Django</span>
                <span className="topic-tag">AWS</span>
              </div>
            </div>

            <div className="gh-card p-4">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-4 h-4 text-fg-subtle" />
                <span className="text-sm font-semibold text-accent-fg hover:underline cursor-pointer">
                  antimaYAD/infrastructure
              </span>
              </div>
              <p className="text-xs text-fg-muted mb-3">
                Dockerized backend services deployed on AWS with CI/CD pipelines.
              </p>
              <div className="space-y-0">
                {flowSteps.slice(3).map((step, i) => (
                  <div key={i} className="flex items-center gap-2 py-1">
                    <span className="text-xs text-fg-subtle font-mono w-4">{i + 4}</span>
                    <span className="text-xs text-fg-muted">{step}</span>
                  </div>
                ))}
              </div>
              <div className="flex gap-1.5 mt-3">
                <span className="topic-tag">PostgreSQL</span>
                <span className="topic-tag">Redis</span>
                <span className="topic-tag">Docker</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

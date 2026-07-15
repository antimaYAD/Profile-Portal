"use client";

import { Briefcase } from "lucide-react";

const responsibilities = [
  "Built scalable backend services using Python, Django and FastAPI",
  "Developed secure REST APIs",
  "Implemented JWT authentication",
  "Optimized PostgreSQL and MongoDB queries",
  "Added Celery and Redis background processing",
  "Deployed Docker applications on AWS",
];

export default function Experience() {
  return (
    <section id="experience" className="border-b border-border-muted">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-sm font-semibold text-fg mb-4">Experience</h2>

        <div className="gh-card p-5">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-8 h-8 rounded bg-canvas border border-border-muted flex items-center justify-center flex-shrink-0">
              <Briefcase className="w-4 h-4 text-fg-subtle" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-fg">Python Backend Developer</h3>
              <p className="text-xs text-fg-muted mt-0.5">Ai-Tech-Tures Labs LLP</p>
            </div>
          </div>

          <div className="ml-11 space-y-2">
            {responsibilities.map((resp, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="w-1 h-1 rounded-full bg-fg-subtle mt-2 flex-shrink-0" />
                <span className="text-sm text-fg-muted leading-relaxed">{resp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

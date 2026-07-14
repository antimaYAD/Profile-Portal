"use client";

import { CheckCircle } from "lucide-react";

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
    <section id="experience" className="relative py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-3">
            Experience
          </h2>
        </div>

        <div className="border-l border-zinc-800 pl-6">
          <div className="relative">
            <div className="absolute -left-[27px] top-1.5 w-3 h-3 rounded-full bg-zinc-600 border-2 border-charcoal-950" />
            <h3 className="text-lg font-semibold text-zinc-100">Python Backend Developer</h3>
            <p className="text-sm text-zinc-500 mt-1 mb-4">Ai-Tech-Tures Labs LLP</p>

            <div className="space-y-2.5">
              {responsibilities.map((resp, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-zinc-600 flex-shrink-0 mt-0.5" />
                  <span className="text-zinc-400 text-sm leading-relaxed">{resp}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "StackLogix Analytics Platform",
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
    <section id="projects" className="relative py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-3">
            Projects
          </h2>
          <p className="text-zinc-400 max-w-xl">
            Backend systems I've designed, built, and deployed.
          </p>
        </div>

        <div className="space-y-6">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-xl border border-zinc-800/60 bg-charcoal-900/30 p-6"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <h3 className="text-lg font-semibold text-zinc-100">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-1 rounded-md bg-charcoal-800/50 text-zinc-400 border border-zinc-800/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                {project.highlights.map((hl, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-zinc-400">
                    <span className="text-zinc-600 mt-1">•</span>
                    {hl}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

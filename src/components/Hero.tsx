"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";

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
    <section className="relative min-h-screen flex items-center overflow-hidden grid-bg">
      <div className="absolute inset-0 radial-glow opacity-60" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Text content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm text-zinc-500 mb-6">Available for backend engineering roles</p>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-zinc-100">
            Backend engineer building
            <br />
            <span className="gradient-text">scalable systems</span>
          </h1>

          <p className="text-lg text-zinc-400 mb-8 max-w-xl leading-relaxed">
            Python developer specializing in Django, FastAPI, microservices,
            PostgreSQL, and AWS infrastructure.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <a
              href="#projects"
              className="glow-button inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-white"
            >
              View work
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-zinc-300 border border-zinc-700 hover:border-zinc-500 transition-colors"
            >
              <FileText className="w-4 h-4" />
              Resume
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "2+", label: "years experience" },
              { value: "100K+", label: "SKU APIs served" },
              { value: "40%", label: "latency reduction" },
              { value: "AWS", label: "cloud deployment" },
            ].map((metric, i) => (
              <div key={i}>
                <div className="text-2xl font-bold text-zinc-100">{metric.value}</div>
                <div className="text-xs text-zinc-500 mt-1">{metric.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden lg:block"
        >
          <div className="rounded-xl border border-zinc-800/60 bg-charcoal-900/40 p-6">
            <div className="text-xs text-zinc-600 mb-5 uppercase tracking-wider">
              Request lifecycle
            </div>
            <div className="space-y-0">
              {flowSteps.map((step, i) => (
                <div key={i}>
                  <div className="flex items-center gap-3 py-2.5">
                    <span className="text-xs text-zinc-600 font-mono w-5">{i + 1}</span>
                    <span className="text-sm text-zinc-300">{step}</span>
                  </div>
                  {i < flowSteps.length - 1 && (
                    <div className="ml-2.5 w-px h-4 bg-zinc-800" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

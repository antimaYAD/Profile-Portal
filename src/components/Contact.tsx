"use client";

import { Mail, Github, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="border-b border-border-muted">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <h2 className="text-sm font-semibold text-fg mb-1">Get in touch</h2>
        <p className="text-xs text-fg-muted mb-4 max-w-md">
          Open to backend engineering opportunities in high-velocity teams. Feel free to reach out.
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="mailto:backend.engineer@email.com"
            className="btn-primary inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium"
          >
            <Mail className="w-3.5 h-3.5" />
            Email me
          </a>
          <a
            href="https://github.com/antimaYAD"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium"
          >
            <Github className="w-3.5 h-3.5" />
            antimaYAD
          </a>
          <a
            href="https://github.com/Antima03"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium"
          >
            <Github className="w-3.5 h-3.5" />
            Antima03
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium"
          >
            <Linkedin className="w-3.5 h-3.5" />
            LinkedIn
          </a>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 border-t border-border-muted">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-fg-subtle">
            <Github className="w-4 h-4" />
            <span>© {new Date().getFullYear()} Antima Yadav</span>
          </div>
          <a
            href="#"
            className="text-xs text-fg-subtle hover:text-accent-fg transition-colors"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </section>
  );
}

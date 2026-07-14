"use client";

import { Mail, Github, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="relative py-24">
      <div className="max-w-3xl mx-auto px-6">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-3">
            Get in touch
          </h2>
          <p className="text-zinc-400 max-w-lg">
            Open to backend engineering opportunities in high-velocity teams.
            Feel free to reach out.
          </p>
        </div>

        <a
          href="mailto:backend.engineer@email.com"
          className="glow-button inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-white mb-8"
        >
          Email me
          <Mail className="w-4 h-4" />
        </a>

        <div className="flex gap-3">
          {[
            { icon: Github, href: "https://github.com", label: "GitHub" },
            { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg border border-zinc-800 flex items-center justify-center text-zinc-400 hover:text-zinc-200 hover:border-zinc-700 transition-colors"
              aria-label={social.label}
            >
              <social.icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 mt-20 pt-8 border-t border-zinc-800/50">
        <p className="text-sm text-zinc-600">
          © {new Date().getFullYear()} Antima Yadav
        </p>
      </div>
    </section>
  );
}

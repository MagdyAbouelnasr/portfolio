import { Github, Linkedin, Mail } from 'lucide-react'
import { portfolioData } from '@/data/portfolio'

export function Footer() {
  return (
    <footer className="border-t border-[color:var(--border)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-[color:var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-[color:var(--text)]">Mohamed Abouelnasr</p>
          <p className="mt-0.5 text-xs text-[color:var(--text-dim)]">
            Senior Frontend Engineer · Angular, TypeScript, NgRx &amp; RxJS · Alexandria, Egypt (UTC+2)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
          <a
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[color:var(--text)]"
            href={`mailto:${portfolioData.contact.email}`}
          >
            <Mail className="size-3.5" />
            Email
          </a>
          <a
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[color:var(--text)]"
            href={portfolioData.contact.github}
            rel="noreferrer"
            target="_blank"
          >
            <Github className="size-3.5" />
            GitHub
          </a>
          <a
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[color:var(--text)]"
            href={portfolioData.contact.linkedin}
            rel="noreferrer"
            target="_blank"
          >
            <Linkedin className="size-3.5" />
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}

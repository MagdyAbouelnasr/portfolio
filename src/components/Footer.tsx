import { Award, Compass, Github, Linkedin, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { portfolioData } from '@/data/portfolio'

export function Footer() {
  return (
    <footer className="safe-px safe-pb border-t border-[color:var(--border)] pt-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-[color:var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-[color:var(--text)]">Mohamed Abouelnasr</p>
          <p className="mt-0.5 text-xs leading-5 text-[color:var(--text-dim)]">
            Senior Frontend Engineer · Angular, TypeScript, NgRx &amp; RxJS · Alexandria, Egypt (UTC+2)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium">
          <Link
            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2.5 transition-colors hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
            to="/off-the-clock"
          >
            <Compass className="size-3.5 shrink-0" />
            Off the clock
          </Link>
          <a
            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2.5 transition-colors hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
            href={portfolioData.contact.recommendationUrl}
            rel="noreferrer"
            target="_blank"
          >
            <Award className="size-3.5 shrink-0" />
            Recommend
          </a>
          <a
            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2.5 transition-colors hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
            href={`mailto:${portfolioData.contact.email}`}
          >
            <Mail className="size-3.5 shrink-0" />
            Email
          </a>
          <a
            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2.5 transition-colors hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
            href={portfolioData.contact.github}
            rel="noreferrer"
            target="_blank"
          >
            <Github className="size-3.5 shrink-0" />
            GitHub
          </a>
          <a
            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2.5 transition-colors hover:bg-[color:var(--surface-muted)] hover:text-[color:var(--text)]"
            href={portfolioData.contact.linkedin}
            rel="noreferrer"
            target="_blank"
          >
            <Linkedin className="size-3.5 shrink-0" />
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}

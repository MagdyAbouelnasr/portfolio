type SectionHeadingProps = {
  eyebrow: string
  title: string
  description?: string
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold tracking-[0.16em] text-[color:var(--accent)] uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-2xl leading-tight font-semibold tracking-tight text-[color:var(--text)] sm:text-3xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-7 text-[color:var(--text-muted)]">
          {description}
        </p>
      ) : null}
    </div>
  )
}

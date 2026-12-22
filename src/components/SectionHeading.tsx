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
      <h2 className="mt-2 text-[clamp(1.5rem,4.5vw,2rem)] leading-tight font-semibold tracking-tight text-[color:var(--text)]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm leading-6 text-[color:var(--text-muted)] sm:text-base sm:leading-7">
          {description}
        </p>
      ) : null}
    </div>
  )
}

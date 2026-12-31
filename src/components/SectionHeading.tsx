export function SectionHeading({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return (
    <div className="mx-auto mb-7 max-w-3xl text-center">
      {eyebrow && <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#c88b2b]">{eyebrow}</p>}
      <h2 className="font-display text-4xl font-bold leading-tight text-[#123b2b] sm:text-[42px]">{title}</h2>
      {text && <p className="mt-3 text-[15px] leading-6 text-gray-600">{text}</p>}
    </div>
  )
}

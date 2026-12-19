export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  action = null,
  light = false,
}) {
  const isCenter = align === 'center'
  return (
    <div
      className={`flex flex-col gap-4 mb-10 ${
        isCenter ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={isCenter ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && (
          <div
            className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] mb-3 ${
              light ? 'text-[#E7DCC8]' : 'text-italy-red'
            }`}
          >
            <span className={`w-6 h-[2px] rounded-full ${light ? 'bg-[#E7DCC8]' : 'bg-italy-green'}`} />
            {eyebrow}
          </div>
        )}
        <h2
          className={`font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold leading-[1.15] tracking-tight ${
            light ? 'text-white' : 'text-italy-ink'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`mt-3 text-base sm:text-[17px] leading-relaxed ${
              light ? 'text-white/80' : 'text-italy-muted'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
      {action && !isCenter && <div className="shrink-0">{action}</div>}
    </div>
  )
}

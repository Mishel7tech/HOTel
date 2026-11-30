interface SectionHeadingProps {
  indexLabel: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  indexLabel,
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <div className={`${isCenter ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} ${className}`}>
      <div
        className={`flex items-center gap-3 text-xs font-medium tracking-[0.18em] text-[#C9A461] ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="tabular-nums">{indexLabel}</span>
        <span aria-hidden="true" className="h-px w-8 bg-[#C9A461]/50" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#F3ECE0] text-balance leading-[1.12]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-sm sm:text-base text-[#A89E8E] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

interface SectionHeaderProps {
  id: string;
  kicker: string;
  heading: string;
  subtitle?: string;
  theme?: 'light' | 'dark';
  className?: string;
}

export default function SectionHeader({
  id,
  kicker,
  heading,
  subtitle,
  theme = 'light',
  className = '',
}: SectionHeaderProps) {
  const isDark = theme === 'dark';

  return (
    <div className={className}>
      <div className="flex items-center gap-3.5">
        <span
          className={`text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase ${
            isDark ? 'text-[#FF9E5E]' : 'text-[#0F8A3B]'
          }`}
        >
          {kicker}
        </span>
        <span className="inline-flex h-[2.5px] w-14 shrink-0" aria-hidden="true">
          <span className="w-1/3 bg-[#F16A21]" />
          <span className={`w-1/3 ${isDark ? 'bg-white/85' : 'bg-[#E4E6E8]'}`} />
          <span className="w-1/3 bg-[#0F8A3B]" />
        </span>
      </div>

      <h2
        id={id}
        className={`mt-3.5 font-heading text-[26px] sm:text-[32px] lg:text-[38px] font-extrabold leading-[1.14] tracking-[-0.02em] text-balance ${
          isDark ? 'text-white' : 'text-[#161A1D]'
        }`}
      >
        {heading}
      </h2>

      {subtitle && (
        <p
          className={`mt-3.5 text-[15px] sm:text-[16px] leading-[1.7] max-w-[60ch] ${
            isDark ? 'text-white/82' : 'text-[#5A626A]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

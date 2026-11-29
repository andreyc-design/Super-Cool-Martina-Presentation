interface PrincipleSectionProps {
  number: string;
  label: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
}

export function PrincipleSection({
  number,
  label,
  title,
  description,
  children,
}: PrincipleSectionProps) {
  return (
    <section className="mt-20 rounded-2xl border border-white/10 bg-gradient-to-br from-[#17151d] to-[#101014] p-6 md:p-9">
      <div className="mb-7 flex items-center gap-3">
        <span className="text-sm font-medium text-[#e879d5]">{number}</span>
        <span className="text-xs font-medium tracking-[0.2em] text-white/45">
          {label}
        </span>
      </div>

      {title && (
        <h2 className="mb-4 text-2xl font-semibold text-white md:text-3xl">
          {title}
        </h2>
      )}

      {description && (
        <p className="max-w-3xl leading-8 text-white/60">{description}</p>
      )}

      <div className={title || description ? "mt-7" : ""}>{children}</div>
    </section>
  );
}

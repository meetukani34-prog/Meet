export function SectionOutline({
  active,
  label,
}: {
  active: boolean;
  label?: string;
}) {
  if (!active) return null;
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -inset-1 z-30 border border-dashed border-[#F97316]/80 transition-opacity duration-200"
    >
      {label && (
        <span
          className="absolute -top-4.5 left-0 whitespace-nowrap bg-[#F97316] px-1.5 py-0.5 font-mono font-bold text-[#050505]"
          style={{ fontSize: "9px", lineHeight: 1 }}
        >
          {label}
        </span>
      )}
      <span className="absolute -top-[3.5px] -left-[3.5px] h-[6px] w-[6px] border border-[#F97316] bg-[#050505]" />
      <span className="absolute -top-[3.5px] -right-[3.5px] h-[6px] w-[6px] border border-[#F97316] bg-[#050505]" />
      <span className="absolute -bottom-[3.5px] -left-[3.5px] h-[6px] w-[6px] border border-[#F97316] bg-[#050505]" />
      <span className="absolute -bottom-[3.5px] -right-[3.5px] h-[6px] w-[6px] border border-[#F97316] bg-[#050505]" />
    </span>
  );
}

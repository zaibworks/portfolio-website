export function InfoCard({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex min-h-[75px] flex-col items-center justify-center border border-[#263b2d] bg-[#0c1710] p-3 text-center">
      <p className="mb-1 text-[10px] text-[#e9b94d]">{label}</p>
      <p
        className={`text-xs ${
          highlight ? "text-[#32ef88]" : "text-zinc-300"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
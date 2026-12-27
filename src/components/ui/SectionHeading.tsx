export function SectionHeading({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  return (
    <h2 className="mb-2 text-xl font-medium text-[#32ef88]">
      {number} // {title}
    </h2>
  );
}
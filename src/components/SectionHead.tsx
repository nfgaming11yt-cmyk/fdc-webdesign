/** Section title on the 12-column grid: the heading takes 8 columns, an optional intro the rest. */
export default function SectionHead({
  id,
  title,
  intro,
  as: Tag = "h2",
}: {
  id?: string;
  title: string;
  intro?: React.ReactNode;
  as?: "h1" | "h2";
}) {
  const size = Tag === "h1" ? "text-[clamp(42px,6.4vw,92px)]" : "text-[clamp(32px,4.2vw,56px)]";
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <Tag id={id} className={`display max-w-[20ch] lg:col-span-8 ${size}`}>
        {title}
      </Tag>
      {intro && <div className="max-w-[46ch] text-[18px] leading-[1.55] text-steel lg:col-span-4 lg:pb-2">{intro}</div>}
    </div>
  );
}

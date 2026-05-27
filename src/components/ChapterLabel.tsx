type ChapterLabelProps = {
  index: string;
  label: string;
  tone?: "light" | "dark";
};

export function ChapterLabel({ index, label, tone = "light" }: ChapterLabelProps) {
  return (
    <div className={`chapter-label ${tone === "dark" ? "chapter-label-dark" : ""}`}>
      <span>{index}</span>
      <span>{label}</span>
    </div>
  );
}

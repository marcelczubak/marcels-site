type ProjectLabelsProps = {
  text: string;
  fill?: boolean;
  onPanel?: boolean;
  className?: string;
};

export default function ProjectLabels({
  text,
  fill = false,
  onPanel = false,
  className = "",
}: ProjectLabelsProps) {
  return (
    <span
      className={`inline-block rounded-md border px-2 py-0.5 text-xs leading-5 ${
        fill
          ? onPanel
            ? "border-panel-tag-fill bg-panel-tag-fill font-medium text-ink"
            : "border-tag-fill bg-tag-fill font-medium text-ink"
          : onPanel
          ? "border-panel-tag-outline text-ink"
          : "border-tag-outline text-tag-tech"
      } ${className}`}
    >
      {text}
    </span>
  );
}

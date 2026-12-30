const sectionIconPalette = {
  education: "bg-icon-burgundy text-icon-burgundy-light",
  briefcase: "bg-icon-cobalt text-icon-cobalt-light",
  layers: "bg-icon-amethyst text-icon-amethyst-light",
  compass: "bg-icon-copper text-icon-copper-light",
  terminal: "bg-icon-emerald text-icon-emerald-light",
  file: "bg-icon-ruby text-icon-ruby-light",
  mail: "bg-icon-electric-blue text-icon-electric-blue-light",
} as const;

import Icon from "./Icon";

const sectionTitle = "text-3xl leading-tight font-semibold tracking-[-.05em] sm:text-[36px]";

export default function SectionHeading({
  id,
  icon,
  to,
  text,
}: {
  id?: string;
  icon: keyof typeof sectionIconPalette;
  to?: string;
  text: string;
}) {
  const content = (
    <>
      <span
        className={`grid size-9 shrink-0 place-items-center rounded-[10px] ${sectionIconPalette[icon]}`}
      >
        <Icon name={icon} size={23} strokeWidth={1.95} />
      </span>
      <span>{text}</span>
    </>
  );
  return (
    <h2
      id={id}
      className={`${sectionTitle} flex items-center gap-2.5 sm:gap-3`}
    >
      {to ? (
        <a
          href={to}
          className="inline-flex min-h-11 items-center gap-2.5 rounded-lg underline-offset-4 hover:text-accent hover:underline sm:gap-3"
        >
          {content}
        </a>
      ) : (
        content
      )}
    </h2>
  );
}

import Icon from "./Icon";
import type { IconName } from "./Icon";

type LinkTextProps = {
  type: "contact" | "resume" | "browseprojects" | "viewproject";
  icon: IconName;
  className?: string;
};

export default function LinkText({
  type,
  icon,
  className = "",
}: LinkTextProps) {
  const link =
    type === "contact"
      ? { href: "#contact", text: "Contact" }
      : type === "resume"
      ? { href: "#resume", text: "Résumé" }
      : type === "browseprojects"
      ? { href: "#resume", text: "Browse Projects" }
      : { href: "#resume", text: "View Project" };

  return (
    <a
      href={link.href}
      className={`inline-flex min-h-11 items-center gap-1.5 font-mono text-sm text-accent underline-offset-4 hover:underline sm:text-base ${className}`}
    >
      {link.text} <Icon name={icon} size={15} />
    </a>
  );
}

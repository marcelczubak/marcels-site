import Icon from "./Icon";

const contactLinks = [
    {
      icon: "github",
      text: "GitHub",
      label: "GitHub homepage",
      href: "https://github.com/",
      external: true,
    },
    {
      icon: "linkedin",
      text: "LinkedIn",
      label: "LinkedIn homepage",
      href: "https://www.linkedin.com/",
      external: true,
    },
    {
      icon: "mail",
      text: "hello@example.com",
      label: "Email (placeholder address)",
      href: `mailto:hello@example.com`,
      external: false,
    },
  ] as const;

export default function ContactIcons() {
  return (
    <>
      {contactLinks.map((contact) => (
        <a
          key={contact.icon}
          href={contact.href}
          target={contact.external ? "_blank" : undefined}
          rel={contact.external ? "noreferrer" : undefined}
          aria-label={contact.label}
          title={contact.label}
          className="grid size-11 place-items-center rounded-lg text-muted hover:bg-hover hover:text-accent"
        >
          <Icon name={contact.icon} />
        </a>
      ))}
    </>
  );
}

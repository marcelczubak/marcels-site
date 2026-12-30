import PhotoSlot from "../components/PhotoSlot";
import Icon from "../components/Icon";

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

const photoSlots = [
  {
    label: "Dublin",
    captionSize: "text-[9px]",
    tilt: "sm:-rotate-[2.5deg]",
    tint: "bg-swatch-sky",
    src: "/dublin-editorial.jpg",
    width: 928,
    height: 1152,
    position: "object-center",
    alt: "Illustration of the Ha’penny Bridge over the River Liffey",
  },
  {
    label: "Trinity",
    captionSize: "text-[9px]",
    tilt: "sm:rotate-2",
    tint: "bg-swatch-sage",
    src: "/trinity-editorial.jpg",
    width: 928,
    height: 1152,
    position: "object-center",
    alt: "Illustration of the Campanile in Trinity College Dublin’s Front Square",
  },
  {
    label: "Portrait",
    captionSize: "text-[9px]",
    tilt: "sm:-rotate-1",
    tint: "bg-swatch-apricot",
    portrait: true,
    src: "/marcel-portrait-full.webp",
    width: 960,
    height: 1280,
    position: "object-center",
    alt: "Marcel Czubak standing beside the Google Docks sign in Dublin",
  },
  {
    label: "Google Dublin",
    captionSize: "text-[9px]",
    tilt: "sm:rotate-2",
    tint: "bg-swatch-gold",
    column: "col-start-2 sm:col-start-auto",
    src: "/bolands-mills.webp",
    width: 1100,
    height: 619,
    position: "object-[28%_50%]",
    alt: "Google’s Bolands Mills campus on the Dublin waterfront, beside the historic flour mill",
    source: "https://commons.wikimedia.org/wiki/File:Bolands_Mills,_Dublin.jpg",
    credit:
      "Bolands Mills photo by David Kernan, CC BY 4.0. Resized and cropped for display.",
  },
  {
    label: "Trinity E3",
    captionSize: "text-[9px]",
    note: "Rendering",
    tilt: "sm:-rotate-2",
    tint: "bg-swatch-rose",
    column: "col-start-4 sm:col-start-auto",
    src: "/trinity-e3-rendering.webp",
    width: 350,
    height: 350,
    position: "object-center",
    alt: "Trinity’s architectural rendering of the Martin Naughton E3 Learning Foundry",
  },
] as const;

export default function IntroSection() {
  return (
    <section
      aria-labelledby="intro"
      className="mt-32 pt-12 pb-12 sm:pt-24 sm:pb-20 lg:pt-28"
    >
      <h1
        id="intro"
        className="max-w-[23ch] text-[72px] leading-[1.01] font-semibold tracking-[-.07em]"
      >
        marcel czubak
      </h1>
      <p className="mt-6 max-w-[54ch] text-[22px] leading-relaxed text-muted">
        {
          "Hey.  I'm Marcel, a 3rd Year Computer Science student at Trinity College Dublin. I'm interested in anything software, full-stack, algorithms, AI/ML, and UI/UX. I’m excited to be joining Google Dublin as a Software Engineering Intern in Summer 2027, where I look forward to contributing to impactful projects and further developing my engineering skills."
        }
      </p>
      <ul
        aria-label="Portfolio images"
        className="mt-8 grid grid-cols-6 items-start gap-3 sm:mt-11 sm:grid-cols-[1fr_1fr_1.07fr_1fr_1fr] sm:gap-4 sm:px-1"
      >
        {photoSlots.map((slot) => (
          <PhotoSlot key={slot.label} slot={slot} />
        ))}
      </ul>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-5 sm:mt-4">
        <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-5">
          <p className="font-mono text-sm text-muted">Dublin, Ireland</p>
          <nav
            aria-label="Social and contact links"
            className="flex items-center"
          >
            {contactLinks.map(({ icon, label, href, external }) => (
              <a
                key={icon}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                aria-label={label}
                title={label}
                className="grid size-11 place-items-center rounded-lg text-muted hover:bg-hover hover:text-accent"
              >
                <Icon name={icon} />
              </a>
            ))}
          </nav>
        </div>
        <a>Browse Projects</a>
      </div>
    </section>
  );
}

import PhotoSlot from "../components/PhotoSlot";
import Icon from "../components/Icon";
import LinkText from "../components/LinkText";
import meBamboo from "../images/me_bamboo.jpeg";
import meGoogle from "../images/me_google.jpeg";
import siliconDocks from "../images/silicon_docks.jpeg";
import trinity from "../images/trinity.jpeg";
import trinityNight from "../images/trinity_night.jpeg";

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
    label: "Silicon Docks",
    captionSize: "text-[9px]",
    tilt: "sm:-rotate-[2.5deg]",
    tint: "bg-swatch-sky",
    src: siliconDocks,
    position: "object-center",
    alt: "Office buildings beside the water in Dublin’s Silicon Docks",
  },
  {
    label: "Trinity",
    captionSize: "text-[9px]",
    tilt: "sm:rotate-2",
    tint: "bg-swatch-sage",
    src: trinity,
    position: "object-center",
    alt: "Trinity College Dublin’s Front Square at sunset",
  },
  {
    label: "Me",
    captionSize: "text-[9px]",
    tilt: "sm:-rotate-1",
    tint: "bg-swatch-apricot",
    src: meBamboo,
    position: "object-[75%_45%]",
    alt: "Marcel in a bamboo grove",
  },
  {
    label: "Google Dublin",
    captionSize: "text-[9px]",
    tilt: "sm:rotate-2",
    tint: "bg-swatch-gold",
    column: "col-start-2 sm:col-start-auto",
    src: meGoogle,
    position: "object-center",
    alt: "Marcel standing beside the Google Docks sign in Dublin",
  },
  {
    label: "Campanile",
    captionSize: "text-[9px]",
    tilt: "sm:-rotate-2",
    tint: "bg-swatch-rose",
    column: "col-start-4 sm:col-start-auto",
    src: trinityNight,
    position: "object-center",
    alt: "Trinity College Dublin’s Campanile lit up at night",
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
        className="max-w-[23ch] text-[72px] leading-[1.05] font-semibold tracking-[-.06em]"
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
        <LinkText type="browseprojects" icon="arrow" />
      </div>
    </section>
  );
}

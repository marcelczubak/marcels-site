import PhotoStrip from "../components/PhotoStrip";
import ContactIcons from "../components/ContactIcons";
import LinkText from "../components/LinkText";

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
      <PhotoStrip />

      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-5 sm:mt-4">
        <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-5">
          <p className="font-mono text-sm text-muted">Dublin, Ireland</p>
          <nav
            aria-label="Social and contact links"
            className="flex items-center"
          >
            <ContactIcons />
          </nav>
        </div>
        <LinkText type="browseprojects" icon="arrow" />
      </div>
    </section>
  );
}

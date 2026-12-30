import SectionHeading from "../components/SectionHeading";
import Icon from "../components/Icon";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-6"
    >
      <SectionHeading text="Contact Me" id="contact-title" icon="mail" />
      <ul aria-label="Contact links" className="mt-5 flex flex-col flex-wrap gap-4 text-accent ">
        <div className="flex gap-6">
          <li>
            <a className="underline-offset-4 hover:underline flex gap-1.5 items-center" href="https://github.com/marcelczubak">
              <Icon name="github" />
              GitHub
            </a>
          </li>
          <li>
            <a className="underline-offset-4 hover:underline flex gap-1.5 items-center" href="https://www.linkedin.com/in/marcel-czubak/">
              <Icon name="linkedin" />
              LinkedIn
            </a>
          </li>
        </div>

        <li>
          <a className="underline-offset-4 hover:underline flex gap-1.5 items-center" href="mailto:${contactEmail}">
            <Icon name="mail" />
            czubakm@tcd.ie
          </a>
        </li>
      </ul>
    </section>
  );
}

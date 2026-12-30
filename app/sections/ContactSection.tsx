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
      <ul aria-label="Contact links" className="mt-2 flex flex-wrap gap-x-6">
        <li>
          <a href="https://github.com/">
            <Icon name="github" />
            GitHub
          </a>
        </li>
        <li>
          <a href="https://www.linkedin.com/">
            <Icon name="linkedin" />
            LinkedIn
          </a>
        </li>
        <li>
          <a href="mailto:${contactEmail}">
            <Icon name="mail" />
            Email
          </a>
        </li>
      </ul>
    </section>
  );
}

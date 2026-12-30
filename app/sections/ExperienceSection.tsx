import SectionHeading from "../components/SectionHeading";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="min-w-0 scroll-mt-8"
    >
      <SectionHeading
        text="Experience"
        id="experience-title"
        icon="briefcase"
      />
      <ul className="mt-4 grid gap-4">
        <li>
          <p className="font-semibold">Incoming Software Engineering Intern</p>
          <p className="mt-0.5 text-sm leading-relaxed text-muted">Google</p>
          <p className="text-sm leading-relaxed text-muted">Info abt Google</p>
        </li>
        <li>
          <p className="font-semibold">
            Algorithms & Data Structures Demonstrator
          </p>
          <p className="mt-0.5 text-sm leading-relaxed text-muted">
            Trinity College Dublin
          </p>
          <p className="text-sm leading-relaxed text-muted">Info abt demoing</p>
        </li>
        <li>
          <p className="font-semibold">Mathematics Tutor and Founder</p>
          <p className="mt-0.5 text-sm leading-relaxed text-muted">Maths Org</p>
          <p className="text-sm leading-relaxed text-muted">
            Info abt tutoring
          </p>
        </li>
      </ul>
    </section>
  );
}

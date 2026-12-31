import SectionHeading from "../components/SectionHeading";
import Image from "next/image";
import { experiences } from "../data/experiences";

export default function ExperienceSection() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="min-w-0 scroll-mt-8">
      <SectionHeading text="Experience" id="experience-title" icon="briefcase" />
      <ul className="mt-4 grid gap-4">
        {experiences.map((experience) => (
            <li key={`${experience.title}-${experience.company}`}>
            <p className="font-semibold mb-0.5">{experience.title}</p>
            <p className="flex items-center gap-2.5 text-sm font-medium leading-relaxed text-muted">
              {experience.company}
              {experience.logo && (
                <Image src={experience.logo} alt="" width={22} height={22} className={`${experience.logoClassName} shrink-0 object-contain`} />
              )}
            </p>
            <p className="mt-0.5 text-sm leading-relaxed text-muted">{experience.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
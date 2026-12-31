import SectionHeading from "../components/SectionHeading";
import { education } from "../data/education";
import Image from "next/image";

export default function EducationSection() {
  return (
    <section id="education" aria-labelledby="education-title" className="min-w-0 scroll-mt-8">
      <SectionHeading text="Education" id="education-title" icon="education" />
      <div className="mt-4 grid gap-4">
        {education.map((edu) => (
          <div key={`education-${edu.title}`}>
            <p className="mb-0.5 font-semibold">{edu.title}</p>
            {edu.desc.map((line, index) =>
              index === 0 ? (
                <div key={edu.title} className="mb-0.5 flex items-center gap-2.5">
                  <p className="text-sm font-medium leading-relaxed text-muted">{line}</p>
                  {edu.logo && (
                    <Image src={edu.logo} alt="" width={22} height={22} className={`${edu.logoClassName ?? "size-5.5"} shrink-0 object-contain`} />
                  )}
                </div>
              ) : (
                <p key={edu.title} className="text-sm leading-relaxed text-muted">{line}</p>
              ),
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

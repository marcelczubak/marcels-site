import SectionHeading from "../components/SectionHeading";

export default function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="min-w-0 scroll-mt-8"
    >
      <SectionHeading text="Education" id="education-title" icon="education" />
      <h3 className="mt-4 text-lg font-semibold tracking-[-.02em]">
        Trinity College Dublin
      </h3>
      <p className="mt-0.5 text-sm leading-relaxed text-muted">
        Honours Bachelor Degree in Computer Science
      </p>
      <p className="mt-0.5 text-sm leading-relaxed text-muted">
        First Class Honours
      </p>
      <p className="mt-0.5 text-sm leading-relaxed text-muted">
        2024-2028
      </p>
      <h3 className="mt-4 text-lg font-semibold tracking-[-.02em]">
        Leaving Certificate
      </h3>
      <p className="mt-0.5 text-sm leading-relaxed text-muted">
        625 points · 2024
      </p>
    </section>
  );
}

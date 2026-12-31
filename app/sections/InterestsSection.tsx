import SectionHeading from "../components/SectionHeading";
import { interests } from "../data/interests";

export default function InterestsSection() {
  return (
    <section id="about" aria-labelledby="interests-title" className="min-w-0 scroll-mt-6">
      <SectionHeading text="What I'm Into" id="interests-title" icon="compass" />
      <div className="mt-5 grid gap-5">
        {interests.map((interest) => (
          <div key={interest.heading}>
            <h3 className="font-semibold">{interest.heading}</h3>
            <p className="mt-0.5 text-sm leading-relaxed text-muted">
              {interest.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

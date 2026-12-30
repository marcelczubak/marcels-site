import SectionHeading from "../components/SectionHeading";

export default function InterestsSection() {
  return (
    <section
      id="about"
      aria-labelledby="interests-title"
      className="min-w-0 scroll-mt-6"
    >
      <SectionHeading
        text="What I'm Into"
        id="interests-title"
        icon="compass"
      />
      <div className="mt-5 grid gap-5">
        <div>
          <h3 className="font-semibold">Full-stack development</h3>
          <p className="mt-0.5 text-sm leading-relaxed text-muted">
            I like working across an application, from the interface people use
            to the API and database behind it.
          </p>
        </div>
        <div>
          <h3 className="font-semibold">Applied AI</h3>
          <p className="mt-0.5 text-sm leading-relaxed text-muted">
            I’m interested in what AI can do for practical tasks, like making
            research easier to digest.
          </p>
        </div>
        <div>
          <h3 className="font-semibold">Teaching and problem-solving</h3>
          <p className="mt-0.5 text-sm leading-relaxed text-muted">
            Demonstrating algorithms at Trinity and tutoring maths are two ways
            I get to work through problems with other people.
          </p>
        </div>
      </div>
    </section>
  );
}

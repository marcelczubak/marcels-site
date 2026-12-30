import SectionHeading from "../components/SectionHeading";
import FeaturedProject from "../components/FeaturedProject";
import Project from "../components/Project";

export default function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-8 pb-16 sm:pb-24" >
      <div className="mb-7 flex flex-wrap items-baseline gap-x-5 gap-y-1 sm:mb-9">
        <SectionHeading text="Selected Work" id="projects-title" icon="layers" />
      </div>
      <ul className="grid gap-x-14 gap-y-7 sm:grid-cols-2 sm:gap-y-12 lg:gap-x-20">

        <FeaturedProject />
        <Project
          title="EventHub"
          desc="A university events platform for Trinity students."
          labels={["Full-stack web", "Spring Boot", "PostgreSQL"]}
        />
        <Project
          title="EventHub"
          desc="A university events platform for Trinity students."
          labels={["Full-stack web", "Spring Boot", "PostgreSQL"]}
        />
        <Project
          title="EventHub"
          desc="A university events platform for Trinity students."
          labels={["Full-stack web", "Spring Boot", "PostgreSQL"]}
        />
        <Project
          title="EventHub"
          desc="A university events platform for Trinity students."
          labels={["Full-stack web", "Spring Boot", "PostgreSQL"]}
        />

      </ul>
    </section>
  );
}

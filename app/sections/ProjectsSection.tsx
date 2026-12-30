import SectionHeading from "../components/SectionHeading";
import ProjectLabels from "../components/ProjectLabels";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-8 pb-16 sm:pb-24"
    >
      <div className="mb-7 flex flex-wrap items-baseline gap-x-5 gap-y-1 sm:mb-9">
        <SectionHeading
          text="Selected Work"
          id="projects-title"
          icon="layers"
        />
      </div>
      <ul className="grid gap-x-14 gap-y-7 sm:grid-cols-2 sm:gap-y-12 lg:gap-x-20">
        <li className="min-w-0 sm:col-span-2">
          <article className="grid gap-5 rounded-xl bg-panel-mist p-5 sm:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] sm:items-end sm:gap-8 sm:p-8">
            <div>
              <p className="mb-3 font-mono text-sm text-muted">
                Featured project · Applied AI
              </p>
              <h3 className="max-w-[23ch] text-3xl leading-[1.06] font-semibold tracking-tighter sm:text-[36px]">
                IBM Multi-Agent Research Summarizer
              </h3>
              <p className="mt-3 max-w-[40ch] text-base leading-relaxed text-ink">
                An AI-powered system that uses multiple agents to summarise
                research.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 sm:justify-self-end">
              <ProjectLabels text="Applied AI" fill onPanel />
              <ProjectLabels text="Gemini API" onPanel />
              <ProjectLabels text="FastAPI" onPanel />
            </div>
          </article>
        </li>
        <li className="min-w-0">
          <article>
            <h3 className="mt-1 text-[25px] leading-tight font-medium tracking-[-.035em]">
              EventHub
            </h3>
            <p className="mt-2 max-w-[34ch] text-base leading-relaxed text-ink">
              A university events platform for Trinity students.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <ProjectLabels text="Full-stack web" fill />
              <ProjectLabels text="Spring Boot" />
              <ProjectLabels text="PostgreSQL" />
            </div>
          </article>
        </li>
        <li className="min-w-0">
          <article>
            <h3 className="mt-1 text-[25px] leading-tight font-medium tracking-[-.035em]">
              Jammming / TuneFetch
            </h3>
            <p className="mt-2 max-w-[34ch] text-base leading-relaxed text-ink">
              A music discovery app for finding tracks and building playlists.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <ProjectLabels text="Music" fill />
              <ProjectLabels text="React" />
              <ProjectLabels text="JavaScript" />
            </div>
          </article>
        </li>
        <li className="min-w-0">
          <article>
            <h3 className="mt-1 text-[25px] leading-tight font-medium tracking-[-.035em]">
              Micro:bit Wellness Tracker
            </h3>
            <p className="mt-2 max-w-[34ch] text-base leading-relaxed text-ink">
              A hardware-based wellness tracker built with a BBC micro:bit.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <ProjectLabels text="Hardware" fill />
              <ProjectLabels text="Python" />
              <ProjectLabels text="BBC micro:bit" />
            </div>
          </article>
        </li>
        <li className="min-w-0">
          <article>
            <h3 className="mt-1 text-[25px] leading-tight font-medium tracking-[-.035em]">
              Personal Portfolio
            </h3>
            <p className="mt-2 max-w-[34ch] text-base leading-relaxed text-ink">
              This site: a place to share my projects, experience, and academic
              achievements.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <ProjectLabels text="Frontend" fill />
              <ProjectLabels text="TypeScript" />
              <ProjectLabels text="Tailwind CSS" />
            </div>
          </article>
        </li>
      </ul>
    </section>
  );
}

import LinkText from "./LinkText";
import ProjectLabels from "./ProjectLabels";

export default function FeaturedProject() {
  return (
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
        <div className="flex flex-col items-end">
          <LinkText type="viewproject" icon="arrow" />
          <div className="flex flex-wrap gap-1.5 sm:justify-self-end">
            <ProjectLabels text="Applied AI" fill onPanel />
            <ProjectLabels text="Gemini API" onPanel />
            <ProjectLabels text="FastAPI" onPanel />
          </div>
        </div>
      </article>
    </li>
  );
}

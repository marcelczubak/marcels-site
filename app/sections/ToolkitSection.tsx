import SectionHeading from "../components/SectionHeading";

export default function ToolkitSection() {
  return (
    <section aria-labelledby="toolkit-title" className="min-w-0 scroll-mt-6">
      <SectionHeading text="Toolkit" id="toolkit-title" icon="terminal" />
      <dl className="mt-4 grid gap-3">
        <div>
          <dt className="text-sm font-semibold">Programming</dt>
          <dd className="mt-0.5 font-mono text-sm text-muted">
            Java, Python, JavaScript
          </dd>
        </div>
        <div>
          <dt className="text-sm font-semibold">Frontend</dt>
          <dd className="mt-0.5 font-mono text-sm text-muted">
            React, Next.js, TypeScript, Tailwind CSS
          </dd>
        </div>
        <div>
          <dt className="text-sm font-semibold">Backend</dt>
          <dd className="mt-0.5 font-mono text-sm text-muted">
            Spring Boot, FastAPI, REST APIs
          </dd>
        </div>
        <div>
          <dt className="text-sm font-semibold">Databases</dt>
          <dd className="mt-0.5 font-mono text-sm text-muted">
            PostgreSQL, Supabase, MongoDB
          </dd>
        </div>
        <div>
          <dt className="text-sm font-semibold">Tools</dt>
          <dd className="mt-0.5 font-mono text-sm text-muted">
            Git, GitHub, GitLab, Maven, Vite
          </dd>
        </div>
        <div>
          <dt className="text-sm font-semibold">Computer Science</dt>
          <dd className="mt-0.5 font-mono text-sm text-muted">
            Algorithms, Data Structures, Object-Oriented Programming, Computer
            Networks, Software Engineering
          </dd>
        </div>
      </dl>
    </section>
  );
}

import ProjectLabels from "./ProjectLabels";
import Icon from "./Icon";

type ProjectProps = {
  title: string;
  desc: string;
  labels: string[];
};

export default function Project({ title, desc, labels }: ProjectProps) {
  const [category, ...technologies] = labels;

  return (
    <li className="min-w-0 group hover:cursor-pointer">
      <article>
        <div className="flex items-center gap-1.5 group-hover:text-accent group-hover:underline underline-offset-4">
          <h3 className="mt-1 text-[25px] leading-tight font-medium tracking-[-.035em]">
            {title}
          </h3>
          <span className="relative top-0.5">
            <Icon name="arrow" size={24} strokeWidth={1.6} />
          </span>
        </div>
        <p className="mt-2 max-w-[34ch] text-base leading-relaxed text-ink">
          {desc}
        </p>
        {labels.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {category && <ProjectLabels text={category} fill />}
            {technologies.map((technology) => (
              <ProjectLabels key={technology} text={technology} />
            ))}
          </div>
        )}
      </article>
    </li>
  );
}

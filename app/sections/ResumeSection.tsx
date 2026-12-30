import SectionHeading from "../components/SectionHeading";
import Icon from "../components/Icon";

export default function ResumeSection() {
  return (
    <section aria-labelledby="resume-title">
      <SectionHeading text="Resumé" id="resume-title" icon="file" />
      <div className="mt-2 flex flex-wrap gap-x-5">
        <button>
          View résumé <Icon name="file" size={15} />
        </button>
      </div>
    </section>
  );
}

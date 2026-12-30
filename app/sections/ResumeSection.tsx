import SectionHeading from "../components/SectionHeading";

export default function ResumeSection() {
  return (
    <section aria-labelledby="resume-title">
      <SectionHeading text="Resumé" id="resume-title" icon="file" />
      <div className="underline-offset-4 mt-5 hover:underline text-accent hover:cursor-pointer">View résumé</div>
    </section>
  );
}

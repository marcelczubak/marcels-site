import IntroSection from "./sections/IntroSection";
import EducationSection from "./sections/EducationSection";
import ExperienceSection from "./sections/ExperienceSection";
import ProjectsSection from "./sections/ProjectsSection";
import InterestsSection from "./sections/InterestsSection";
import ToolkitSection from "./sections/ToolkitSection";
import ResumeSection from "./sections/ResumeSection";
import ContactSection from "./sections/ContactSection";

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="mx-auto max-w-217.5 px-5 sm:px-10">
      <IntroSection />

      <div className="grid gap-x-14 gap-y-10 pb-16 sm:grid-cols-2 sm:gap-y-14 sm:pb-24 lg:gap-x-20">
        <ExperienceSection />
        <EducationSection />
      </div>

      <ProjectsSection />
      <div className="grid gap-x-14 gap-y-10 pb-16 sm:grid-cols-2 sm:gap-y-14 sm:pb-24 lg:gap-x-20">
        <InterestsSection />
        <ToolkitSection />
      </div>

      <div className="grid gap-x-14 gap-y-10 pb-16 sm:grid-cols-2 sm:gap-y-14 sm:pb-24 lg:gap-x-20">
        <ResumeSection />
        <ContactSection />
      </div>
    </main>
  );
}

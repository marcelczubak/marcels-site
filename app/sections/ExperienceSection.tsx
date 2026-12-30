import SectionHeading from "../components/SectionHeading";
import Image from "next/image";
import googleLogo from "../images/googlelogo.webp";
import tcdLogo from "../images/trinity-bg-removed.png";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="min-w-0 scroll-mt-8"
    >
      <SectionHeading
        text="Experience"
        id="experience-title"
        icon="briefcase"
      />
      <ul className="mt-4 grid gap-4">
        <li>
          <p className="font-semibold">Site Reliability Engineering Intern</p>
          <p className="mt-0.5 flex items-center gap-2.5 text-sm leading-relaxed text-muted">
            Google Dublin
            <Image
              src={googleLogo}
              alt=""
              width={16}
              height={16}
              className="size-4 object-contain"
            />
          </p>
          <p className="text-sm leading-relaxed text-muted">Incoming Intern, June 2027</p>
        </li>
        <li>
          <p className="font-semibold">
            Algorithms & Data Structures Demonstrator
          </p>
          <p className="mt-0.5 flex items-center gap-2.5 text-sm leading-relaxed text-muted">
            Trinity College Dublin
            <Image
              src={tcdLogo}
              alt=""
              width={18}
              height={18}
              className="size-5.5 object-contain"
            />
          </p>
          <p className="text-sm leading-relaxed text-muted">Info abt demoing</p>
        </li>
        <li>
          <p className="font-semibold">Mathematics Tutor and Founder</p>
          <p className="mt-0.5 text-sm leading-relaxed text-muted">Maths Org</p>
          <p className="text-sm leading-relaxed text-muted">
            Info abt tutoring
          </p>
        </li>
      </ul>
    </section>
  );
}

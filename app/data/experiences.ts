import type { StaticImageData } from "next/image";
import googleLogo from "../images/googlelogo.webp";
import tcdLogo from "../images/trinity-bg-removed.png";

type Experience = {
  title: string;
  company: string;
  desc: string;
  logo?: StaticImageData;
  logoClassName?: string;
};

export const experiences: Experience[] = [
  {
    title: "Site Reliability Engineering Intern",
    company: "Google Dublin",
    desc: "Incoming Intern, June 2027",
    logo: googleLogo,
    logoClassName: "size-4",
  },
  {
    title: "Algorithms & Data Structures Demonstrator",
    company: "Trinity College Dublin",
    desc: "Supported undergraduate students with algorithms, data structures, complexity analysis, and programming during practical sessions, providing guidance on problem-solving, implementation, and debugging.",
    logo: tcdLogo,
    logoClassName: "size-5.5",
  },
  {
    title: "Mathematics Tutor and Founder",
    company: "Independent tutoring business",
    desc: "Prepared 50+ students for the Irish state examinations!",
  },
];

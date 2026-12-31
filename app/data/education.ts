import type { StaticImageData } from "next/image";
import tcdLogo from "../images/trinity-bg-removed.png";

type Education = {
    title: string;
    desc: string[];
    logo?: StaticImageData;
    logoClassName?: string;
  };

export const education: Education[] = [
    {
        title: "Honours Bachelor Degree in CS",
        desc: ["Trinity College Dublin", "85% avg - First Class Honours", "2024-2028"],
        logo: tcdLogo,
        logoClassName: "size-5.5",
    },
    {
        title: "Leaving Certificate",
        desc: ["Swords Community College", "625 Points, 8x H1s", ">99th percentile in Ireland", "2018-2024"]
    }
];
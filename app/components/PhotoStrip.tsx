import meBamboo from "../images/me_bamboo.jpeg";
import meGoogle from "../images/me_google.jpeg";
import siliconDocks from "../images/silicon_docks.jpeg";
import trinity from "../images/trinity_autumn.jpeg";
import trinityNight from "../images/trinity_night.jpeg";
import PhotoSlot, { type PhotoSlotData } from "./PhotoSlot";

const photoSlots = [
  {
    label: "Silicon Docks",
    captionSize: "text-[9px]",
    tilt: "sm:-rotate-[2.5deg]",
    src: siliconDocks,
    position: "object-center"
  },
  {
    label: "Trinity",
    captionSize: "text-[9px]",
    tilt: "sm:rotate-2",
    src: trinity,
    position: "object-center"
  },
  {
    label: "Me",
    captionSize: "text-[9px]",
    tilt: "sm:-rotate-1",
    src: meBamboo,
    position: "object-[75%_45%]"
  },
  {
    label: "Google Dublin",
    captionSize: "text-[9px]",
    tilt: "sm:rotate-2",
    column: "col-start-2 sm:col-start-auto",
    src: meGoogle,
    position: "object-center"
  },
  {
    label: "Campanile",
    captionSize: "text-[9px]",
    tilt: "sm:-rotate-2",
    column: "col-start-4 sm:col-start-auto",
    src: trinityNight,
    position: "object-center"
  },
] satisfies readonly PhotoSlotData[];

export default function PhotoStrip() {
  return (
    <ul
      aria-label="Portfolio photos"
      className="mt-8 grid grid-cols-6 items-start gap-3 sm:mt-11 sm:grid-cols-[1fr_1fr_1.07fr_1fr_1fr] sm:gap-4 sm:px-1"
    >
      {photoSlots.map((slot) => (
        <PhotoSlot key={slot.label} slot={slot} />
      ))}
    </ul>
  );
}

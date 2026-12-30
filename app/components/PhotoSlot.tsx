"use client"
import { useState } from "react";
import Icon from "./Icon";

const photoSlots = [
  {
    label: "Dublin",
    captionSize: "text-[9px]",
    tilt: "sm:-rotate-[2.5deg]",
    tint: "bg-swatch-sky",
    src: "/dublin-editorial.jpg",
    width: 928,
    height: 1152,
    position: "object-center",
    alt: "Illustration of the Ha’penny Bridge over the River Liffey",
  },
  {
    label: "Trinity",
    captionSize: "text-[9px]",
    tilt: "sm:rotate-2",
    tint: "bg-swatch-sage",
    src: "/trinity-editorial.jpg",
    width: 928,
    height: 1152,
    position: "object-center",
    alt: "Illustration of the Campanile in Trinity College Dublin’s Front Square",
  },
  {
    label: "Portrait",
    captionSize: "text-[9px]",
    tilt: "sm:-rotate-1",
    tint: "bg-swatch-apricot",
    portrait: true,
    src: "/marcel-portrait-full.webp",
    width: 960,
    height: 1280,
    position: "object-center",
    alt: "Marcel Czubak standing beside the Google Docks sign in Dublin",
  },
  {
    label: "Google Dublin",
    captionSize: "text-[9px]",
    tilt: "sm:rotate-2",
    tint: "bg-swatch-gold",
    column: "col-start-2 sm:col-start-auto",
    src: "/bolands-mills.webp",
    width: 1100,
    height: 619,
    position: "object-[28%_50%]",
    alt: "Google’s Bolands Mills campus on the Dublin waterfront, beside the historic flour mill",
    source: "https://commons.wikimedia.org/wiki/File:Bolands_Mills,_Dublin.jpg",
    credit:
      "Bolands Mills photo by David Kernan, CC BY 4.0. Resized and cropped for display.",
  },
  {
    label: "Trinity E3",
    captionSize: "text-[9px]",
    note: "Rendering",
    tilt: "sm:-rotate-2",
    tint: "bg-swatch-rose",
    column: "col-start-4 sm:col-start-auto",
    src: "/trinity-e3-rendering.webp",
    width: 350,
    height: 350,
    position: "object-center",
    alt: "Trinity’s architectural rendering of the Martin Naughton E3 Learning Foundry",
  },
] as const;

export default function PhotoSlot({
  slot,
}: {
  slot: (typeof photoSlots)[number];
}) {
  const [failed, setFailed] = useState(false);
  const isPortrait = "portrait" in slot;
  return (
    <li
      className={`col-span-2 min-w-0 sm:col-span-1 sm:mx-1.75 ${
        isPortrait ? "mx-2" : "mx-1"
      } ${"column" in slot ? slot.column : ""}`}
    >
      <figure className={slot.tilt}>
        <div
          className={`relative grid place-items-center overflow-hidden rounded-lg text-[#251c16] ${
            isPortrait ? "" : "aspect-square sm:aspect-4/5"
          } ${slot.tint}`}
          style={
            isPortrait
              ? { aspectRatio: `${slot.width} / ${slot.height}` }
              : undefined
          }
        >
          {!failed ? (
            <img
              src={slot.src}
              alt={slot.alt}
              width={slot.width}
              height={slot.height}
              className={
                isPortrait
                  ? "block h-auto w-full"
                  : `absolute inset-0 size-full object-cover ${slot.position}`
              }
              onError={() => setFailed(true)}
            />
          ) : (
            <span role="img" aria-label="Image unavailable">
              <Icon name="photo" size={isPortrait ? 26 : 22} />
            </span>
          )}
          {"source" in slot && (
            <a
              href={slot.source}
              aria-label={`View original image: ${slot.credit}`}
              title={slot.credit}
              className="absolute inset-0 rounded-lg text-white hover:bg-black/10 focus-visible:-outline-offset-4"
            />
          )}
        </div>
        <figcaption
          className={`mt-1.5 text-center font-mono ${slot.captionSize} leading-snug tracking-[-.04em] text-balance text-muted`}
        >
          {slot.label}
          {"note" in slot && (
            <span className="block text-[9px]">{slot.note}</span>
          )}
        </figcaption>
      </figure>
    </li>
  );
}

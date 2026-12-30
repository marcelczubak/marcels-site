"use client";
import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import Icon from "./Icon";

export type PhotoSlotData = {
  label: string;
  captionSize: string;
  tilt: string;
  src: ImageProps["src"];
  position: string;
  alt: string;
  column?: string;
  note?: string;
  source?: string;
  credit?: string;
};

export default function PhotoSlot({
  slot,
}: {
  slot: PhotoSlotData;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <li
      className={`col-span-2 min-w-0 mx-1 sm:col-span-1 sm:mx-1.75 ${slot.column ?? ""}`}
    >
      <figure className={slot.tilt}>
        <div
          className='relative z-0 grid aspect-square place-items-center overflow-hidden rounded-lg border-0 text-[#251c16] shadow-none ring-0 outline-none transition-transform duration-300 ease-out hover:z-10 hover:scale-105 sm:aspect-4/5'
        >
          {!failed ? (
            <Image
              src={slot.src}
              alt={slot.alt}
              fill
              sizes="(max-width: 639px) 30vw, 18vw"
              className={`block border-0 object-cover shadow-none ring-0 outline-none ${slot.position}`}
              onError={() => setFailed(true)}
            />
          ) : (
            <span role="img" aria-label="Image unavailable">
              <Icon name="photo" size={22} />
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

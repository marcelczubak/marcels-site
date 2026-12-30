const icons = {
  arrow: <path d="M5 15 15 5M6 5h9v9" />,
  down: <path d="M10 3v13m-5-5 5 5 5-5" />,
  file: (
    <>
      <path d="M5 2.5h6l4 4v11H5zM11 2.5v4h4M8 10h4m-4 3h4" />
    </>
  ),
  close: <path d="m5 5 10 10M15 5 5 15" />,
  moon: <path d="M17 11.4A7.25 7.25 0 0 1 8.6 3 7.25 7.25 0 1 0 17 11.4Z" />,
  sun: (
    <>
      <circle cx="10" cy="10" r="3.5" />
      <path d="M10 2v2m0 12v2M2 10h2m12 0h2M4.35 4.35l1.4 1.4m8.5 8.5 1.4 1.4m0-11.3-1.4 1.4m-8.5 8.5-1.4 1.4" />
    </>
  ),
  github: (
    <path
      fill="currentColor"
      stroke="none"
      transform="scale(.83333)"
      d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54l-.01-2.08c-3.13.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1.01 1.72 2.64 1.23 3.28.94.1-.73.4-1.23.72-1.51-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.99 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.1-1.16 3.1-1.16.61 1.56.23 2.71.11 2.99.72.79 1.15 1.8 1.15 3.03 0 4.32-2.63 5.27-5.14 5.55.41.36.77 1.04.77 2.09l-.01 3.07c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z"
    />
  ),
  linkedin: (
    <>
      <rect x="2.25" y="2.25" width="15.5" height="15.5" rx="2.5" />
      <circle cx="6.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
      <path d="M6.5 9v4.5m3.25 0V9m0 1.5a2 2 0 0 1 4 0v3" />
    </>
  ),
  mail: (
    <>
      <rect x="2.25" y="4.25" width="15.5" height="11.5" rx="2" />
      <path d="m3 6 7 5 7-5" />
    </>
  ),
  photo: (
    <>
      <rect x="2.5" y="3" width="15" height="14" rx="2" />
      <circle cx="7" cy="7" r="1.1" />
      <path d="m3 14 4-4 3 3 3-3 4 4" />
    </>
  ),
  education: (
    <path d="m1.5 7.5 8.5-4 8.5 4-8.5 4-8.5-4ZM5 9.25v4.25c2.8 2.2 7.2 2.2 10 0V9.25m3.5-1.75v5.75" />
  ),
  briefcase: (
    <>
      <rect x="2" y="6" width="16" height="11" rx="2" />
      <path d="M7 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M2 10.5c4.7 2.2 11.3 2.2 16 0M10 11v2.5" />
    </>
  ),
  layers: <path d="m2 7 8-4 8 4-8 4-8-4Zm0 4 8 4 8-4M2 15l8 4 8-4" />,
  compass: (
    <>
      <circle cx="10" cy="10" r="7.5" />
      <path d="m13.25 6.75-1.5 5-5 1.5 1.5-5 5-1.5Z" />
    </>
  ),
  terminal: (
    <>
      <rect x="2" y="3.5" width="16" height="13" rx="2" />
      <path d="m6 8 2.5 2L6 12m5 0h3" />
    </>
  ),
};

export type IconName = keyof typeof icons;

export default function Icon({
  name,
  size = 18,
  strokeWidth = 1.45,
}: {
  name: IconName;
  size?: number;
  strokeWidth?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name]}
    </svg>
  );
}

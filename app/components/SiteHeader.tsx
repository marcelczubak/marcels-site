import LinkText from "./LinkText";
import ThemeToggle from "./ThemeToggle";

export default function SiteHeader() {
  return (
    <header>
      <div className="mx-auto grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2 px-5 py-3.5 sm:px-16">
        <ThemeToggle />
        <nav
          aria-label="Quick links"
          className="flex flex-wrap items-center justify-end gap-x-3 sm:gap-x-6"
        >
          <LinkText type="contact" icon="down" />
          <LinkText type="resume" icon="arrow" />
        </nav>
      </div>
    </header>
  );
}

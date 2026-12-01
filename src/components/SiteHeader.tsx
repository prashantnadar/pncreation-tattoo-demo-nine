import { useState } from "react";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Gallery", "#gallery"],
  ["Interview", "#interview"],
  ["Journal", "#articles"],
  ["Contact", "#contact"],
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-black/5 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:min-h-[92px]">
        <a
          href="#home"
          className="shrink-0"
          aria-label="Void Tattoo home"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src="/images/logo.png"
            alt="Void Tattoo"
            className="h-12 w-auto object-contain sm:h-14"
          />
        </a>

        <button
          type="button"
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-black/10 lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="h-px w-5 bg-neutral-900" />
          <span className="h-px w-5 bg-neutral-900" />
        </button>

        <nav
          id="primary-navigation"
          aria-label="Main navigation"
          className={`${menuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-1 border-t border-black/5 bg-white px-6 py-5 shadow-xl lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="py-2 font-display text-sm font-medium uppercase tracking-[0.12em] text-neutral-800 transition hover:text-neutral-500"
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-2 inline-flex items-center justify-center border border-neutral-900 px-5 py-3 font-display text-xs uppercase tracking-[0.16em] transition hover:bg-neutral-900 hover:text-white lg:ml-2 lg:mt-0"
            onClick={() => setMenuOpen(false)}
          >
            Book a consultation
          </a>
        </nav>
      </div>
    </header>
  );
}

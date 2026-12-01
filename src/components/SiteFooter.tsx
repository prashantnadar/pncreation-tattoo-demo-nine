const footerLinks = [
  ["About", "#about"],
  ["Gallery", "#gallery"],
  ["Services", "#services"],
  ["Contact", "#contact"],
];

export default function SiteFooter() {
  return (
    <footer className="bg-neutral-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 sm:py-20 md:grid-cols-3">
        <div>
          <a href="#home" className="font-display text-2xl uppercase tracking-[0.16em]">
            Void Tattoo
          </a>
          <p className="mt-4 max-w-xs text-sm leading-7 text-white/55">
            Thoughtful custom tattooing, created with care and made to last.
          </p>
        </div>
        <div>
          <h2 className="font-display text-xs uppercase tracking-[0.2em] text-white/50">
            Explore
          </h2>
          <nav aria-label="Footer navigation" className="mt-5 grid grid-cols-2 gap-3">
            {footerLinks.map(([label, href]) => (
              <a key={href} href={href} className="text-sm text-white/80 transition hover:text-white">
                {label}
              </a>
            ))}
          </nav>
        </div>
        <div>
          <h2 className="font-display text-xs uppercase tracking-[0.2em] text-white/50">
            Get in touch
          </h2>
          <a
            className="mt-5 inline-block text-sm text-white/80 transition hover:text-white"
            href="mailto:contact@thevoidsir.com"
          >
            contact@thevoidsir.com
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-white/45 sm:px-8 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Void Tattoo. All rights reserved.</p>
          <a href="#home" className="transition hover:text-white">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from "react";
import { articles, galleryImages, services, testimonials } from "../data/siteContent";

function SectionTitle({
  eyebrow,
  children,
  light = false,
}: {
  eyebrow: string;
  children: string;
  light?: boolean;
}) {
  return (
    <div className="mb-12 max-w-2xl sm:mb-16">
      <p className={`mb-4 font-display text-xs uppercase tracking-[0.24em] ${light ? "text-white/60" : "text-neutral-500"}`}>
        {eyebrow}
      </p>
      <h2 className={`font-display text-4xl uppercase leading-[0.98] tracking-tight sm:text-6xl ${light ? "text-white" : "text-neutral-950"}`}>
        {children}
      </h2>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="hero-section relative flex min-h-[620px] scroll-mt-20 items-center bg-neutral-950 bg-cover bg-center sm:min-h-[700px] lg:min-h-[calc(100svh-92px)]"
    >
      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="ml-auto max-w-xl">
          <p className="mb-5 font-display text-xs uppercase tracking-[0.28em] text-white/70">
            Custom tattoo artist
          </p>
          <h1 className="font-editorial text-6xl leading-[0.92] text-white sm:text-8xl lg:text-9xl">
            I’m Void Sir.
          </h1>
          <p className="mt-7 max-w-lg text-base leading-8 text-white/80 sm:text-lg">
            Tattoos have their own unique power and magic. They not only beautify
            the body, but also the psyche.
          </p>
          <a className="button button-light mt-9" href="#about">
            Discover my story <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 font-display text-[10px] uppercase tracking-[0.24em] text-white/70 md:block"
      >
        Scroll to explore
      </a>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-white py-20 sm:py-28 lg:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <img
            src="/images/resource/about.png"
            alt="Tattoo artist Void Sir at work"
            className="mx-auto max-h-[690px] w-full max-w-xl object-contain object-bottom"
            loading="lazy"
          />
          <span className="absolute bottom-4 left-2 -z-0 font-display text-[10px] uppercase tracking-[0.24em] text-neutral-400 sm:bottom-8 sm:left-8">
            Art that stays with you
          </span>
        </div>
        <div>
          <SectionTitle eyebrow="A little about me">My story, in ink.</SectionTitle>
          <div className="max-w-xl space-y-5 text-base leading-8 text-neutral-600">
            <p>
              Every tattoo begins with a conversation. I’m drawn to the stories
              people carry and the small details that make a design feel like
              it belongs to only one person.
            </p>
            <p>
              From the first sketch to the final line, my approach is thoughtful,
              collaborative, and rooted in respect for the craft. Let’s create
              something meaningful together.
            </p>
          </div>
          <a className="button button-dark mt-8" href="#contact">
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  const [activeImage, setActiveImage] = useState<number | null>(null);

  useEffect(() => {
    if (activeImage === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveImage(null);
      if (event.key === "ArrowRight") setActiveImage((active) => (active === null ? 0 : (active + 1) % galleryImages.length));
      if (event.key === "ArrowLeft") setActiveImage((active) => (active === null ? 0 : (active - 1 + galleryImages.length) % galleryImages.length));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeImage]);

  return (
    <section id="gallery" className="scroll-mt-20 bg-[#f5f4f1] py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <SectionTitle eyebrow="Selected work">A collection of stories.</SectionTitle>
          <p className="mb-12 max-w-sm text-sm leading-7 text-neutral-600 sm:mb-16">
            A selection of custom pieces, each designed with care and made to
            feel entirely your own.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {galleryImages.map((image, index) => (
            <button
              key={image.src}
              type="button"
              className={`gallery-tile group relative block w-full overflow-hidden bg-neutral-200 text-left ${index % 3 === 1 ? "lg:mt-14" : ""}`}
              onClick={() => setActiveImage(index)}
              aria-label={`View portfolio image ${index + 1}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-black/0 transition group-hover:bg-black/15" />
            </button>
          ))}
        </div>
      </div>
      {activeImage !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Tattoo portfolio image viewer"
          onClick={() => setActiveImage(null)}
        >
          <button
            type="button"
            className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center text-3xl text-white"
            aria-label="Close image viewer"
            onClick={() => setActiveImage(null)}
          >
            ×
          </button>
          <button
            type="button"
            className="absolute left-3 top-1/2 p-3 text-3xl text-white sm:left-8"
            aria-label="Previous image"
            onClick={(event) => {
              event.stopPropagation();
              setActiveImage((active) => active === null ? 0 : (active - 1 + galleryImages.length) % galleryImages.length);
            }}
          >
            ‹
          </button>
          <img
            src={galleryImages[activeImage].src}
            alt={galleryImages[activeImage].alt}
            className="max-h-[85vh] max-w-[85vw] object-contain"
            onClick={(event) => event.stopPropagation()}
          />
          <button
            type="button"
            className="absolute right-3 top-1/2 p-3 text-3xl text-white sm:right-8"
            aria-label="Next image"
            onClick={(event) => {
              event.stopPropagation();
              setActiveImage((active) => active === null ? 0 : (active + 1) % galleryImages.length);
            }}
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}

export function Services() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-neutral-200 px-5 sm:grid-cols-2 sm:px-8 sm:divide-y-0 lg:grid-cols-4">
        {services.map((service, index) => (
          <article
            key={service.title}
            className="flex items-start gap-5 py-6 sm:border-b sm:border-neutral-200 sm:px-5 lg:border-b-0 lg:border-r lg:px-7 lg:py-3 first:lg:pl-0 last:lg:border-r-0"
          >
            <span className="font-editorial text-3xl text-neutral-300">0{index + 1}</span>
            <div>
              <h3 className="font-display text-lg uppercase tracking-wide text-neutral-900">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-neutral-500">{service.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const testimonial = testimonials[index];

  return (
    <section className="bg-neutral-950 py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <p className="mb-9 font-display text-xs uppercase tracking-[0.24em] text-white/50">
          Kind words
        </p>
        <div aria-live="polite">
          <blockquote className="font-editorial text-3xl leading-tight text-white sm:text-5xl lg:text-6xl">
            “{testimonial.quote}”
          </blockquote>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
            <p className="font-display text-sm uppercase tracking-[0.12em] text-white">
              {testimonial.author}
              <span className="ml-3 text-xs font-normal tracking-normal text-white/50">
                {testimonial.role}
              </span>
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                className="h-12 w-12 border border-white/30 text-xl text-white transition hover:bg-white hover:text-black"
                aria-label="Previous testimonial"
                onClick={() => setIndex((current) => (current - 1 + testimonials.length) % testimonials.length)}
              >
                ←
              </button>
              <button
                type="button"
                className="h-12 w-12 border border-white/30 text-xl text-white transition hover:bg-white hover:text-black"
                aria-label="Next testimonial"
                onClick={() => setIndex((current) => (current + 1) % testimonials.length)}
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Interview() {
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    if (!videoOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setVideoOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [videoOpen]);

  return (
    <>
      <section
        id="interview"
        className="interview-section relative scroll-mt-20 bg-neutral-900 bg-cover bg-center py-24 sm:py-36 lg:py-48"
      >
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <p className="mb-5 font-display text-xs uppercase tracking-[0.24em] text-white/60">
            A thought to take with you
          </p>
          <h2 className="max-w-3xl font-editorial text-4xl leading-tight text-white sm:text-6xl">
            “Consider what you desire. Your tattoo artist will never tell you
            what tattoo to have.”
          </h2>
          <button
            type="button"
            className="button button-light mt-9"
            onClick={() => setVideoOpen(true)}
          >
            <span aria-hidden="true">▶</span> Watch the interview
          </button>
        </div>
      </section>
      {videoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Artist interview video"
          onClick={() => setVideoOpen(false)}
        >
          <button
            type="button"
            className="absolute right-5 top-5 h-12 w-12 text-3xl text-white"
            aria-label="Close video"
            onClick={() => setVideoOpen(false)}
          >
            ×
          </button>
          <iframe
            className="aspect-video w-full max-w-5xl"
            src="https://www.youtube-nocookie.com/embed/W_tIumKa8VY?autoplay=1"
            title="Void Tattoo artist interview"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}

export function Journal() {
  return (
    <section id="articles" className="scroll-mt-20 bg-white py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="From the journal">Notes on the art.</SectionTitle>
        <div className="grid gap-8 md:grid-cols-3">
          {articles.map((article, index) => (
            <article key={article.title} className="group">
              <div className="overflow-hidden bg-neutral-100">
                <img
                  src={article.image}
                  alt={`Tattoo journal: ${article.title}`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <p className="mt-6 font-display text-xs uppercase tracking-[0.18em] text-neutral-500">
                Journal / 0{index + 1}
              </p>
              <h3 className="mt-3 max-w-sm font-editorial text-2xl leading-tight text-neutral-950 sm:text-3xl">
                {article.title}
              </h3>
              <time className="mt-4 block text-xs text-neutral-500" dateTime="2023-02-16">
                {article.date}
              </time>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 bg-[#f5f4f1] py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle eyebrow="Start a conversation">Tell me what you’re imagining.</SectionTitle>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <h3 className="font-display text-lg uppercase tracking-wide text-neutral-900">
              The studio
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-7 text-neutral-600">
              Every great piece starts with a good conversation. Reach out to
              discuss your idea, ask a question, or arrange a consultation.
            </p>
            <address className="mt-7 space-y-3 not-italic text-sm text-neutral-700">
              <a className="block transition hover:text-neutral-500" href="mailto:contact@thevoidsir.com">
                contact@thevoidsir.com
              </a>
              <a className="block transition hover:text-neutral-500" href="tel:+499330493943">
                +49 93 30493943
              </a>
            </address>
            <p className="mt-8 font-display text-xs uppercase tracking-[0.16em] text-neutral-500">
              By appointment
            </p>
          </div>
          <form
            className="grid gap-6"
            action="mailto:contact@thevoidsir.com"
            method="post"
            encType="text/plain"
          >
            <label className="form-field">
              <span>Your name</span>
              <input autoComplete="name" name="name" placeholder="How should I address you?" required />
            </label>
            <label className="form-field">
              <span>Email address</span>
              <input
                autoComplete="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="form-field">
              <span>Tell me about your idea</span>
              <textarea name="message" rows={4} placeholder="Placement, style, or anything else..." required />
            </label>
            <button type="submit" className="button button-dark justify-self-start">
              Send your enquiry <span aria-hidden="true">↗</span>
            </button>
            <p className="text-xs leading-5 text-neutral-500">
              This opens your email app with your message ready to send.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

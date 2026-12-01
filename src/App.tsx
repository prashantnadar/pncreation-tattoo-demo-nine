import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import {
  About,
  Contact,
  Gallery,
  Hero,
  Interview,
  Journal,
  Services,
  Testimonials,
} from "./components/Sections";

export default function App() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-50 bg-white p-3 text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <About />
        <Gallery />
        <div id="services" className="scroll-mt-20">
          <Services />
        </div>
        <Testimonials />
        <Interview />
        <Journal />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}

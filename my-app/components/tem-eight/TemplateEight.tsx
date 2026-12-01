import { FormEvent, useEffect, useRef, useState } from "react";

const asset = (name: string) => `/tem-eight/${name}`;

const navigation = [
  { label: "Our story", href: "#about" },
  { label: "The experience", href: "#services" },
  { label: "The menu", href: "#products" },
  { label: "Contact", href: "#contact" },
];

const offerings = [
  {
    number: "01",
    title: "A seat at our table",
    description: "Long lunches, late dinners, and plates made for passing around.",
    detail: "DINE IN",
  },
  {
    number: "02",
    title: "The whole table",
    description: "An intimate gathering shaped around the people you bring together.",
    detail: "PRIVATE DINING",
  },
  {
    number: "03",
    title: "A little further afield",
    description: "The same generous spirit, brought to your next celebration.",
    detail: "EVENTS & CATERING",
  },
];

const dishes = [
  {
    number: "01",
    name: "Rosso",
    description: "Slow tomato, sweet basil, handmade spaghetti.",
    image: "signature-rosso.webp",
    alt: "Handmade spaghetti with tomato and basil in a ceramic bowl",
  },
  {
    number: "02",
    name: "Verde",
    description: "Fresh basil pesto, ribbon pasta, Parmigiano.",
    image: "signature-verde.webp",
    alt: "Ribbon pasta with basil pesto and Parmigiano",
  },
  {
    number: "03",
    name: "Bosco",
    description: "Golden mushrooms, thyme, velvety rigatoni.",
    image: "signature-bosco.webp",
    alt: "Rigatoni with mushrooms and thyme",
  },
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M5 19 19 5M7 5h12v12" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M3 12h17m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function TemplateEight() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formStatus, setFormStatus] = useState("");

  useEffect(() => {
    const updateNav = () => setScrolled(window.scrollY > 64);
    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true });
    return () => window.removeEventListener("scroll", updateNav);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let active = true;
    let revert: (() => void) | undefined;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([gsapModule, triggerModule]) => {
        if (!active) return;
        const gsap = gsapModule.default;
        const ScrollTrigger = triggerModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
          gsap.from(".t8-hero-copy > *", {
            y: 35,
            autoAlpha: 0,
            duration: 1.05,
            stagger: 0.11,
            ease: "power3.out",
          });
          gsap.from(".t8-hero-art", {
            y: 85,
            rotation: 9,
            scale: 0.88,
            autoAlpha: 0,
            duration: 1.4,
            ease: "power3.out",
            delay: 0.15,
          });
          gsap.to(".t8-hero-art", {
            yPercent: 20,
            rotation: -7,
            ease: "none",
            scrollTrigger: {
              trigger: ".t8-hero",
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          });

          const tiles = gsap.utils.toArray<HTMLElement>(".t8-mosaic-tile");
          gsap.fromTo(
            tiles,
            {
              x: (index) => ((index % 10) - 4.5) * 19,
              y: (index) => (Math.floor(index / 10) - 4.5) * 17,
              rotation: (index) => (index % 2 === 0 ? -1 : 1) * (8 + (index % 6) * 2),
              scale: 0.68,
              autoAlpha: 0,
            },
            {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              autoAlpha: 1,
              ease: "power2.out",
              stagger: { amount: 0.55, from: "random" },
              scrollTrigger: {
                trigger: ".t8-story-intro",
                start: "top 72%",
                end: "bottom 38%",
                scrub: 1.15,
              },
            },
          );

          gsap.utils.toArray<HTMLElement>("[data-t8-reveal]").forEach((element) => {
            gsap.from(element, {
              y: 46,
              autoAlpha: 0,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 87%",
                toggleActions: "play none none none",
              },
            });
          });

          gsap.utils.toArray<HTMLElement>("[data-t8-parallax]").forEach((element) => {
            gsap.fromTo(
              element,
              { yPercent: -7 },
              {
                yPercent: 7,
                ease: "none",
                scrollTrigger: {
                  trigger: element.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1,
                },
              },
            );
          });
        }, root);
        revert = () => context.revert();
      },
    );

    return () => {
      active = false;
      revert?.();
    };
  }, []);

  function handleContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`A note for SAVO from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nReply to: ${email}`);
    window.location.href = `mailto:hello@example.com?subject=${subject}&body=${body}`;
    setFormStatus("Your email app will open with your message ready to send.");
  }

  return (
    <div className="t8" ref={rootRef}>
      <a className="t8-skip" href="#main">Skip to content</a>
      <header className={`t8-nav${scrolled ? " is-scrolled" : ""}`}>
        <a className="t8-brand" href="#home" aria-label="SAVO, back to top" onClick={() => setMenuOpen(false)}>
          <span>SAVO</span>
          <small>PASTA ATELIER</small>
        </a>
        <nav className={menuOpen ? "is-open" : ""} id="t8-navigation" aria-label="Main navigation">
          {navigation.map((item) => (
            <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="t8-nav-cta" href="#contact">Let&apos;s talk <ArrowIcon diagonal /></a>
        <button
          className="t8-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-controls="t8-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </header>

      <main id="main">
        <section className="t8-hero" id="home" aria-labelledby="t8-hero-title">
          <div className="t8-hero-grain" />
          <div className="t8-hero-inner">
            <div className="t8-hero-copy">
              <p className="t8-eyebrow"><span className="t8-rule" /> HANDMADE, HEART FIRST</p>
              <h1 id="t8-hero-title">Pasta with<br />a little <em>drama.</em></h1>
              <p className="t8-hero-description">Twirl slowly. Stay awhile. Every plate starts with good ingredients and ends with a better story.</p>
              <a className="t8-pill t8-pill-light" href="#products">Discover the menu <ArrowIcon /></a>
            </div>
            <div className="t8-hero-art">
              <span className="t8-art-orbit" aria-hidden="true" />
              <img src={asset("hero-fork.webp")} alt="A fork holding a twirl of tomato spaghetti and basil" fetchPriority="high" />
            </div>
            <div className="t8-hero-side">THE GOOD PART IS IN THE MAKING <span>—</span> EST. WITH FEELING</div>
          </div>
          <div className="t8-hero-bottom">
            <p>Good food takes its time.</p>
            <span>SCROLL TO EXPLORE <span className="t8-scroll-line" /></span>
            <span>01 / 05</span>
          </div>
        </section>

        <section className="t8-story-intro" aria-labelledby="t8-story-title">
          <div className="t8-section-shell t8-story-layout">
            <div className="t8-story-copy" data-t8-reveal>
              <p className="t8-kicker">01 <span /> THE FIRST BITE</p>
              <h2 id="t8-story-title">Made for the<br /><em>moment.</em></h2>
              <p>There is a kind of magic in a meal that makes everyone stop talking for a second. We make those moments from scratch.</p>
              <a className="t8-text-link" href="#about">Our story <ArrowIcon diagonal /></a>
            </div>
            <div className="t8-mosaic-frame" aria-label="A plate of tomato pasta assembling from 100 image pieces" role="img">
              <div className="t8-mosaic-grid" aria-hidden="true">
                {Array.from({ length: 100 }, (_, index) => (
                  <img
                    className="t8-mosaic-tile"
                    src={asset(`pieces/piece-${String(index).padStart(2, "0")}.webp`)}
                    alt=""
                    loading="lazy"
                    key={index}
                  />
                ))}
              </div>
              <span className="t8-mosaic-caption">A LITTLE OUT OF EVERYTHING. A LOT OF SOMETHING GOOD.</span>
            </div>
          </div>
        </section>

        <section className="t8-about" id="about" aria-labelledby="t8-about-title">
          <div className="t8-about-image">
            <img src={asset("ingredients.webp")} alt="Raw pasta, tomatoes and fresh basil on a red worktop" loading="lazy" data-t8-parallax />
            <span className="t8-image-stamp">FROM THE FIRST INGREDIENT</span>
          </div>
          <div className="t8-about-copy" data-t8-reveal>
            <p className="t8-kicker">02 <span /> THE WAY WE MAKE IT</p>
            <h2 id="t8-about-title">Nothing rushed.<br /><em>Nothing ordinary.</em></h2>
            <p>Flour on the table. Tomatoes at their best. A recipe remembered by hand, not read from a page. That is where every SAVO plate begins.</p>
            <div className="t8-about-values">
              <div><span>01</span><strong>Made by hand</strong></div>
              <div><span>02</span><strong>Led by the season</strong></div>
              <div><span>03</span><strong>Shared with everyone</strong></div>
            </div>
          </div>
        </section>

        <section className="t8-services" id="services" aria-labelledby="t8-services-title">
          <div className="t8-section-shell">
            <div className="t8-section-heading" data-t8-reveal>
              <p className="t8-kicker">03 <span /> GATHER ROUND</p>
              <h2 id="t8-services-title">A place for<br /><em>every kind of together.</em></h2>
              <p>Whether it is two seats or the entire room, we make it feel like your table.</p>
            </div>
            <div className="t8-offering-list">
              {offerings.map((offering) => (
                <div className="t8-offering" key={offering.number} data-t8-reveal>
                  <span className="t8-offering-number">{offering.number}</span>
                  <div><h3>{offering.title}</h3><p>{offering.description}</p></div>
                  <span className="t8-offering-detail">{offering.detail}</span>
                  <ArrowIcon diagonal />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="t8-products" id="products" aria-labelledby="t8-products-title">
          <div className="t8-section-shell">
            <div className="t8-products-heading" data-t8-reveal>
              <div><p className="t8-kicker">04 <span /> THE GOOD STUFF</p><h2 id="t8-products-title">Meet the <em>plates.</em></h2></div>
              <p>Three ways into our world. Each one worth slowing down for.</p>
            </div>
            <div className="t8-product-grid">
              {dishes.map((dish) => (
                <article className="t8-product-card" key={dish.number} data-t8-reveal>
                  <div className="t8-product-image"><img src={asset(dish.image)} alt={dish.alt} loading="lazy" /></div>
                  <div className="t8-product-meta"><span>{dish.number} / SIGNATURE PLATE</span><ArrowIcon diagonal /></div>
                  <h3>{dish.name}</h3>
                  <p>{dish.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="t8-cta" aria-labelledby="t8-cta-title">
          <div className="t8-cta-circle" aria-hidden="true" />
          <div className="t8-section-shell t8-cta-inner" data-t8-reveal>
            <p className="t8-kicker">THE TABLE IS SET</p>
            <h2 id="t8-cta-title">Come hungry.<br /><em>Leave with a story.</em></h2>
            <a className="t8-pill t8-pill-light" href="#contact">Get in touch <ArrowIcon /></a>
          </div>
        </section>

        <section className="t8-contact" id="contact" aria-labelledby="t8-contact-title">
          <div className="t8-section-shell t8-contact-layout">
            <div data-t8-reveal>
              <p className="t8-kicker">05 <span /> SAY HELLO</p>
              <h2 id="t8-contact-title">Let&apos;s make<br /><em>something happen.</em></h2>
              <p className="t8-contact-intro">A dinner, a gathering, or simply a good question. Tell us what you have in mind.</p>
              <p className="t8-contact-note">Every great table starts with a conversation.</p>
            </div>
            <form className="t8-contact-form" onSubmit={handleContact} data-t8-reveal>
              <label htmlFor="t8-name">Your name</label>
              <input id="t8-name" name="name" type="text" autoComplete="name" required placeholder="How should we call you?" />
              <label htmlFor="t8-email">Email address</label>
              <input id="t8-email" name="email" type="email" autoComplete="email" required placeholder="Where can we reply?" />
              <label htmlFor="t8-message">What are you thinking?</label>
              <textarea id="t8-message" name="message" rows={4} required placeholder="Tell us about your plans..." />
              <button className="t8-pill t8-pill-dark" type="submit">Start the conversation <ArrowIcon /></button>
              <p className="t8-form-status" role="status">{formStatus}</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="t8-footer">
        <div className="t8-section-shell">
          <div className="t8-footer-top"><span>GOOD THINGS ARE BETTER SHARED.</span><a href="#home">BACK TO TOP ↑</a></div>
          <div className="t8-footer-main"><p>SAVO</p><span>PASTA ATELIER<br />MADE WITH FEELING.</span></div>
          <div className="t8-footer-bottom"><span>© {new Date().getFullYear()} SAVO</span><nav aria-label="Footer navigation">{navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}</nav><span>THE ART OF THE TWIRL</span></div>
        </div>
      </footer>
    </div>
  );
}

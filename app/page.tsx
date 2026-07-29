"use client";

import { useEffect, useMemo, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { SiTiktok } from "react-icons/si";

type Language = "pt" | "en";
type Localized = Record<Language, string>;
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const asset = (path: string) => `${BASE_PATH}${path}`;

type Tour = {
  number: string;
  duration: string;
  price: string;
  title: Localized;
  description: Localized;
  image: string;
  bookingUrl: string;
  external: boolean;
};

const LINKS = {
  phone: "tel:+351912338985",
  email: "mailto:ardabuggytour@outlook.pt",
  tiktok: "https://www.tiktok.com/@ardabuggytour",
  maps: "https://maps.app.goo.gl/duqg1UMjXRgDfdNu7",
  getYourGuide:
    "https://www.getyourguide.com/castelo-de-paiva-l191873/castelo-de-paiva-passeio-de-buggy-todo-o-terreno-pelo-rio-arda-t1337695/?utm_medium=sharing&utm_campaign=activity_details_android",
  whatsapp:
    "https://wa.me/351912338985?text=Ol%C3%A1%21%20Gostaria%20de%20reservar%20a%20Aventura%20Completa%20de%202h%20da%20ArdaBuggyTour.",
  riverTour:
    "https://www.getyourguide.com/castelo-de-paiva-l191873/castelo-de-paiva-arda-river-off-road-buggy-tour-t1337695/",
  mountainTour:
    "https://www.getyourguide.com/castelo-de-paiva-l191873/castelo-de-paiva-sao-domingos-mountain-mines-buggy-tour-t1339354/",
} as const;

const TOURS: Tour[] = [
  {
    number: "01",
    duration: "1H",
    price: "95 €",
    title: { pt: "Rio Arda Off-Road", en: "Arda River Off-Road" },
    description: {
      pt: "Trilhos junto ao Arda, vegetação cerrada e o primeiro sabor da condução todo-o-terreno.",
      en: "Riverside trails, dense forest and your first taste of real off-road driving.",
    },
    image: "/images/river-close.jpg",
    bookingUrl: LINKS.riverTour,
    external: true,
  },
  {
    number: "02",
    duration: "1H30",
    price: "135 €",
    title: {
      pt: "Serra e Minas de São Domingos",
      en: "São Domingos Mountain & Mines",
    },
    description: {
      pt: "Subidas de montanha, antigas paisagens mineiras e vistas que abrem sobre o vale.",
      en: "Mountain climbs, old mining landscapes and wide-open views across the valley.",
    },
    image: "/images/douro-view.jpg",
    bookingUrl: LINKS.mountainTour,
    external: true,
  },
  {
    number: "03",
    duration: "2H",
    price: "175 €",
    title: { pt: "Aventura Completa", en: "The Complete Adventure" },
    description: {
      pt: "Mais tempo, mais terreno e a experiência integral entre floresta, serra e miradouros.",
      en: "More time, more terrain and the full experience across forest, mountain and viewpoints.",
    },
    image: "/images/mud-action.jpg",
    bookingUrl: LINKS.whatsapp,
    external: true,
  },
];

const GALLERY = [
  {
    src: "/images/hero.jpg",
    alt: {
      pt: "Buggy vermelho num trilho de montanha com vista sobre o vale",
      en: "Red buggy on a mountain trail overlooking the valley",
    },
  },
  {
    src: "/images/mud-action.jpg",
    alt: {
      pt: "Buggy a atravessar um trilho enlameado na floresta",
      en: "Buggy crossing a muddy trail in the forest",
    },
  },
  {
    src: "/images/douro-view.jpg",
    alt: {
      pt: "Buggy num miradouro sobre o rio Douro",
      en: "Buggy at a viewpoint overlooking the Douro river",
    },
  },
  {
    src: "/images/swing.jpg",
    alt: {
      pt: "Buggy junto ao Baloiço da Lagoa do Fojo",
      en: "Buggy by the Lagoa do Fojo swing",
    },
  },
  {
    src: "/images/forest-river.jpg",
    alt: {
      pt: "Buggy entre árvores junto ao rio",
      en: "Buggy among trees beside the river",
    },
  },
  {
    src: "/images/deep-forest.jpg",
    alt: {
      pt: "Buggy ao fundo de um trilho profundo na floresta",
      en: "Buggy deep inside a forest trail",
    },
  },
];

const COPY = {
  pt: {
    nav: {
      experience: "Experiência",
      tours: "Passeios",
      gallery: "Galeria",
      included: "Incluído",
      reviews: "Avaliações",
      location: "Localização",
      contacts: "Contactos",
    },
    reserve: "Reservar",
    menu: "Abrir menu",
    closeMenu: "Fechar menu",
    kicker: "Castelo de Paiva · Portugal",
    heroLine1: "A natureza",
    heroLine2: "não tem",
    heroAccent: "travões.",
    heroText:
      "Toma o volante de um buggy 4x4 e entra nos trilhos mais intensos entre o Rio Arda, a serra e o Douro.",
    explore: "Explorar passeios",
    licensed: "Atividade licenciada no RNAAT",
    localGuide: "Guia local",
    fourByFour: "Buggy 4x4",
    private: "Experiência guiada",
    experienceEyebrow: "Isto não é um passeio normal",
    experienceTitle: "É pó. É lama. É liberdade.",
    experienceText:
      "Deixa a estrada para trás. A ArdaBuggyTour leva-te por caminhos florestais, subidas de serra e miradouros onde o Douro parece não ter fim — sempre acompanhado por um guia profissional local.",
    statTerrain: "todo-o-terreno",
    statPeople: "lugares por buggy",
    statViews: "paisagens épicas",
    toursEyebrow: "Escolhe o teu nível",
    toursTitle: "Três formas de sair do asfalto.",
    toursText:
      "Os preços apresentados correspondem a cada buggy. Escolhe a duração e prepara-te para acelerar.",
    book: "Reservar agora",
    perBuggy: "por buggy",
    galleryEyebrow: "No terreno",
    galleryTitle: "A aventura fala por si.",
    openImage: "Ampliar fotografia",
    closeImage: "Fechar fotografia",
    includedEyebrow: "Só tens de aparecer",
    includedTitle: "Nós tratamos do resto.",
    included: "Está incluído",
    notIncluded: "Não está incluído",
    includedItems: [
      "Guia profissional local",
      "Buggy 4x4 todo-o-terreno",
      "Óculos de proteção",
      "Combustível",
      "Seguro",
    ],
    excludedItems: [
      "Comida e água",
      "Transporte até ao ponto de encontro",
    ],
    note: "Vem preparado para o terreno: roupa confortável e espírito de aventura.",
    reviewsEyebrow: "Reservas verificadas",
    reviewsTitle: "Quem experimenta quer voltar.",
    reviewOne:
      "Um guia no topo, sensações incríveis. Vamos voltar para uma excursão mais longa — recomendo!",
    reviewTwo:
      "Foi exatamente como imaginámos e desejámos. Muito obrigado, Carlos! Tudo foi organizado com antecedência.",
    france: "Richalet · França",
    germany: "Viajante GetYourGuide · Alemanha",
    verified: "Reserva verificada",
    seeGetYourGuide: "Ver no GetYourGuide",
    locationEyebrow: "Ponto de partida",
    locationTitle: "A aventura começa na Raiva.",
    meeting: "Ponto de encontro",
    address: "Largo da Estação, Raiva\nCastelo de Paiva, Portugal",
    directions: "Abrir no Google Maps",
    noPickup: "Não realizamos recolha de clientes. O encontro é diretamente neste local.",
    finalKicker: "O trilho está à tua espera",
    finalTitle: "Pronto para levantar pó?",
    finalText:
      "Escolhe o teu passeio e reserva já. Para a aventura de 2 horas ou qualquer dúvida, fala diretamente connosco.",
    whatsapp: "Falar no WhatsApp",
    footerTagline: "Aventura off-road em Castelo de Paiva.",
    contacts: "Contactos",
    follow: "Segue a aventura",
    rights: "Todos os direitos reservados.",
    mobileCta: "Reservar aventura",
  },
  en: {
    nav: {
      experience: "Experience",
      tours: "Tours",
      gallery: "Gallery",
      included: "Included",
      reviews: "Reviews",
      location: "Location",
      contacts: "Contact",
    },
    reserve: "Book now",
    menu: "Open menu",
    closeMenu: "Close menu",
    kicker: "Castelo de Paiva · Portugal",
    heroLine1: "Nature",
    heroLine2: "has no",
    heroAccent: "brakes.",
    heroText:
      "Take the wheel of a 4x4 buggy and hit the wildest trails between the Arda River, the mountains and the Douro.",
    explore: "Explore tours",
    licensed: "RNAAT licensed activity",
    localGuide: "Local guide",
    fourByFour: "4x4 buggy",
    private: "Guided experience",
    experienceEyebrow: "This is no ordinary tour",
    experienceTitle: "Dust. Mud. Freedom.",
    experienceText:
      "Leave the road behind. ArdaBuggyTour takes you through forest tracks, mountain climbs and viewpoints where the Douro seems endless — always accompanied by a professional local guide.",
    statTerrain: "off-road",
    statPeople: "seats per buggy",
    statViews: "epic landscapes",
    toursEyebrow: "Choose your level",
    toursTitle: "Three ways to leave the asphalt.",
    toursText:
      "Prices shown are per buggy. Choose your duration and get ready to accelerate.",
    book: "Book now",
    perBuggy: "per buggy",
    galleryEyebrow: "Out there",
    galleryTitle: "The adventure speaks for itself.",
    openImage: "Enlarge photo",
    closeImage: "Close photo",
    includedEyebrow: "Just show up",
    includedTitle: "We handle the rest.",
    included: "What’s included",
    notIncluded: "Not included",
    includedItems: [
      "Professional local guide",
      "4x4 off-road buggy",
      "Protective goggles",
      "Fuel",
      "Insurance",
    ],
    excludedItems: ["Food and water", "Transport to the meeting point"],
    note: "Come ready for the terrain: comfortable clothes and an adventurous spirit.",
    reviewsEyebrow: "Verified bookings",
    reviewsTitle: "Once you try it, you’ll want to return.",
    reviewOne:
      "A brilliant guide and incredible sensations. We’re coming back for a longer tour — highly recommended!",
    reviewTwo:
      "It was exactly as we imagined and hoped. Thank you so much, Carlos! Everything was organised in advance.",
    france: "Richalet · France",
    germany: "GetYourGuide traveller · Germany",
    verified: "Verified booking",
    seeGetYourGuide: "View on GetYourGuide",
    locationEyebrow: "Starting point",
    locationTitle: "The adventure starts in Raiva.",
    meeting: "Meeting point",
    address: "Largo da Estação, Raiva\nCastelo de Paiva, Portugal",
    directions: "Open in Google Maps",
    noPickup: "We do not provide pickup. Meet us directly at this location.",
    finalKicker: "The trail is waiting",
    finalTitle: "Ready to raise some dust?",
    finalText:
      "Choose your tour and book today. For the 2-hour adventure or any questions, speak directly with us.",
    whatsapp: "Chat on WhatsApp",
    footerTagline: "Off-road adventure in Castelo de Paiva.",
    contacts: "Contact",
    follow: "Follow the adventure",
    rights: "All rights reserved.",
    mobileCta: "Book adventure",
  },
} as const;

function Arrow() {
  return <FiArrowUpRight className="external-arrow" aria-hidden="true" />;
}

function GetYourGuideIcon() {
  return (
    <span
      className="getyourguide-icon"
      style={{ backgroundImage: `url("${asset("/images/getyourguide.svg")}")` }}
      aria-hidden="true"
    />
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("pt");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const copy = COPY[language];
  const year = useMemo(() => new Date().getFullYear(), []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if (activeImage === null) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveImage(null);
    };
    document.addEventListener("keydown", close);
    document.body.classList.add("no-scroll");
    return () => {
      document.removeEventListener("keydown", close);
      document.body.classList.remove("no-scroll");
    };
  }, [activeImage]);

  const navItems = [
    ["experience", copy.nav.experience],
    ["tours", copy.nav.tours],
    ["gallery", copy.nav.gallery],
    ["included", copy.nav.included],
    ["reviews", copy.nav.reviews],
    ["location", copy.nav.location],
    ["contacts", copy.nav.contacts],
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="ArdaBuggyTour — início">
          <img src={asset("/images/logo.png")} alt="ArdaBuggyTour" />
        </a>

        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Principal">
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="language-switch" aria-label="Language">
            <button
              className={language === "pt" ? "active" : ""}
              onClick={() => setLanguage("pt")}
              aria-pressed={language === "pt"}
            >
              PT
            </button>
            <span>/</span>
            <button
              className={language === "en" ? "active" : ""}
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
            >
              EN
            </button>
          </div>
          <a className="button button-small header-cta" href="#tours">
            {copy.reserve}
          </a>
          <button
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? copy.closeMenu : copy.menu}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <section className="hero" id="top">
        <img
          className="hero-image"
          src={asset("/images/hero.jpg")}
          alt=""
          aria-hidden="true"
        />
        <div className="hero-grain" />
        <div className="hero-content shell">
          <p className="eyebrow hero-kicker">
            <span />
            {copy.kicker}
          </p>
          <h1>
            {copy.heroLine1}
            <br />
            {copy.heroLine2} <em>{copy.heroAccent}</em>
          </h1>
          <p className="hero-text">{copy.heroText}</p>
          <div className="hero-buttons">
            <a className="button" href="#tours">
              {copy.explore} <Arrow />
            </a>
            <a
              className="button button-ghost"
              href={LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp <Arrow />
            </a>
          </div>
        </div>
        <div className="hero-bottom">
          <div className="hero-facts shell">
            <span>{copy.licensed}</span>
            <span>{copy.localGuide}</span>
            <span>{copy.fourByFour}</span>
            <span>{copy.private}</span>
          </div>
        </div>
      </section>

      <section className="experience section" id="experience">
        <div className="shell experience-grid">
          <div className="section-heading">
            <p className="eyebrow">{copy.experienceEyebrow}</p>
            <h2>{copy.experienceTitle}</h2>
          </div>
          <div className="experience-copy">
            <p>{copy.experienceText}</p>
            <div className="stats">
              <div>
                <strong>100%</strong>
                <span>{copy.statTerrain}</span>
              </div>
              <div>
                <strong>4</strong>
                <span>{copy.statPeople}</span>
              </div>
              <div>
                <strong>∞</strong>
                <span>{copy.statViews}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="tours section" id="tours">
        <div className="shell">
          <div className="section-heading heading-row">
            <div>
              <p className="eyebrow">{copy.toursEyebrow}</p>
              <h2>{copy.toursTitle}</h2>
            </div>
            <p>{copy.toursText}</p>
          </div>

          <div className="tour-grid">
            {TOURS.map((tour) => (
              <article className="tour-card" key={tour.number}>
                <div className="tour-image-wrap">
                  <img src={asset(tour.image)} alt="" />
                  <span className="tour-number">{tour.number}</span>
                  <span className="tour-duration">{tour.duration}</span>
                </div>
                <div className="tour-body">
                  <h3>{tour.title[language]}</h3>
                  <p>{tour.description[language]}</p>
                  <div className="tour-footer">
                    <div className="price">
                      <strong>{tour.price}</strong>
                      <span>{copy.perBuggy}</span>
                    </div>
                    <a
                      className="circle-link"
                      href={tour.bookingUrl}
                      target={tour.external ? "_blank" : undefined}
                      rel={tour.external ? "noopener noreferrer" : undefined}
                      aria-label={`${copy.book}: ${tour.title[language]}`}
                    >
                      <Arrow />
                    </a>
                  </div>
                  <a
                    className="tour-book-label"
                    href={tour.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {copy.book} <Arrow />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="gallery section" id="gallery">
        <div className="shell">
          <div className="section-heading heading-row">
            <div>
              <p className="eyebrow">{copy.galleryEyebrow}</p>
              <h2>{copy.galleryTitle}</h2>
            </div>
            <span className="gallery-count">06 / 06</span>
          </div>
          <div className="gallery-grid">
            {GALLERY.map((photo, index) => (
              <button
                className={`gallery-item gallery-item-${index + 1}`}
                key={photo.src}
                onClick={() => setActiveImage(index)}
                aria-label={`${copy.openImage}: ${photo.alt[language]}`}
              >
                <img src={asset(photo.src)} alt={photo.alt[language]} loading="lazy" />
                <span aria-hidden="true">+</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="included section" id="included">
        <div className="shell">
          <div className="included-panel">
            <div className="included-title">
              <p className="eyebrow">{copy.includedEyebrow}</p>
              <h2>{copy.includedTitle}</h2>
              <p>{copy.note}</p>
            </div>
            <div className="checklist">
              <h3>{copy.included}</h3>
              <ul>
                {copy.includedItems.map((item) => (
                  <li key={item}>
                    <span aria-hidden="true">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="checklist excluded">
              <h3>{copy.notIncluded}</h3>
              <ul>
                {copy.excludedItems.map((item) => (
                  <li key={item}>
                    <span aria-hidden="true">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="reviews section" id="reviews">
        <div className="shell reviews-grid">
          <div className="section-heading">
            <p className="eyebrow">{copy.reviewsEyebrow}</p>
            <h2>{copy.reviewsTitle}</h2>
            <a
              className="text-link"
              href={LINKS.getYourGuide}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.seeGetYourGuide} <Arrow />
            </a>
          </div>
          <div className="review-list">
            <article className="review-card">
              <div className="stars" aria-label="5 estrelas">
                ★★★★★
              </div>
              <blockquote>“{copy.reviewOne}”</blockquote>
              <div className="review-author">
                <strong>{copy.france}</strong>
                <span>{copy.verified} · 09.07.2026</span>
              </div>
            </article>
            <article className="review-card review-card-dark">
              <div className="stars" aria-label="5 estrelas">
                ★★★★★
              </div>
              <blockquote>“{copy.reviewTwo}”</blockquote>
              <div className="review-author">
                <strong>{copy.germany}</strong>
                <span>{copy.verified} · 09.06.2026</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="location section" id="location">
        <div className="location-photo">
          <img src={asset("/images/forest-river.jpg")} alt="" loading="lazy" />
        </div>
        <div className="location-content">
          <p className="eyebrow">{copy.locationEyebrow}</p>
          <h2>{copy.locationTitle}</h2>
          <div className="location-address">
            <span className="location-pin" aria-hidden="true">●</span>
            <div>
              <strong>{copy.meeting}</strong>
              <address>{copy.address}</address>
            </div>
          </div>
          <p className="location-note">{copy.noPickup}</p>
          <a
            className="button"
            href={LINKS.maps}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.directions} <Arrow />
          </a>
        </div>
      </section>

      <section className="final-cta" id="contacts">
        <img src={asset("/images/deep-forest.jpg")} alt="" aria-hidden="true" />
        <div className="final-cta-overlay" />
        <div className="shell final-cta-content">
          <p className="eyebrow">{copy.finalKicker}</p>
          <h2>{copy.finalTitle}</h2>
          <p>{copy.finalText}</p>
          <a
            className="button"
            href={LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.whatsapp} <Arrow />
          </a>
        </div>
      </section>

      <footer className="footer">
        <div className="shell footer-grid">
          <div className="footer-brand">
            <img src={asset("/images/logo.png")} alt="ArdaBuggyTour" />
            <p>{copy.footerTagline}</p>
          </div>
          <div>
            <h3>{copy.contacts}</h3>
            <a href={LINKS.phone}>+351 912 338 985</a>
            <a href={LINKS.email}>ardabuggytour@outlook.pt</a>
          </div>
          <div>
            <h3>{copy.follow}</h3>
            <a
              className="social-link"
              href={LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiTiktok className="social-brand-icon" aria-hidden="true" />
              <span className="social-label">TikTok</span>
              <Arrow />
            </a>
            <a
              className="social-link"
              href={LINKS.getYourGuide}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GetYourGuideIcon />
              <span className="social-label">GetYourGuide</span>
              <Arrow />
            </a>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>© {year} ArdaBuggyTour. {copy.rights}</span>
          <span>Castelo de Paiva · Portugal</span>
        </div>
      </footer>

      <a
        className="mobile-booking"
        href={LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
      >
        {copy.mobileCta} <Arrow />
      </a>

      {activeImage !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={GALLERY[activeImage].alt[language]}
          onClick={() => setActiveImage(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setActiveImage(null)}
            aria-label={copy.closeImage}
            autoFocus
          >
            ×
          </button>
          <img
            src={asset(GALLERY[activeImage].src)}
            alt={GALLERY[activeImage].alt[language]}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}

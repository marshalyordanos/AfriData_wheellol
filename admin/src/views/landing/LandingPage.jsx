import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Mail, Phone as PhoneIcon, Plus } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";
import logoOnDark from "../../assets/LogoOrange.png";
import BrandMark from "./BrandMark";
import { FEATURED_CARS } from "./featuredCars";
import { LANGUAGES } from "./content";
import { useLandingLanguage } from "./useLandingLanguage";
import "./landing.css";

/* The Wheellol app, for renters and owners alike, on Android and iPhone. */
const APP_STORE_URL = "https://apps.apple.com/us/app/wheellol/id6796023671";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.marshalyordanos32.AfriCar3";

/* Social accounts: paste each profile URL here. An icon only appears in
   the footer once its URL is filled in. */
const SOCIAL_LINKS = [
  { name: "TikTok", url: "https://www.tiktok.com/@wheelolcarrentals", Icon: FaTiktok },
  { name: "Instagram", url: "", Icon: FaInstagram },
  { name: "Facebook", url: "https://www.facebook.com/profile.php?id=61597292694498", Icon: FaFacebookF },
];

/* Customer support. */
const SUPPORT_EMAIL = "wheelolcarrentals@gmail.com";
const SUPPORT_PHONES = [
  { label: "+251 945 652 222", tel: "+251945652222" },
  { label: "+251 947 171 841", tel: "+251947171841" },
];

/* Google's official "Get it on Google Play" badge (trimmed of its
   transparent padding) and Apple's official "Download on the App Store" badge. */
const StoreBadges = ({ t, className = "" }) => (
  <div className={`wl-badges ${className}`}>
    <a href={PLAY_STORE_URL} target="_blank" rel="noreferrer" aria-label={t.badges.play}>
      <img src="/landing/badges/google-play.png" alt="Get it on Google Play" />
    </a>
    <a href={APP_STORE_URL} target="_blank" rel="noreferrer" aria-label={t.badges.apple}>
      <img src="/landing/badges/app-store.svg" alt="Download on the App Store" />
    </a>
  </div>
);

const SocialLinks = ({ className = "" }) => {
  const socials = SOCIAL_LINKS.filter((x) => x.url);
  if (!socials.length) return null;
  return (
    <div className={`wl-social ${className}`}>
      {socials.map(({ name, url, Icon }) => (
        <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={`Wheellol on ${name}`} title={name}>
          <Icon size={16} aria-hidden />
        </a>
      ))}
    </div>
  );
};

const ContactLinks = () => (
  <>
    {SUPPORT_PHONES.map(({ label, tel }) => (
      <a key={tel} href={`tel:${tel}`}>
        <PhoneIcon size={16} aria-hidden />
        {label}
      </a>
    ))}
    <a href={`mailto:${SUPPORT_EMAIL}`}>
      <Mail size={16} aria-hidden />
      {SUPPORT_EMAIL}
    </a>
  </>
);

const Phone = ({ src, alt, className = "" }) => (
  <div className={`wl-phone ${className}`}>
    <img src={src} alt={alt} />
  </div>
);

/* A title written as an array, one entry per line. */
const Lines = ({ lines }) =>
  lines.map((line, i) => (
    <React.Fragment key={line}>
      {i > 0 && <br />}
      {line}
    </React.Fragment>
  ));

const LanguageSwitch = ({ lang, onChange, label }) => (
  <div className="wl-lang" role="group" aria-label={label}>
    {LANGUAGES.map((l) => (
      <button
        key={l.code}
        type="button"
        lang={l.code}
        aria-label={l.name}
        aria-pressed={lang === l.code}
        onClick={() => onChange(l.code)}
      >
        {l.label}
      </button>
    ))}
  </div>
);

const CarCard = ({ car, t }) => (
  <li className="wl-car">
    <a href="#get-app">
      <div className="wl-car-photo">
        <img src={car.photo} alt="" loading="lazy" />
        <span className="wl-car-type">{t.cars.items[car.id].type}</span>
      </div>
      <div className="wl-car-body">
        <h3>
          {car.make} {car.model}
        </h3>
        <p className="wl-car-meta">{t.cars.items[car.id].text}</p>
        <div className="wl-car-foot">
          <span className="wl-car-cta">
            {t.cars.cta} <ArrowRight size={15} aria-hidden />
          </span>
        </div>
      </div>
    </a>
  </li>
);

const LandingPage = () => {
  const { lang, chooseLanguage, t } = useLandingLanguage();

  return (
    <div className="wl" lang={lang}>
      {/* ---------------- Hero (car owners) ---------------- */}
      <header className="wl-hero">
        <BrandMark className="wl-hero-mark" />

        <nav className="wl-nav wl-wrap" aria-label={t.nav.label}>
          <Link to="/" className="wl-logo" aria-label={t.nav.home}>
            <img src={logoOnDark} alt="" />
          </Link>
          <div className="wl-nav-links">
            <a href="#how">{t.nav.how}</a>
            <a href="#owners">{t.nav.owners}</a>
            <a href="#papers">{t.nav.papers}</a>
            <a href="#rent">{t.nav.rent}</a>
          </div>
          <div className="wl-nav-end">
            <SocialLinks className="wl-social-nav" />
            <LanguageSwitch lang={lang} onChange={chooseLanguage} label={t.nav.language} />
            <a className="wl-btn wl-btn-primary wl-btn-sm wl-nav-cta" href="#get-app">
              {t.nav.cta}
            </a>
          </div>
        </nav>

        <div className="wl-hero-grid wl-wrap">
          <div className="wl-hero-body">
            <p className="wl-kicker wl-kicker-light">{t.hero.kicker}</p>
            <h1 className="wl-hero-title">
              {t.hero.title[0]}
              <br />
              <em>{t.hero.title[1]}</em>
            </h1>
            <p className="wl-hero-lede">{t.hero.lede}</p>
            <StoreBadges t={t} />
            <a href="#rent" className="wl-link-light wl-hero-host">
              {t.hero.renter} <ArrowRight size={16} aria-hidden />
            </a>
            <div className="wl-follow">
              <span>{t.follow}</span>
              <SocialLinks />
            </div>
          </div>

          <div className="wl-hero-phones" aria-hidden>
            <Phone className="wl-phone-back" src="/landing/app/details.jpg" alt="" />
            <Phone className="wl-phone-front" src="/landing/app/home.jpg" alt="" />
          </div>
        </div>

        <div className="wl-wrap">
          <dl className="wl-hero-facts">
            {t.hero.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <main>
        {/* ---------------- How listing works ---------------- */}
        <section id="how" className="wl-how" aria-labelledby="how-title">
          <div className="wl-wrap wl-how-grid">
            <div className="wl-how-head">
              <p className="wl-kicker">{t.how.kicker}</p>
              <h2 id="how-title" className="wl-h2">
                <Lines lines={t.how.title} />
              </h2>
              <p className="wl-lede">{t.how.lede}</p>
              <StoreBadges t={t} />
            </div>
            <ol className="wl-steps">
              {t.how.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="wl-step-n" aria-hidden>{i + 1}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------------- Why list ---------------- */}
        <section id="owners" className="wl-hosts" aria-labelledby="owners-title">
          <div className="wl-wrap wl-hosts-grid">
            <div>
              <p className="wl-kicker wl-kicker-light">{t.owners.kicker}</p>
              <h2 id="owners-title" className="wl-h2 wl-h2-light">
                <Lines lines={t.owners.title} />
              </h2>
              <p className="wl-lede wl-lede-light">{t.owners.lede}</p>
              <div className="wl-hosts-cta">
                <a href="#get-app" className="wl-btn wl-btn-primary">
                  {t.owners.cta} <ArrowRight size={18} aria-hidden />
                </a>
              </div>
            </div>
            <dl className="wl-host-points">
              {t.owners.points.map((p) => (
                <div key={p.title}>
                  <dt>{p.title}</dt>
                  <dd>{p.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------------- Cars ---------------- */}
        <section id="cars" className="wl-section" aria-labelledby="cars-title">
          <div className="wl-wrap">
            <div className="wl-split-head">
              <div>
                <p className="wl-kicker">{t.cars.kicker}</p>
                <h2 id="cars-title" className="wl-h2">
                  <Lines lines={t.cars.title} />
                </h2>
              </div>
              <p className="wl-lede">{t.cars.lede}</p>
            </div>
            <ul className="wl-cars">
              {FEATURED_CARS.map((car) => (
                <CarCard key={car.id} car={car} t={t} />
              ))}
            </ul>
            <p className="wl-cars-more">{t.cars.more}</p>
          </div>
        </section>

        {/* ---------------- Photos and papers ---------------- */}
        <section id="papers" className="wl-section" aria-labelledby="papers-title">
          <div className="wl-wrap wl-checks">
            <div>
              <p className="wl-kicker">{t.papers.kicker}</p>
              <h2 id="papers-title" className="wl-h2">
                <Lines lines={t.papers.title} />
              </h2>
              <p className="wl-lede">{t.papers.lede}</p>
              <p className="wl-note">
                <strong>{t.papers.noteTitle}</strong> {t.papers.note}
              </p>
            </div>

            <div className="wl-sheet" role="group" aria-label={t.papers.sheet}>
              <div className="wl-sheet-head">
                <span>{t.papers.sheet}</span>
                <span>Wheellol</span>
              </div>
              <ul>
                {t.papers.items.map((c) => (
                  <li key={c.label}>
                    <span className="wl-sheet-box" aria-hidden>
                      <Check size={14} strokeWidth={3} />
                    </span>
                    <span className="wl-sheet-label">{c.label}</span>
                    <span className="wl-sheet-state">{t.papers[c.kind]}</span>
                  </li>
                ))}
              </ul>
              <div className="wl-stamp" aria-hidden>
                {t.papers.stamp}
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Renters ---------------- */}
        <section id="rent" className="wl-section" aria-labelledby="rent-title">
          <div className="wl-wrap">
            <div className="wl-split-head">
              <div>
                <p className="wl-kicker">{t.rent.kicker}</p>
                <h2 id="rent-title" className="wl-h2">
                  <Lines lines={t.rent.title} />
                </h2>
              </div>
              <p className="wl-lede">{t.rent.lede}</p>
            </div>
            <ol className="wl-trips">
              {t.rent.steps.map((s, i) => (
                <li key={s.title}>
                  <span className="wl-trip-n">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------------- FAQ ---------------- */}
        <section id="faq" className="wl-section" aria-labelledby="faq-title">
          <div className="wl-wrap wl-faq">
            <div>
              <p className="wl-kicker">{t.faq.kicker}</p>
              <h2 id="faq-title" className="wl-h2">
                <Lines lines={t.faq.title} />
              </h2>
              <div id="contact" className="wl-contact">
                <p>{t.contact.prompt}</p>
                <ContactLinks />
              </div>
            </div>
            <div className="wl-faq-list">
              {t.faq.items.map((f) => (
                <details key={f.q}>
                  <summary>
                    {f.q}
                    <Plus className="wl-faq-icon" size={20} aria-hidden />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- Get the app ---------------- */}
        <section id="get-app" className="wl-closing" aria-labelledby="closing-title">
          <BrandMark className="wl-closing-mark" />
          <div className="wl-wrap wl-closing-body">
            <h2 id="closing-title" className="wl-h2">
              <Lines lines={t.closing.title} />
            </h2>
            <p className="wl-lede">{t.closing.lede}</p>
            <StoreBadges t={t} />
            <div className="wl-follow wl-follow-dark">
              <span>{t.follow}</span>
              <SocialLinks />
            </div>
          </div>
        </section>
      </main>

      {/* ---------------- Footer ---------------- */}
      <footer className="wl-footer">
        <div className="wl-wrap wl-footer-grid">
          <div className="wl-footer-brand">
            <img src={logoOnDark} alt="Wheellol" />
            <p>{t.footer.line}</p>
            <SocialLinks />
          </div>
          <nav aria-label={t.footer.owners}>
            <h3>{t.footer.owners}</h3>
            <a href="#how">{t.nav.how}</a>
            <a href="#papers">{t.nav.papers}</a>
            <a href="#faq">{t.nav.faq}</a>
          </nav>
          <nav aria-label={t.footer.renters}>
            <h3>{t.footer.renters}</h3>
            <a href="#rent">{t.nav.rent}</a>
          </nav>
          <nav aria-label={t.footer.app}>
            <h3>{t.footer.app}</h3>
            <a href={PLAY_STORE_URL} target="_blank" rel="noreferrer">Google Play</a>
            <a href={APP_STORE_URL} target="_blank" rel="noreferrer">App Store</a>
          </nav>
          <nav className="wl-footer-contact" aria-label={t.contact.title}>
            <h3>{t.contact.title}</h3>
            <ContactLinks />
          </nav>
        </div>
        <div className="wl-wrap">
          <div className="wl-footer-base">
            <span>© {new Date().getFullYear()} Wheellol</span>
            <span>{t.footer.legal}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

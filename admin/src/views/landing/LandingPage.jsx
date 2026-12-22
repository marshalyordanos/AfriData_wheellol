import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Minus, Plus } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";
import logoOnDark from "../../assets/LogoOrange.png";
import BrandMark from "./BrandMark";
import { FEATURED_CARS } from "./featuredCars";
import "./landing.css";

/* The Wheellol app, for renters and owners alike. Android only for now:
   when the iPhone app is out, add Apple's App Store badge to StoreBadges
   and its trademark line to the footer. */
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.marshalyordanos32.AfriCar3";

/* Social accounts: paste each profile URL here. An icon only appears in
   the footer once its URL is filled in. */
const SOCIAL_LINKS = [
  { name: "TikTok", url: "https://www.tiktok.com/@wheelolcarrentals", Icon: FaTiktok },
  { name: "Instagram", url: "", Icon: FaInstagram },
  { name: "Facebook", url: "https://www.facebook.com/profile.php?id=61597292694498", Icon: FaFacebookF },
];

const TRIPS = [
  {
    title: "Around town",
    text: "Everyday cars for meetings, errands and the airport run.",
  },
  {
    title: "Out of the city",
    text: "Land Cruisers, Prados and Hilux pickups with the clearance for rough roads between towns.",
  },
  {
    title: "With a driver",
    text: "Rather not drive in city traffic? Book the car together with its driver.",
  },
  {
    title: "The whole group",
    text: "Seven, eight or nine seats for family trips, teams and field work.",
  },
];

const STEPS = [
  {
    title: "Search where you want to pick up",
    text: "Then narrow it down by daily price, vehicle type, make, model and year. Each listing shows the car's details, photos and the owner's rules.",
  },
  {
    title: "Book and pay",
    text: "Pick your dates and add your ID and driver's licence at checkout. Pay in birr with Telebirr or CBE. The payment goes to Wheellol, not straight to the owner.",
  },
  {
    title: "Check the car together",
    text: "At pickup, photos, the fuel level and the odometer reading go into the app. Nobody has to remember what the car looked like.",
  },
  {
    title: "Bring it back",
    text: "The same check happens at drop-off. If something doesn't add up, the Wheellol team compares both sets of photos and settles it.",
  },
];

const CHECKLIST = [
  { label: "Technical inspection certificate", state: "Required" },
  { label: "Insurance on file: third-party or comprehensive", state: "Required" },
  { label: "Policy number and expiry date", state: "Required" },
  { label: "Plate number and photos of the car", state: "Required" },
  { label: "Owner's phone number verified", state: "Required" },
  { label: "GPS tracker", state: "Optional" },
];

const FAQ = [
  {
    q: "What do I need to book?",
    a: "A phone number, a photo of your ID and your driver's licence. You add them in the app when you check out.",
  },
  {
    q: "How do I pay?",
    a: "In birr, with Telebirr or CBE. You see the full price, including taxes, fees and any trip cover, before you pay.",
  },
  {
    q: "What happens if I cancel?",
    a: "Your refund depends on how many days before the start date you cancel. The earlier you cancel, the more you get back.",
  },
  {
    q: "Can I rent a car with a driver?",
    a: "Yes, if the owner offers it. Choose “with driver” when you book.",
  },
  {
    q: "What if the car gets damaged?",
    a: "The photos taken at pickup and drop-off are the record. If you and the owner disagree, open a dispute in the app and the Wheellol team reviews it.",
  },
];

/* Google's official "Get it on Google Play" badge, unmodified apart from
   trimming its transparent padding. */
const StoreBadges = ({ className = "" }) => (
  <div className={`wl-badges ${className}`}>
    <a href={PLAY_STORE_URL} target="_blank" rel="noreferrer" aria-label="Get Wheellol on Google Play">
      <img src="/landing/badges/google-play.png" alt="Get it on Google Play" />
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

const Phone = ({ src, alt, className = "" }) => (
  <div className={`wl-phone ${className}`}>
    <img src={src} alt={alt} />
  </div>
);

const CarCard = ({ car }) => (
  <li className="wl-car">
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noreferrer"
      aria-label={`${car.make} ${car.model}. Book it in the Wheellol app`}
    >
      <div className="wl-car-photo">
        <img src={car.photo} alt={`A ${car.make} ${car.model}`} loading="lazy" />
        <span className="wl-car-type">{car.type}</span>
      </div>
      <div className="wl-car-body">
        <h3>
          {car.make} {car.model}
        </h3>
        <p className="wl-car-meta">{car.blurb}</p>
        <div className="wl-car-foot">
          <span className="wl-car-note">See dates and price in the app</span>
          <span className="wl-car-cta">
            Book in the app <ArrowRight size={15} aria-hidden />
          </span>
        </div>
      </div>
    </a>
  </li>
);

const LandingPage = () => {

  return (
    <div className="wl">
      {/* ---------------- Hero ---------------- */}
      <header className="wl-hero">
        <BrandMark className="wl-hero-mark" />

        <nav className="wl-nav wl-wrap" aria-label="Main">
          <Link to="/" className="wl-logo" aria-label="Wheellol home">
            <img src={logoOnDark} alt="" />
          </Link>
          <div className="wl-nav-links">
            <a href="#cars">Cars</a>
            <a href="#how">How it works</a>
            <a href="#checks">Safety</a>
            <a href="#hosts">For owners</a>
            <a href="#faq">Questions</a>
          </div>
          <div className="wl-nav-end">
            <SocialLinks className="wl-social-nav" />
            <a className="wl-btn wl-btn-primary wl-btn-sm" href="#get-app">
              Get the app
            </a>
          </div>
        </nav>

        <div className="wl-hero-grid wl-wrap">
          <div className="wl-hero-body">
            <p className="wl-kicker wl-kicker-light">Car rental in Ethiopia</p>
            <h1 className="wl-hero-title">
              Rent the car
              <br />
              <em>next door.</em>
            </h1>
            <p className="wl-hero-lede">
              Wheellol lets you book cars from people across Ethiopia, from a Land Cruiser for the long road
              north to a car for the week in town. Drive it yourself or book it with a driver.
            </p>
            <StoreBadges />
            <a href="#hosts" className="wl-link-light wl-hero-host">
              Own a car? List it on Wheellol <ArrowRight size={16} aria-hidden />
            </a>
            <div className="wl-follow">
              <span>Follow us</span>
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
            <div>
              <dt>Pay with</dt>
              <dd>Telebirr or CBE</dd>
            </div>
            <div>
              <dt>Prices</dt>
              <dd>Per day, in birr</dd>
            </div>
            <div>
              <dt>Driver</dt>
              <dd>Optional, if the owner offers one</dd>
            </div>
            <div>
              <dt>Handover</dt>
              <dd>Photo check at pickup and return</dd>
            </div>
          </dl>
        </div>
      </header>

      <main>
        {/* ---------------- Featured cars ---------------- */}
        <section id="cars" className="wl-section" aria-labelledby="cars-title">
          <div className="wl-wrap">
            <div className="wl-split-head">
              <div>
                <p className="wl-kicker">On Wheellol now</p>
                <h2 id="cars-title" className="wl-h2">
                  Cars ready for
                  <br />
                  the road.
                </h2>
              </div>
              <p className="wl-lede">
                Popular models on Wheellol. The photos here show each model; in the
                app, every listing has the owner's own photos of the car.
              </p>
            </div>
            <ul className="wl-cars">
              {FEATURED_CARS.map((car) => (
                <CarCard key={car.photo} car={car} />
              ))}
            </ul>
            <div className="wl-cars-more">
              <p>More cars are listed in the app.</p>
              <StoreBadges />
            </div>
            <details className="wl-credits">
              <summary>Photo credits</summary>
              <ul>
                {FEATURED_CARS.map(({ make, model, photo, credit }) => (
                  <li key={photo}>
                    {make} {model}:{" "}
                    <a href={credit.source} target="_blank" rel="noreferrer">
                      photo
                    </a>{" "}
                    by {credit.author},{" "}
                    {credit.license.url ? (
                      <a href={credit.license.url} target="_blank" rel="noreferrer">
                        {credit.license.name}
                      </a>
                    ) : (
                      credit.license.name.toLowerCase()
                    )}
                    , via Wikimedia Commons. Cropped, number plates blurred.
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </section>

        {/* ---------------- Trip types ---------------- */}
        <section className="wl-section" aria-labelledby="trips-title">
          <div className="wl-wrap">
            <div className="wl-split-head">
              <h2 id="trips-title" className="wl-h2">
                From a quick errand
                <br />
                to a week on the road.
              </h2>
              <p className="wl-lede">
                The cars on Wheellol belong to people, not to a rental counter. That means more choice, and
                owners who look after what they lend.
              </p>
            </div>
            <ol className="wl-trips">
              {TRIPS.map((t, i) => (
                <li key={t.title}>
                  <span className="wl-trip-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------------- How it works ---------------- */}
        <section id="how" className="wl-how" aria-labelledby="how-title">
          <div className="wl-wrap wl-how-grid">
            <div className="wl-how-head">
              <p className="wl-kicker">How it works</p>
              <h2 id="how-title" className="wl-h2">
                Four steps,
                <br />
                one app.
              </h2>
              <p className="wl-lede">Renters book and owners list their cars in the same Wheellol app.</p>
              <StoreBadges />
            </div>
            <ol className="wl-steps">
              {STEPS.map((s, i) => (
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

        {/* ---------------- Listing checks ---------------- */}
        <section id="checks" className="wl-section wl-rule" aria-labelledby="checks-title">
          <div className="wl-wrap wl-checks">
            <div>
              <p className="wl-kicker">Before a car goes live</p>
              <h2 id="checks-title" className="wl-h2">
                We read the paperwork
                <br />
                so you don't have to.
              </h2>
              <p className="wl-lede">
                Owners upload the car's documents, and our team reviews every listing before anyone can book it.
                If something is missing, the car isn't listed.
              </p>
              <p className="wl-note">
                <strong>Trip cover:</strong> add Basic, Standard or Premium cover when you book.
              </p>
            </div>

            <div className="wl-sheet" role="group" aria-label="Listing checklist">
              <div className="wl-sheet-head">
                <span>Listing checklist</span>
                <span>Wheellol</span>
              </div>
              <ul>
                {CHECKLIST.map((c) => (
                  <li key={c.label} className={c.state === "Optional" ? "is-optional" : ""}>
                    <span className="wl-sheet-box" aria-hidden>
                      {c.state === "Optional" ? <Minus size={14} strokeWidth={3} /> : <Check size={14} strokeWidth={3} />}
                    </span>
                    <span className="wl-sheet-label">{c.label}</span>
                    <span className="wl-sheet-state">{c.state}</span>
                  </li>
                ))}
              </ul>
              <div className="wl-stamp" aria-hidden>
                Approved
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Hosts ---------------- */}
        <section id="hosts" className="wl-hosts" aria-labelledby="hosts-title">
          <div className="wl-wrap wl-hosts-grid">
            <div>
              <p className="wl-kicker wl-kicker-light">For car owners</p>
              <h2 id="hosts-title" className="wl-h2 wl-h2-light">
                Put the car you're
                <br />
                not using to work.
              </h2>
              <p className="wl-lede wl-lede-light">
                List it in the Wheellol app and rent it to people you've approved, on the days that suit you.
                It's the same app renters use.
              </p>
              <div className="wl-hosts-cta">
                <a href={PLAY_STORE_URL} target="_blank" rel="noreferrer" className="wl-btn wl-btn-primary">
                  List your car in the app <ArrowRight size={18} aria-hidden />
                </a>
              </div>
            </div>
            <dl className="wl-host-points">
              <div>
                <dt>You set the price</dt>
                <dd>Your daily rate, a weekly discount if you want one, a mileage limit and your own rules.</dd>
              </div>
              <div>
                <dt>You say yes</dt>
                <dd>Every request comes to you first. Accept the trips that work for you and decline the rest.</dd>
              </div>
              <div>
                <dt>You get paid</dt>
                <dd>Payouts go to Telebirr or your bank account: CBE, Awash, Dashen, Abyssinia and most other Ethiopian banks.</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* ---------------- FAQ ---------------- */}
        <section id="faq" className="wl-section" aria-labelledby="faq-title">
          <div className="wl-wrap wl-faq">
            <div>
              <p className="wl-kicker">Questions</p>
              <h2 id="faq-title" className="wl-h2">Before you book.</h2>
            </div>
            <div className="wl-faq-list">
              {FAQ.map((f) => (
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
            <h2 id="closing-title" className="wl-h2">Got plans this weekend?</h2>
            <p className="wl-lede">Get Wheellol on your Android phone and find a car near you.</p>
            <StoreBadges />
            <div className="wl-follow wl-follow-dark">
              <span>Follow us</span>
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
            <p>Car rental from people across Ethiopia.</p>
            <SocialLinks />
          </div>
          <nav aria-label="Renters">
            <h3>Renting</h3>
            <a href="#cars">Cars</a>
            <a href="#how">How it works</a>
            <a href="#faq">Questions</a>
          </nav>
          <nav aria-label="Owners">
            <h3>Owners</h3>
            <a href="#hosts">List your car</a>
            <a href="#checks">Listing checks</a>
          </nav>
          <nav aria-label="Get the app">
            <h3>Get the app</h3>
            <a href={PLAY_STORE_URL} target="_blank" rel="noreferrer">Google Play</a>
          </nav>
        </div>
        <div className="wl-wrap">
          <div className="wl-footer-base">
            <span>© {new Date().getFullYear()} Wheellol</span>
            <span>Google Play and the Google Play logo are trademarks of Google LLC.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

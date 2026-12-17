import { CONTACT_EMAIL, EXTERNAL } from "@/lib/site";
import { Arrow } from "./Arrow";
import s from "./Site.module.css";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/aaaartistsevents/" },
  { label: "Facebook", href: "https://www.facebook.com/aaaeventsofficial" },
  { label: "SoundCloud", href: "https://soundcloud.com/aaaeventsofficial" },
  { label: "RA", href: "https://ra.co/promoters/142804" },
];

type Page = "home" | "event" | "contact" | "privacy";

export function Nav({ current }: { current?: Page }) {
  const here = (p: Page) => (current === p ? { "aria-current": "page" as const } : {});
  return (
    <header className={s.nav}>
      <a href="#content" className="skip">
        Skip to content
      </a>
      <a href="/" className={s.logo} {...here("home")}>
        <img src="/brand/logo-nav.png" alt="AAA Events, home" width={56} height={54} />
      </a>
      <nav className="label" aria-label="Main">
        <a href="/#next" className={s.hideSmall}>
          Next
        </a>
        <a href="/#archive">Past events</a>
        <a href="/contact" {...here("contact")}>
          Contact
        </a>
        <a href="https://aaaartists.co" {...EXTERNAL} className={s.hideSmall}>
          AAA Artists <Arrow />
        </a>
      </nav>
    </header>
  );
}

// On /contact the page itself is the contact block, so the footer keeps only the socials.
export function Footer({ current }: { current?: Page }) {
  const socials = (
    <ul className={s.socials}>
      {SOCIALS.map((x) => (
        <li key={x.label}>
          <a href={x.href} {...EXTERNAL}>
            {x.label} <Arrow />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
  return (
    <footer className={s.footer}>
      <div className={s.about}>
        <h2 className={s.heading}>About</h2>
        <p>
          AAA Events started in November 2024, when a group of trance fans set up AAA Artists and Events. The first
          night followed in January 2025: Fusion in London, with Allen Watts and Doppenberg. These days we run Fusion
          in London and put on showcases at ADE. Our agency,{" "}
          <a href="https://aaaartists.co" {...EXTERNAL}>
            AAA Artists
          </a>
          , is the next chapter.
        </p>
      </div>
      <div className={s.contact}>
        {current === "contact" ? (
          <h2 className={s.heading}>Follow</h2>
        ) : (
          <>
            <h2 className={s.heading}>Contact</h2>
            <p className={s.email}>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
            <p className={s.note}>
              Got an idea for a night or an artist we should book? <a href="/contact">Send us a message</a>.
            </p>
          </>
        )}
        {socials}
      </div>
      <div className={s.base}>
        <img src="/brand/logo-wordmark.png" alt="" className={s.wordmark} />
        <p className={`${s.baseLinks} label`}>
          <span>© {new Date().getFullYear()} AAA Artists and Events Ltd</span>
          <a href="/privacy" {...(current === "privacy" ? { "aria-current": "page" as const } : {})}>
            Privacy
          </a>
        </p>
      </div>
    </footer>
  );
}

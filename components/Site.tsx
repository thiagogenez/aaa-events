import { CONTACT_EMAIL } from "@/lib/site";
import { Arrow } from "./Arrow";
import s from "./Site.module.css";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/aaaartistsevents/" },
  { label: "Facebook", href: "https://www.facebook.com/aaaeventsofficial" },
  { label: "SoundCloud", href: "https://soundcloud.com/aaaeventsofficial" },
  { label: "RA", href: "https://ra.co/promoters/142804" },
];

export function Nav() {
  return (
    <header className={s.nav}>
      <a href="/" className={s.logo}>
        <img src="/brand/logo-square-filled.png" alt="AAA Events, home" />
      </a>
      <nav className="label" aria-label="Main">
        <a href="/#next" className={s.hideSmall}>
          Next
        </a>
        <a href="/#archive" className={s.hideSmall}>
          Past events
        </a>
        <a href="/contact">
          Contact
        </a>
        <a href="https://aaaartists.co">
          AAA Artists <Arrow />
        </a>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.about}>
        <h2 className={s.heading}>About</h2>
        <p>
          AAA Events started in 2023, when a group of trance fans put on their first night in London. These days we
          run Fusion in London and put on showcases at ADE. Our agency,{" "}
          <a href="https://aaaartists.co">AAA Artists</a>, is the next chapter.
        </p>
      </div>
      <div className={s.contact}>
        <h2 className={s.heading}>Contact</h2>
        <p className={s.email}>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
        <p className={s.note}>
          Got an idea for a night or an artist we should book? <a href="/contact">Send us a message</a>.
        </p>
        <ul className={s.socials}>
          {SOCIALS.map((x) => (
            <li key={x.label}>
              <a href={x.href} target="_blank" rel="noopener noreferrer">
                {x.label} <Arrow />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className={s.base}>
        <img src="/brand/logo-wordmark.png" alt="" className={s.wordmark} />
        <p className={`${s.baseLinks} label`}>
          <a href="/privacy">Privacy</a>
          <span>London · Amsterdam</span>
        </p>
      </div>
    </footer>
  );
}

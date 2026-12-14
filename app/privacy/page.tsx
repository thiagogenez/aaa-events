import type { Metadata } from "next";
import { Footer, Nav } from "@/components/Site";
import { CONTACT_EMAIL, EXTERNAL } from "@/lib/site";
import home from "../home.module.css";
import s from "./privacy.module.css";

// Controller facts are the same company as AAA Artists (see config/privacy.js in that repo).
// Anything not yet confirmed for AAA Events is marked [TBC]; keep the notice out of search until it is final.
const CONTROLLER = {
  legalName: "AAA ARTISTS AND EVENTS LTD",
  address: "22 Brooker Street, Hove, England, BN3 3YX",
  companyNumber: "16082156",
  ico: "ZC159381",
};
const LAST_UPDATED = "14 December 2026";

export const metadata: Metadata = {
  title: "Privacy · AAA Events",
  description: "How AAA Events handles the messages you send through this website.",
  robots: { index: false, follow: true },
};

const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

export default function PrivacyPage() {
  return (
    <div className={home.page}>
      <Nav current="privacy" />
      <main id="content" className={s.main}>
        <p className="label">AAA Events</p>
        <h1 className={s.title}>Privacy notice</h1>
        <p className={s.updated}>Last updated {LAST_UPDATED}</p>

        <aside className={`${s.draft} tbc`}>
          Draft [TBC]. The company details below are confirmed. How long security logs are kept and the final list of
          email providers are still being confirmed.
        </aside>

        <section>
          <h2>Who is responsible for your information</h2>
          <p>
            AAA Events is run by {CONTROLLER.legalName}, the company behind{" "}
            <a {...EXTERNAL} href="https://aaaartists.co">AAA Artists</a>. It is the controller of the information you send us. Its
            address is {CONTROLLER.address}.
          </p>
          <ul>
            <li>
              Companies House number:{" "}
              <a
                href={`https://find-and-update.company-information.service.gov.uk/company/${CONTROLLER.companyNumber}`}
              >
                {CONTROLLER.companyNumber}
              </a>
            </li>
            <li>
              Information Commissioner&apos;s Office registration:{" "}
              <a href={`https://ico.org.uk/ESDWebPages/RegistrationCertificate/${CONTROLLER.ico}`}>{CONTROLLER.ico}</a>
            </li>
          </ul>
          <p>For anything about your data, email {mail}.</p>
        </section>

        <section>
          <h2>What we collect</h2>
          <p>When you use the contact form we receive:</p>
          <ul>
            <li>your name and email address;</li>
            <li>the topic you pick and your message;</li>
            <li>an artist name or link, if you suggest an artist; and</li>
            <li>
              a little technical information needed to stop spam, such as your IP address and the result of a bot
              check.
            </li>
          </ul>
          <p>Please don&apos;t send passwords, payment details or health information.</p>
        </section>

        <section>
          <h2>Why we use it</h2>
          <p>
            To read your message and reply to it, and to keep the form free of spam. Our lawful basis is our
            legitimate interest in answering the people who write to us and running a secure website. We don&apos;t
            add you to a mailing list and we don&apos;t sell your information.
          </p>
        </section>

        <section>
          <h2>Who else handles it</h2>
          <ul>
            <li>
              <a {...EXTERNAL} href="https://www.cloudflare.com/privacypolicy/">Cloudflare</a> hosts this website and runs the spam
              check (Turnstile) and rate limits on the form.
            </li>
            <li>
              <a {...EXTERNAL} href="https://www.brevo.com/legal/privacypolicy/">Brevo</a>, an email provider based in the EU,
              delivers your message to our inbox.
            </li>
            <li>
              <a {...EXTERNAL} href="https://privacy.microsoft.com/">Microsoft</a> hosts our mailbox, where your message and our reply
              are stored.
            </li>
          </ul>
          <p>
            They act only on our instructions. Some of them may process data outside the UK; where the law requires
            it, that happens under an adequacy decision or standard contractual safeguards.
          </p>
        </section>

        <section>
          <h2>How long we keep it</h2>
          <p>
            Messages are kept for no longer than 3 months after our last reply, unless the conversation turns into
            something we need to keep records of, such as a booking. Security logs are kept for{" "}
            <span className="tbc">[TBC]</span>.
          </p>
        </section>

        <section>
          <h2>Cookies and tracking</h2>
          <p>
            This site sets no cookies and runs no analytics. Links to RA, Skiddle, Instagram and other sites open
            those sites, which have their own privacy policies. Nothing from them loads on our pages.
          </p>
        </section>

        <section>
          <h2>Your rights</h2>
          <p>
            You can ask for a copy of the information we hold about you, and ask us to correct it, delete it, limit
            how we use it or stop using it. Some of these rights have legal exceptions. Email {mail} and we will reply
            within one month.
          </p>
        </section>

        <section>
          <h2>Complaints</h2>
          <p>
            If you are unhappy with how we handled your data, email {mail} first. You can also complain to the{" "}
            <a {...EXTERNAL} href="https://ico.org.uk/make-a-complaint/">Information Commissioner&apos;s Office</a>.
          </p>
        </section>
      </main>
      <Footer current="privacy" />
    </div>
  );
}

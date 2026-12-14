import type { Metadata } from "next";
import { Footer, Nav } from "@/components/Site";
import { CONTACT_EMAIL } from "@/lib/site";
import home from "../home.module.css";
import { ContactForm } from "./ContactForm";
import s from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact · AAA Events",
  description: "Suggest an artist, pitch an idea for a night, or just say hello.",
};

export default function ContactPage() {
  return (
    <div className={home.page}>
      <Nav current="contact" />
      <main id="content" className={s.main}>
        <div className={s.intro}>
          <h1 className={s.title}>Say hello</h1>
          <p>
            An artist you want to hear at Fusion, an idea for a night, something we could do better: tell us. We read
            everything.
          </p>
          <p className={s.alt}>
            Prefer email? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </div>
        <ContactForm />
      </main>
      <Footer current="contact" />
    </div>
  );
}

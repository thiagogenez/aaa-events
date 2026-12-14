import type { Metadata } from "next";
import { Flaps } from "@/components/Flaps";
import { Lasers } from "@/components/Lasers";
import { Footer, Nav } from "@/components/Site";
import { getEvents } from "@/lib/events";
import { CONTACT_EMAIL } from "@/lib/site";
import home from "../home.module.css";
import { ContactForm } from "./ContactForm";
import s from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact · AAA Events",
  description: "Suggest an artist, pitch an idea for a night, or just say hello.",
};

export default function ContactPage() {
  // the page takes the light of the next night, like every other page
  const next = getEvents().find((e) => e.upcoming);
  const glow = next?.rooms[0]?.glow ?? next?.glow ?? "#ffffff";
  const glow2 = next?.rooms[1]?.glow ?? glow;
  return (
    <div className={home.page} style={{ ["--glow" as string]: glow, ["--glow2" as string]: glow2 }}>
      <Nav current="contact" />
      <main id="content" className={s.main}>
        <Lasers color={glow} origin={[0.2, 1.02]} beams={7} className={s.lasers} />
        <div className={s.haze} aria-hidden />
        <div className={s.intro}>
          <p className={home.kicker}>Contact</p>
          <h1 className={s.title}>
            <Flaps text="Say hello" size="lg" />
          </h1>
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

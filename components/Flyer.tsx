import s from "./Flyer.module.css";

// The flyer is light in a dark room, not a picture on a wall: its black melts into the page
// (screen blend), its edges dissolve, and a blurred copy spills its colour around it.
export function Flyer({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <figure className={`${s.flyer} ${className ?? ""}`}>
      <img src={src} alt="" aria-hidden className={s.spill} />
      <img src={src} alt={alt} className={s.art} />
    </figure>
  );
}

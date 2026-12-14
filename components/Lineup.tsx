import { Arrow } from "@/components/Arrow";
import { EXTERNAL } from "@/lib/site";
import { type Artist, artistUrl, raUrl } from "@/lib/events";

// The artist's name, then a quiet line of outbound links under it: "AAA Artists" for roster
// artists, "RA" for anyone with an RA profile. A b2b billing with a list of RA slugs gets one
// "RA <name>" link per artist, in billing order.
export function ArtistName({ a }: { a: Artist }) {
  const links: [string, string, string][] = [];
  if (a.aaa) links.push(["AAA Artists", artistUrl(a.aaa), `${a.name} on AAA Artists`]);
  if (Array.isArray(a.ra)) {
    const names = a.name.split(/ b2b | x /i);
    a.ra.forEach((slug, i) => links.push([`RA ${names[i]}`, raUrl(slug), `${names[i]} on RA`]));
  } else if (a.ra) {
    links.push(["RA", raUrl(a.ra), `${a.name} on RA`]);
  }
  return (
    <>
      <span className="artist">{a.name}</span>
      {links.length > 0 && (
        <span className="artistLinks label">
          {links.map(([text, href, label]) => (
            <a key={href} href={href} {...EXTERNAL} aria-label={label}>
              {text} <Arrow />
            </a>
          ))}
        </span>
      )}
    </>
  );
}

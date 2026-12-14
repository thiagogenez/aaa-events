import { EXTERNAL } from "@/lib/site";
import { type Artist, artistUrl, raUrl } from "@/lib/events";

function Ra({ slug, who }: { slug: string; who: string }) {
  return (
    <a href={raUrl(slug)} {...EXTERNAL} className="ra" aria-label={`${who} on RA`}>
      RA
    </a>
  );
}

// Roster artists link to their AAA Artists page and carry a filled AAA badge; anyone with an RA
// profile gets an outlined RA badge linking there.
// A b2b billing with a list of RA slugs gets an RA link after each artist, in billing order.
export function ArtistName({ a, className }: { a: Artist; className?: string }) {
  if (Array.isArray(a.ra)) {
    const parts = a.name.split(/( b2b | x )/i); // [artist, separator, artist, ...]
    return (
      <span className={className}>
        {parts.map((p, i) =>
          i % 2 ? (
            p
          ) : (
            <span key={p}>
              {p}
              {a.ra?.[i / 2] && <Ra slug={a.ra[i / 2]} who={p} />}
            </span>
          ),
        )}
      </span>
    );
  }
  return (
    <span className={className}>
      {a.aaa ? (
        <a href={artistUrl(a.aaa)} {...EXTERNAL} className="roster">
          {a.name}
          <span className="sr-only"> on AAA Artists</span>
          <span className="aaa" aria-hidden>
            AAA
          </span>
        </a>
      ) : (
        a.name
      )}
      {a.ra && <Ra slug={a.ra} who={a.name} />}
    </span>
  );
}

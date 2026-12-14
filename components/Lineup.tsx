import { type Artist, artistUrl, raUrl } from "@/lib/events";

function Ra({ slug, who }: { slug: string; who: string }) {
  return (
    <a href={raUrl(slug)} className="ra" aria-label={`${who} on RA`}>
      RA
    </a>
  );
}

// Roster artists link to their AAA Artists page; anyone with an RA profile gets a small RA link.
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
        <a href={artistUrl(a.aaa)} className="underline decoration-1 underline-offset-4">
          {a.name}
          <span className="sr-only"> on AAA Artists</span>
        </a>
      ) : (
        a.name
      )}
      {a.ra && <Ra slug={a.ra} who={a.name} />}
    </span>
  );
}

export function InlineLineup({ artists, className }: { artists: Artist[]; className?: string }) {
  return (
    <p className={className}>
      {artists.map((a, i) => (
        <span key={a.name}>
          {i > 0 && <span aria-hidden> · </span>}
          <ArtistName a={a} />
        </span>
      ))}
    </p>
  );
}

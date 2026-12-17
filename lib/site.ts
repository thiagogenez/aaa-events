// The address the site lives at once aaaevents.co moves to Cloudflare; canonical links, the
// sitemap and structured data all point here, also while it is only on staging.
export const SITE_URL = "https://aaaevents.co";
export const CONTACT_EMAIL = "Enquiries@AAAevents.co";

// Spread on every link that leaves the site: it opens in a new tab.
export const EXTERNAL = { target: "_blank", rel: "noopener noreferrer" } as const;

export const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/aaaartistsevents/" },
  { label: "Facebook", href: "https://www.facebook.com/aaaeventsofficial" },
  { label: "SoundCloud", href: "https://soundcloud.com/aaaeventsofficial" },
  { label: "RA", href: "https://ra.co/promoters/142804" },
];

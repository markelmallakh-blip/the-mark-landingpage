/**
 * Single source of truth for everything that changes when the studio grows:
 * links, handles, the Cal.com booking link and the headline stats.
 */

export const site = {
  name: "The Mark",
  tagline: "UX & Product Design Studio",
  description:
    "The Mark helps startups turn ideas and complex processes into simple, tailored digital experiences through UX, product, web, and mobile design.",
  /** Canonical origin. www redirects here — keep the two in sync at the host. */
  url: "https://the-mark-eg.com",
  email: "hello@the-mark-eg.com",

  /** Cal.com — `username/event-type`, i.e. cal.com/mark-amir-pewbhp/30min */
  calLink: "mark-amir-pewbhp/30min",
  calFallbackUrl: "https://cal.com/mark-amir-pewbhp/30min",

  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Behance", href: "https://www.behance.net/" },
    { label: "Dribbble", href: "https://dribbble.com/" },
  ],

  nav: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Why us", href: "#why-us" },
  ],
} as const;

/**
 * Headline numbers.
 * `value: null` renders a "XX+" placeholder that still animates, so the layout
 * is finished but nothing is invented. Drop a number in to make it count up.
 */
export type Stat = {
  value: number | null;
  suffix: string;
  label: string;
};

export const stats: Stat[] = [
  { value: null, suffix: "+", label: "Projects designed" },
  { value: null, suffix: "+", label: "User flows solved" },
  { value: null, suffix: "+", label: "Years of experience" },
  { value: null, suffix: "+", label: "Industries explored" },
];

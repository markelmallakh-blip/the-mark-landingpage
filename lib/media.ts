/**
 * MEDIA LIBRARY
 * ------------------------------------------------------------------
 * Every photo and video on the page comes from here, so swapping the
 * stand-in stock for the studio's own photography is a one-file job.
 *
 * Current entries are free-licence stock:
 *   photos — Unsplash (unsplash.com/license)
 *   videos — Pexels   (pexels.com/license)
 * Both allow commercial use without attribution. Replace with real
 * studio / client imagery as it becomes available — either another
 * remote URL or a file under /public (wrap local paths with `asset()`).
 */

/** Unsplash's CDN resizes on the fly — ask for the width the slot needs. */
const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export type Photo = { src: string; alt: string };

export const photos = {
  teamTable: {
    src: unsplash("photo-1522071820081-009f0129c71c"),
    alt: "A product team working together around laptops",
  },
  whiteboard: {
    src: unsplash("photo-1557804506-669a67965ba0"),
    alt: "A team reviewing a plan at a whiteboard",
  },
  openOffice: {
    src: unsplash("photo-1531973576160-7125cd663d86"),
    alt: "Three colleagues collaborating in an open office",
  },
  laptopReview: {
    src: unsplash("photo-1603201667230-bd139210db18"),
    alt: "Colleagues reviewing work on a laptop",
  },
  documents: {
    src: unsplash("photo-1630487656049-6db93a53a7e9"),
    alt: "People reviewing documents at a wooden table",
  },
  writing: {
    src: unsplash("photo-1587440871875-191322ee64b0"),
    alt: "Notes being written by hand during planning",
  },
  deskConsult: {
    src: unsplash("photo-1559136555-9303baea8ebd"),
    alt: "Two colleagues discussing work at a desk",
  },
  focused: {
    src: unsplash("photo-1556761175-4b46a572b786"),
    alt: "A designer focused at a workstation",
  },
  officeHall: {
    src: unsplash("photo-1497366754035-f200968a6e72"),
    alt: "A quiet, modern office corridor",
  },
  officeRoom: {
    src: unsplash("photo-1497366811353-6870744d04b2"),
    alt: "A bright, modern meeting room",
  },
  laptopDesk: {
    src: unsplash("photo-1544474560-5b2a788d024a"),
    alt: "A laptop on a wooden desk",
  },
  laptopUse: {
    src: unsplash("photo-1556155092-490a1ba16284"),
    alt: "A person using a laptop",
  },
  laptopTable: {
    src: unsplash("photo-1604872412583-53667c1a6fcf"),
    alt: "A laptop in use on a wooden table",
  },
  devices: {
    src: unsplash("photo-1663882658055-40f1d4249867"),
    alt: "A laptop and a phone side by side",
  },
  phoneHand: {
    src: unsplash("photo-1512428559087-560fa5ceab42"),
    alt: "A smartphone held in hand",
  },
  phonePalm: {
    src: unsplash("photo-1523206489230-c012c64b2b48"),
    alt: "A smartphone resting above an open palm",
  },
  laptopAir: {
    src: unsplash("photo-1569322977266-acff659212fd"),
    alt: "An open laptop",
  },
  stairs: {
    src: unsplash("photo-1520529890308-f503006340b4"),
    alt: "Clean white concrete stairs",
  },
  facade: {
    src: unsplash("photo-1483366774565-c783b9f70e2c"),
    alt: "Looking up at a concrete facade",
  },
} satisfies Record<string, Photo>;

/** Rotating pool for project imagery that has no real asset yet. */
export const projectPool: Photo[] = [
  photos.laptopDesk,
  photos.phoneHand,
  photos.laptopUse,
  photos.devices,
  photos.laptopTable,
  photos.phonePalm,
  photos.laptopAir,
  photos.laptopReview,
  photos.focused,
];

export type Video = { src: string; poster: string; label: string };

const pexels = (path: string) => `https://videos.pexels.com/video-files/${path}`;

export const videos = {
  hero: {
    src: pexels("7882639/7882639-hd_1920_1080_30fps.mp4"),
    poster: unsplash("photo-1531973576160-7125cd663d86", 1920),
    label: "Colleagues discussing work in an office",
  },
  workspace: {
    src: pexels("33222598/14157411_1920_1080_25fps.mp4"),
    poster: unsplash("photo-1587440871875-191322ee64b0", 1920),
    label: "A designer sketching ideas at a workspace",
  },
  team: {
    src: pexels("3195441/3195441-hd_1920_1080_25fps.mp4"),
    poster: unsplash("photo-1522071820081-009f0129c71c", 1920),
    label: "A team working together, seen from above",
  },
} satisfies Record<string, Video>;

/**
 * Stills taken from Mark's own desk film (public/video/mark-at-desk.mp4).
 * Real pictures of the studio — prefer these over stock wherever a person shows.
 */
export const stills = {
  atWork: {
    at: 1.2,
    label: "Mark at his desk, working on app screens in Figma",
    position: "62% 50%",
  },
  coffee: {
    at: 2.3,
    label: "Mark taking a coffee break at his desk",
    position: "55% 40%",
  },
} as const;

export const filmSrc = "/video/mark-at-desk.mp4";

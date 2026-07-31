/**
 * Shared motion language.
 *
 * Fast and responsive, never cinematic — navigating the page must never wait
 * on an animation to finish.
 */

/** Decelerating curve used for almost every reveal and hover. */
export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

/** How much of an element must be on screen before it reveals. */
export const viewportSoft = { once: true, amount: 0.2 } as const;

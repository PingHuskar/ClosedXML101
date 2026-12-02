/** The folder the app is served from: '/' by default, or BASE_PATH at build time (e.g. '/repo/'). */
export const APP_BASE = import.meta.env.BASE_URL;

/** Link to an in-app route that also works from an unknown path such as /foo. */
export const appHref = (hash: string) => APP_BASE + hash;

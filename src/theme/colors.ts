/**
 * The single source of colour for the site: the two SpotFlair logo colours and
 * the near-black page background. Every other shade is mixed from these.
 */
export const logo = { coral: "#e45741", navy: "#202630" } as const;

export const background = "#0f0f0f";

export const white = "#ffffff";
const mix = (a: string, percent: number, b: string) => `color-mix(in srgb, ${a} ${percent}%, ${b})`;

/** CSS variables used by every component. */
export const cssVars = {
  "--brand": logo.coral,
  "--on-brand": white,
  /** For areas with small white text: the logo coral alone is too light to read it on. */
  "--brand-deep": mix(logo.coral, 75, "#000000"),
  "--bg": background,
  "--bg-deep": mix(background, 55, "#000000"),
  "--surface": mix(background, 95, white),
  "--fg": white,
  "--muted": mix(background, 45, white),
  "--dim": mix(background, 54, white), // lowest grey that still passes WCAG AA on the background
  "--line": "rgba(255, 255, 255, 0.14)",
  /** Light panels (menu, contact band, chips) and the text on them. */
  "--beige": mix(logo.navy, 5, white),
  "--ink": logo.navy,
  "--ink-soft": mix(logo.navy, 75, white),
} as const;

export const rootCss = `:root{${Object.entries(cssVars).map(([k, v]) => `${k}:${v}`).join(";")}}`;

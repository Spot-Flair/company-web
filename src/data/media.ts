/** Free stock media from Pexels (https://www.pexels.com/license/), loaded from their CDN. */

/** Colour treatment of a `<Media>` slot (gradient shown while loading, plus a default photo). */
export type Tone =
  | "ink" | "mono" | "steel" | "sand" | "fire" | "crimson" | "neon"
  | "sunset" | "forest" | "rose" | "gold" | "bonsai" | "aurora";

export type Video = { src: string; poster: string };

export const photos = {
  officeA: "https://images.pexels.com/photos/6804068/pexels-photo-6804068.jpeg?auto=compress&cs=tinysrgb&w=1920",
  whiteboard: "https://images.pexels.com/photos/12903168/pexels-photo-12903168.jpeg?auto=compress&cs=tinysrgb&w=1920",
  teamTable: "https://images.pexels.com/photos/5945799/pexels-photo-5945799.jpeg?auto=compress&cs=tinysrgb&w=1920",
  planning: "https://images.pexels.com/photos/7693692/pexels-photo-7693692.jpeg?auto=compress&cs=tinysrgb&w=1920",
  desk: "https://images.pexels.com/photos/6326260/pexels-photo-6326260.jpeg?auto=compress&cs=tinysrgb&w=1920",
  developer: "https://images.pexels.com/photos/36706459/pexels-photo-36706459.jpeg?auto=compress&cs=tinysrgb&w=1920",
  code: "https://images.pexels.com/photos/41691686/pexels-photo-41691686.jpeg?auto=compress&cs=tinysrgb&w=1920",
  codeB: "https://images.pexels.com/photos/41691713/pexels-photo-41691713.jpeg?auto=compress&cs=tinysrgb&w=1920",
  designer: "https://images.pexels.com/photos/36747234/pexels-photo-36747234.jpeg?auto=compress&cs=tinysrgb&w=1920",
  wireframe: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1920",
  screens: "https://images.pexels.com/photos/326514/pexels-photo-326514.jpeg?auto=compress&cs=tinysrgb&w=1920",
  webdev: "https://images.pexels.com/photos/16129700/pexels-photo-16129700.jpeg?auto=compress&cs=tinysrgb&w=1920",
  coral: "https://images.pexels.com/photos/13167328/pexels-photo-13167328.jpeg?auto=compress&cs=tinysrgb&w=1920",
  servers: "https://images.pexels.com/photos/17489160/pexels-photo-17489160.jpeg?auto=compress&cs=tinysrgb&w=1920",
  datacenter: "https://images.pexels.com/photos/4508751/pexels-photo-4508751.jpeg?auto=compress&cs=tinysrgb&w=1920",
  rack: "https://images.pexels.com/photos/17489157/pexels-photo-17489157.jpeg?auto=compress&cs=tinysrgb&w=1920",
  charts: "https://images.pexels.com/photos/6476265/pexels-photo-6476265.jpeg?auto=compress&cs=tinysrgb&w=1920",
  remote: "https://images.pexels.com/photos/5486096/pexels-photo-5486096.jpeg?auto=compress&cs=tinysrgb&w=1920",
  overhead: "https://images.pexels.com/photos/5905945/pexels-photo-5905945.jpeg?auto=compress&cs=tinysrgb&w=1920",
  laptop: "https://images.pexels.com/photos/3987066/pexels-photo-3987066.jpeg?auto=compress&cs=tinysrgb&w=1920",
  shapes: "https://images.pexels.com/photos/13180245/pexels-photo-13180245.jpeg?auto=compress&cs=tinysrgb&w=1920",
  maze: "https://images.pexels.com/photos/28494632/pexels-photo-28494632.jpeg?auto=compress&cs=tinysrgb&w=1920",
  fluid: "https://images.pexels.com/photos/9668265/pexels-photo-9668265.jpeg?auto=compress&cs=tinysrgb&w=1920",
  review: "https://images.pexels.com/photos/8117476/pexels-photo-8117476.jpeg?auto=compress&cs=tinysrgb&w=1920",
  phone: "https://images.pexels.com/photos/15092/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1920",
};

/** What each photo shows, for screen readers and image search. */
const photoAlts: Record<keyof typeof photos, string> = {
  officeA: "Developers working at computers in an office",
  whiteboard: "A woman presenting ideas on a wall to a seated colleague",
  teamTable: "Four colleagues talking around a table",
  planning: "Three people reviewing printed charts and sketches at a table",
  desk: "Three people working in a bright office with laptops",
  developer: "A developer typing at a desk with two monitors",
  code: "JavaScript code on a dark screen",
  codeB: "Code for an asynchronous task queue on a dark screen",
  designer: "A designer arranging app screens on a monitor",
  wireframe: "Website wireframes sketched in a notebook beside a phone",
  screens: "A grid of website layouts on a computer screen",
  webdev: "A web developer checking a page design on a monitor",
  coral: "Abstract coral-coloured 3D ribbon",
  servers: "Server racks with green status lights",
  datacenter: "An aisle between server cabinets in a data centre",
  rack: "Close-up of servers in a rack",
  charts: "Two people pointing at a line chart on a laptop",
  remote: "A laptop showing a video call",
  overhead: "A person taking notes during a video call, seen from above",
  laptop: "Hands typing code on a laptop at a wooden desk",
  shapes: "Abstract pastel 3D shapes",
  maze: "Abstract glowing green maze on a blue background",
  fluid: "Abstract red, blue and white swirling paint",
  review: "A team leaning over a table to review work together",
  phone: "A hand holding a smartphone that shows app icons",
};

const altBySrc = new Map(Object.entries(photos).map(([key, src]) => [src, photoAlts[key as keyof typeof photos]]));

export const altFor = (src: string) => altBySrc.get(src) ?? "";

/** The same photo cropped by its CDN (Pexels or Sanity) to an exact size, for share cards and structured data. */
export const cropped = (src: string, width: number, height: number) =>
  `${src.replace(/[?&]w=\d+.*$/, "")}${src.includes("cdn.sanity.io") ? "?" : "&"}w=${width}&h=${height}&fit=crop`;

/** Photo used by a `<Media>` slot that is only given a tone. */
export const tonePhotos: Record<Tone, string> = {
  ink: photos.code, mono: photos.desk, steel: photos.teamTable, sand: photos.developer, fire: photos.coral,
  crimson: photos.coral, neon: photos.servers, sunset: photos.fluid, forest: photos.codeB, rose: photos.review,
  gold: photos.wireframe, bonsai: photos.whiteboard, aurora: photos.shapes,
};

const poster = (file: string) => `https://images.pexels.com/videos/${file}?auto=compress&cs=tinysrgb&w=1280`;

export const videos = {
  typing: { src: "https://videos.pexels.com/video-files/39006644/16598108_960_540_25fps.mp4", poster: poster("39006644/ai-close-up-code-coding-39006644.jpeg") },
  night: { src: "https://videos.pexels.com/video-files/31155915/13312022_1280_720_60fps.mp4", poster: poster("31155915/coding-31155915.jpeg") },
  office: { src: "https://videos.pexels.com/video-files/6804123/6804123-sd_960_506_25fps.mp4", poster: poster("6804123/pexels-photo-6804123.jpeg") },
};

/** People seen from behind or in silhouette: not identifiable, so they can sit beside demo reviews. */
export const people = {
  headphones: "https://images.pexels.com/photos/5692903/pexels-photo-5692903.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop",
  redRoom: "https://images.pexels.com/photos/12812695/pexels-photo-12812695.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop",
  coder: "https://images.pexels.com/photos/7988089/pexels-photo-7988089.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop",
  silhouette: "https://images.pexels.com/photos/8780706/pexels-photo-8780706.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop",
  profile: "https://images.pexels.com/photos/1382513/pexels-photo-1382513.jpeg?auto=compress&cs=tinysrgb&w=900&h=900&fit=crop",
};

/** Wide pictures shown above the client words and featured news sections. */
export const banners = {
  meeting: photos.teamTable,
  studio: photos.officeA,
};

import type { PortableTextBlock } from "@portabletext/react";

/** One piece of article text, as Sanity stores it (Portable Text). */
export type Block = PortableTextBlock | { _type: string; _key: string; [field: string]: unknown };

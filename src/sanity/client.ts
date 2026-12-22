import { createClient } from "@sanity/client";

/** The project ID and dataset are not secrets: the free plan's published content is public. */
export const sanity = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "kaub0v3s",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2026-02-01",
  useCdn: true,
  perspective: "published",
});

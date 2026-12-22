/** Finds an entry by slug, with the entries around it (the list wraps at both ends). */
export function findBySlug<T extends { slug: string }>(list: readonly T[], slug: string) {
  const index = list.findIndex((entry) => entry.slug === slug);
  if (index < 0) return null;
  const at = (offset: number) => list[(index + offset + list.length) % list.length];
  return { item: list[index], prev: at(-1), next: at(1), at };
}

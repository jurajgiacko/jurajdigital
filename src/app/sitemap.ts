import type { MetadataRoute } from "next";
import { notes } from "@/data/notes";

export default function sitemap(): MetadataRoute.Sitemap {
  const published = notes.filter((note) => !note.draft);

  return [
    {
      url: "https://juraj.digital",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...(published.length
      ? [{ url: "https://juraj.digital/zapisnik", lastModified: new Date() }]
      : []),
    ...published.map((note) => ({
      url: `https://juraj.digital/zapisnik/${note.slug}`,
      lastModified: new Date(note.date),
    })),
  ];
}

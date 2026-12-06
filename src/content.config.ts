// Content collections: business facts and copy live in src/data/*.json, not in components.
// Add one collection per repeating section (services, reviews, gallery...), e.g.:
//   const services = defineCollection({ loader: file('src/data/services.json'), schema: z.object({ ... }) });
// https://docs.astro.build/en/guides/content-collections/
import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

/** Real facts from PRODUCT.md, used exactly. Empty string = the client has none; hide that link. */
const site = defineCollection({
  loader: file('src/data/site.json', { parser: (text) => [{ id: 'site', ...JSON.parse(text) }] }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    seo: z.object({ title: z.string(), description: z.string() }),
    phone: z.string(),
    email: z.string(),
    address: z.string(),
    facebook: z.string(),
    messenger: z.string(),
    instagram: z.string(),
    whatsapp: z.string(),
  }),
});

export const collections = { site };

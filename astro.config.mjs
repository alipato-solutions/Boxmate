// @ts-check
import { defineConfig } from 'astro/config';

// Demo site. The PM sets `site` to the client's real domain if one exists in PRODUCT.md;
// otherwise it stays on this reserved, never-resolving domain.
export default defineConfig({
  site: 'https://example.invalid',
  output: 'static',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
  image: { responsiveStyles: false },
  devToolbar: { enabled: false },
});

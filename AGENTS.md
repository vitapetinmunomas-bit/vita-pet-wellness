# Project architecture
- Preserve the existing one-page TanStack Start layout and legacy section anchors during rebranding, so previously shared section links continue to work.
- Keep commercial facts and the public canonical origin (https://ziwapets.cl, set by the owner) in src/lib/product.ts, so contact, UI, metadata and sitemap share one source of truth.
- Contact and launch interest use explicit mailto links, not simulated submissions, because no backend mailing or signup service is connected.
- Sitemaps derive public paths from route staticData.sitemap through the versioned helper, so additions require an explicit indexing decision.
- Store official media as CDN pointer imports and retain the small public favicon as a direct file, so image binaries do not enlarge source deliveries.

import { waitUntil } from "cloudflare:workers";
import { purgePages, servePage, type PageCache } from "./page-cache";

/**
 * `caches.default`, or null where there is none to use: in `vite dev` (a page must show a
 * code or seed change at once) and in any runtime that does not provide it. With null,
 * every request is rendered exactly as before this cache existed.
 */
function edgeCache(): PageCache | null {
  if (import.meta.env.DEV) return null;
  try {
    const store = (globalThis as { caches?: { default?: Cache } }).caches?.default;
    if (!store) return null;
    return {
      match: (key) => store.match(key),
      put: (key, response) => store.put(key, response),
      delete: (key) => store.delete(key),
    };
  } catch {
    return null;
  }
}

export function serveAtEdge(request: Request, render: () => Promise<Response>): Promise<Response> {
  return servePage(request, { cache: edgeCache(), waitUntil, render });
}

/**
 * Called by every admin write after it succeeds, and awaited, so the owner's next request
 * renders from D1. `request` is the write itself: the pages are purged on the host the
 * admin was used on. `cache.delete` only reaches the data centre that handled the write;
 * elsewhere a copy lives out its TTL.
 */
export async function purgeProjectPages(request: Request, ...slugs: string[]): Promise<void> {
  await purgePages(edgeCache(), new URL(request.url).origin, slugs);
}

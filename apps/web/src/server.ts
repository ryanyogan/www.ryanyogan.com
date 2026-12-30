import { createServerEntry } from "@tanstack/react-start/server-entry";
import { createStartHandler, defaultStreamHandler } from "@tanstack/react-start/server";
import { serveAtEdge } from "./lib/page-cache-edge";
import { trailingSlashRedirect } from "./lib/trailing-slash";

const render = createStartHandler(defaultStreamHandler);

// Give each background revalidation its own router lifecycle. Calling next() from
// middleware after returning the stale copy aborts the in-flight server match.
export default createServerEntry({
  fetch(request, options) {
    return (
      trailingSlashRedirect(request) ?? serveAtEdge(request, async () => render(request, options))
    );
  },
});

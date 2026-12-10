import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { afterEach, describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { getRouter } from "@/router";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  afterEach(() => {
    window.history.replaceState(null, "", "/");
  });

  it("reads a chapter and roll search from hash history in a hosting subfolder", () => {
    window.history.replaceState(null, "", "/repo-name/#/experience?roll=1");
    const router = getRouter();

    expect(router.history.location.pathname).toBe("/experience");
    expect(router.history.location.search).toBe("?roll=1");
    expect(router.matchRoutes(router.history.location.pathname).at(-1)?.routeId).toBe("/experience");
    expect(router.history.createHref("/work")).toBe("/repo-name/#/work");
    router.history.destroy();
  });

  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

import { workSections } from "@repo/shared";
import { describe, expect, it } from "vitest";
import { absoluteUrl, jsonLd, personNode, projectNode, safeJson, seo } from "./seo";

describe("absoluteUrl", () => {
  it("has one form: no trailing slash except the root", () => {
    expect(absoluteUrl("/")).toBe("https://ryanyogan.com/");
    expect(absoluteUrl("")).toBe("https://ryanyogan.com/");
    expect(absoluteUrl("/work")).toBe("https://ryanyogan.com/work");
    expect(absoluteUrl("/work/")).toBe("https://ryanyogan.com/work");
  });
});

describe("safeJson", () => {
  it("cannot close a script element and still parses to the same value", () => {
    const value = { name: `</script><script>alert(1)</script><!-- & \u2028 "q"` };
    const out = safeJson(value);
    expect(out).not.toMatch(/[<>&\u2028\u2029]/);
    expect(JSON.parse(out)).toEqual(value);
  });
});

describe("structured data", () => {
  it("describes the person with the employer and title /work states, and no gmail address", () => {
    const person = personNode();
    expect(person.name).toBe("Ryan Yogan");
    expect(person.mainEntityOfPage).toBe(absoluteUrl("/work"));
    expect(person.sameAs).toEqual([
      "https://github.com/ryanyogan",
      "https://linkedin.com/in/ryanyogan",
    ]);
    // The owner approved naming Chromatic (2026-10-05). Both values are the current role
    // in the /work timeline, and nothing else about the employer is said.
    const current = workSections[0].roles[0];
    expect(current.dates).toMatch(/Present$/);
    expect(person.jobTitle).toBe(current.title);
    expect(person.worksFor).toEqual({
      "@type": "Organization",
      name: current.company,
      url: "https://www.chromatic.com",
    });
    expect(person).not.toHaveProperty("email");
    expect(JSON.stringify(person)).not.toMatch(/gmail|procore|sonian/i);
  });

  it("is source code only for a project with a public repository", () => {
    const base = {
      slug: "x",
      title: "X",
      tagline: "An x.",
      tech: ["TypeScript", "Cloudflare Workers"],
    };
    const code = projectNode({ ...base, github: "https://github.com/ryanyogan/x" });
    expect(code["@type"]).toBe("SoftwareSourceCode");
    expect(code["@id"]).toBe(`${absoluteUrl("/projects/x")}#project`);
    expect(code.mainEntityOfPage).toEqual({
      "@type": "WebPage",
      "@id": absoluteUrl("/projects/x"),
    });
    expect(code.codeRepository).toBe("https://github.com/ryanyogan/x");
    expect(code.programmingLanguage).toEqual(["TypeScript"]);
    expect(code.keywords).toBe("Cloudflare Workers");
    const work = projectNode(base);
    expect(work["@type"]).toBe("CreativeWork");
    expect(work).not.toHaveProperty("codeRepository");
    expect(work).not.toHaveProperty("programmingLanguage");
  });

  it("is one @graph per page", () => {
    const block = jsonLd(personNode());
    expect(block.type).toBe("application/ld+json");
    expect(JSON.parse(block.children)["@graph"]).toHaveLength(1);
  });
});

describe("seo", () => {
  it("uses the same URL for canonical and og:url", () => {
    const head = seo({
      title: "T",
      description: "D",
      path: "/projects/",
      image: { path: "/og/projects/x.png?v=1", alt: "A card" },
    });
    expect(head.links).toEqual([{ rel: "canonical", href: "https://ryanyogan.com/projects" }]);
    expect(head.meta).toContainEqual({
      property: "og:url",
      content: "https://ryanyogan.com/projects",
    });
    expect(head.meta).toContainEqual({ property: "og:type", content: "website" });
    expect(head.meta).toContainEqual({ name: "author", content: "Ryan Yogan" });
    expect(head.meta).toContainEqual({ name: "robots", content: "max-image-preview:large" });
    expect(head.scripts).toEqual([]);
  });

  it("carries the post byline and the headline without the site suffix into social tags", () => {
    const { meta } = seo({
      title: "A post · Ryan Yogan",
      ogTitle: "A post",
      author: "Human + AI",
      description: "An experiment.",
      path: "/writing/post",
      image: { path: "/og/post.png", alt: "A post" },
    });
    expect(meta).toContainEqual({ name: "author", content: "Human + AI" });
    expect(meta).toContainEqual({ name: "twitter:title", content: "A post" });
    expect(meta).toContainEqual({ name: "twitter:description", content: "An experiment." });
  });

  it("names the preview image with an absolute URL, its size, type and alt text", () => {
    const head = seo({
      title: "T",
      description: "D",
      path: "/work",
      image: { path: "/og/projects/x.png?v=1", alt: "A card" },
    });
    const url = "https://ryanyogan.com/og/projects/x.png?v=1";
    for (const tag of [
      { property: "og:image", content: url },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "A card" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: url },
    ]) {
      expect(head.meta).toContainEqual(tag);
    }
  });
});

// Content integrity tests for the TUT Colour Fun Run site.
// Run with: npm test  (Node 22.18+ / 24+, uses native TypeScript type-stripping)
import test from "node:test";
import assert from "node:assert/strict";
import {
  site,
  event,
  highlights,
  links,
  contact,
  socials,
  navLinks,
  about,
  blogPosts,
  podcast,
} from "../src/lib/content.ts";

test("site identity and origin", () => {
  assert.equal(site.name, "TUT Colour Fun Run 2026");
  assert.equal(site.locale, "en_ZA");
  assert.match(site.url, /^https:\/\/[a-z0-9.-]+$/i);
});

test("event date, venue and fees are complete", () => {
  assert.equal(event.date, "21 October 2026");
  assert.ok(!Number.isNaN(Date.parse(event.startISO)), "startISO must be a valid date");
  assert.ok(!Number.isNaN(Date.parse(event.endISO)), "endISO must be a valid date");
  assert.ok(Date.parse(event.startISO) < Date.parse(event.endISO));
  assert.match(event.venue, /Tshwane University of Technology/);
  assert.match(event.distance, /5\s?km/i);
  assert.equal(event.entryFees.length, 2);
  assert.deepEqual(
    event.entryFees.map((fee) => fee.price),
    ["R20", "R50"],
  );
  assert.equal(event.eventFlow.length, 3);
});

test("registration and contact links are usable", () => {
  assert.match(links.register, /^https:\/\/docs\.google\.com\/forms\//);
  assert.match(contact.email, /@tut\.ac\.za$/);
  assert.match(contact.phoneHref, /^tel:\+?\d+$/);
  assert.ok(socials.length > 0 && socials.every((s) => s.href.startsWith("https://")));
  assert.ok(navLinks.some((l) => l.href === "/"));
  assert.ok(about.goals.length > 0);
  assert.ok(highlights.length > 0);
});

test("blog posts have required fields and assets", () => {
  assert.ok(blogPosts.length > 0);
  for (const post of blogPosts) {
    assert.ok(post.slug, "post needs a slug");
    assert.ok(post.title && post.excerpt && post.body && post.date);
    assert.match(post.pdf, /^\/blog\/.+\.pdf$/);
  }
  assert.ok(blogPosts.some((p) => p.slug === "behind-the-scenes"));
});

test("podcast episode points to HLS stream and MP4 fallback", () => {
  assert.ok(podcast.episodes.length > 0);
  const episode = podcast.episodes[0];
  assert.match(episode.video, /master\.m3u8$/);
  assert.match(episode.poster, /\.(jpe?g|png|webp)$/);
  assert.match(episode.fallbackMp4, /\.mp4$/);
});

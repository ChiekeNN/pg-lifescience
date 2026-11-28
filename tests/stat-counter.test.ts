import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { StatBand } from "../src/components/sections/StatBand";
import { getCounterProgress } from "../src/components/ui/StatCounter";

test("count-up progress stays within bounds for delayed frames", () => {
  assert.equal(getCounterProgress(900, 1000, 1600), 0);
  assert.equal(getCounterProgress(1800, 1000, 1600), 0.5);
  assert.equal(getCounterProgress(3000, 1000, 1600), 1);
  assert.equal(getCounterProgress(1000, 1000, 0), 1);
});

test("stat text uses the requested tone for light and dark backgrounds", async () => {
  const darkText = renderToStaticMarkup(await StatBand({ keys: ["placements"], tone: "dark" }));
  const lightText = renderToStaticMarkup(await StatBand({ keys: ["placements"], tone: "light" }));
  assert.match(darkText, /text-ink-900/);
  assert.doesNotMatch(darkText, /text-white/);
  assert.match(lightText, /text-white/);
  assert.doesNotMatch(lightText, /text-ink-900/);
});

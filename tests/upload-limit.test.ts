import assert from "node:assert/strict";
import { test } from "node:test";
import { MAX_CV_BYTES, MAX_CV_SIZE_MB } from "../src/lib/validation";

test("CV uploads leave room for multipart fields below Vercel's default body limit", () => {
  assert.equal(MAX_CV_SIZE_MB, 4);
  assert.equal(MAX_CV_BYTES, 4 * 1024 * 1024);
  assert.ok(MAX_CV_BYTES + 64 * 1024 < 4.5 * 1000 * 1000);
});

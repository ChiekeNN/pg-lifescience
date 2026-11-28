import assert from "node:assert/strict";
import { after, test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NextRequest } from "next/server";
import { getDb, isDatabaseConfigured } from "../src/db";
import { getPublishedPlacements, getPublishedTestimonials } from "../src/lib/content-db";
import { getStats } from "../src/lib/stats";
import { auth, isAdminConfigured } from "../src/lib/auth";
import { ensureSeedData } from "../src/lib/seed";
import { AvailableConsultantForm } from "../src/components/forms/AvailableConsultantForm";
import { GET as health } from "../src/app/api/health/route";
import { POST as contact } from "../src/app/api/contact/route";
import { GET as authGet, POST as authPost } from "../src/app/api/auth/[...nextauth]/route";

const previousDatabaseUrl = process.env.DATABASE_URL;
const previousAuthSecret = process.env.AUTH_SECRET;
delete process.env.DATABASE_URL;
delete process.env.AUTH_SECRET;
after(() => {
  if (previousDatabaseUrl === undefined) delete process.env.DATABASE_URL;
  else process.env.DATABASE_URL = previousDatabaseUrl;
  if (previousAuthSecret === undefined) delete process.env.AUTH_SECRET;
  else process.env.AUTH_SECRET = previousAuthSecret;
});

test("database clients are created lazily and seed data is skipped", async () => {
  assert.equal(isDatabaseConfigured(), false);
  assert.throws(() => getDb(), /DATABASE_URL is required/);
  await ensureSeedData();
});

test("public pages use fallback content without a database", async () => {
  assert.ok((await getPublishedTestimonials()).length > 0);
  assert.ok((await getPublishedPlacements()).length > 0);
  assert.equal((await getStats(["placements"])).length, 1);
  const html = renderToStaticMarkup(createElement(AvailableConsultantForm, { tone: "light" }));
  assert.match(html, /Online enquiries are temporarily unavailable/);
  assert.match(html, /mailto:info@pglifesciences.com/);
  assert.doesNotMatch(html, /<form/);
});

test("health and contact APIs report unavailable rather than accepting data", async () => {
  const healthResponse = await health();
  assert.equal(healthResponse.status, 503);
  assert.deepEqual(await healthResponse.json(), { ok: false, reason: "database_not_configured" });

  const request = new Request("https://example.test/api/contact", { method: "POST", body: new FormData() });
  const contactResponse = await contact(request);
  assert.equal(contactResponse.status, 503);
  assert.equal((await contactResponse.json()).ok, false);
});

test("staff authentication fails closed when the database or a valid secret is absent", async () => {
  assert.equal(isAdminConfigured(), false);
  assert.equal(await auth(), null);
  const getResponse = await authGet(new NextRequest("https://example.test/api/auth/session"));
  assert.equal(getResponse.status, 503);
  const postResponse = await authPost(new NextRequest("https://example.test/api/auth/callback/credentials", { method: "POST" }));
  assert.equal(postResponse.status, 503);

  process.env.DATABASE_URL = "postgresql://example:example@localhost:5432/example";
  assert.equal(isAdminConfigured(), false);
  assert.equal((await authGet(new NextRequest("https://example.test/api/auth/session"))).status, 503);
  process.env.AUTH_SECRET = "short";
  assert.equal(isAdminConfigured(), false);
  assert.equal(await auth(), null);
  delete process.env.DATABASE_URL;
  delete process.env.AUTH_SECRET;
});

import assert from "node:assert/strict";
import { test } from "node:test";
import { getAuthSecret, getInitialAdminCredentials } from "../src/lib/security-config";

test("session signing never falls back to a public secret", () => {
  assert.throws(() => getAuthSecret({}), /AUTH_SECRET must be/);
  assert.throws(() => getAuthSecret({ AUTH_SECRET: "  " }), /AUTH_SECRET must be/);
  assert.throws(() => getAuthSecret({ AUTH_SECRET: "short-secret" }), /AUTH_SECRET must be/);
  const secret = "a-test-secret-at-least-32-characters-long";
  assert.equal(getAuthSecret({ AUTH_SECRET: secret }), secret);
});

test("admin seeding has no default credentials", () => {
  assert.equal(getInitialAdminCredentials({}), null);
  assert.equal(getInitialAdminCredentials({ ADMIN_EMAIL: "admin@example.com" }), null);
  assert.equal(getInitialAdminCredentials({ ADMIN_PASSWORD: "long-test-password" }), null);
  assert.equal(getInitialAdminCredentials({ ADMIN_EMAIL: "not-an-email", ADMIN_PASSWORD: "long-test-password" }), null);
});

test("admin seeding rejects empty, short and the old publicly known password", () => {
  for (const password of ["  ", "short", "PGLS-Admin-2024"]) {
    assert.equal(getInitialAdminCredentials({ ADMIN_EMAIL: "admin@example.com", ADMIN_PASSWORD: password }), null);
  }
});

test("admin seeding normalizes the email but preserves the chosen password", () => {
  const password = "  a-long-test-password  ";
  assert.deepEqual(getInitialAdminCredentials({ ADMIN_EMAIL: " Admin@Example.com ", ADMIN_PASSWORD: password }), {
    email: "admin@example.com",
    password,
  });
});

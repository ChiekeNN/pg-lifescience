import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { TeamCard } from "../src/components/cards/TeamCard";
import { teamMembers } from "../src/content/whyUs";
import { socialImage } from "../src/lib/siteConfig";
import WhyUsPage from "../src/app/why-us/page";

const root = process.cwd();
const sourceRoot = join(root, "src");
const publicRoot = join(root, "public");

function sourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return /\.(tsx?|css)$/.test(entry.name) ? [path] : [];
  });
}

test("every local image reference has a non-empty file with the correct format", () => {
  const references = new Set<string>();
  for (const file of sourceFiles(sourceRoot)) {
    const source = readFileSync(file, "utf8");
    for (const match of source.matchAll(/\/images\/[\w.-]+\.(?:jpe?g|png|webp|svg)/gi)) {
      references.add(match[0]);
    }
  }
  assert.ok(references.size >= 10, "expected the site's referenced image assets");

  for (const reference of references) {
    const path = join(publicRoot, reference.slice(1));
    assert.ok(statSync(path).size > 0, `${reference} is empty`);
    const bytes = readFileSync(path);
    if (/\.jpe?g$/i.test(reference)) {
      assert.equal(bytes.subarray(0, 3).toString("hex"), "ffd8ff", `${reference} is not a JPEG`);
    } else if (/\.png$/i.test(reference)) {
      assert.equal(bytes.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", `${reference} is not a PNG`);
    }
  }
});

test("branded favicons include an SVG, a multi-size ICO and an Apple icon", () => {
  const svg = readFileSync(join(sourceRoot, "app/icon.svg"), "utf8");
  assert.match(svg, /<svg\b/);
  assert.match(svg, /#0a2540/i);

  const ico = readFileSync(join(sourceRoot, "app/favicon.ico"));
  assert.equal(ico.readUInt16LE(0), 0);
  assert.equal(ico.readUInt16LE(2), 1);
  const count = ico.readUInt16LE(4);
  assert.ok(count >= 3);
  for (let index = 0; index < count; index++) {
    const entry = 6 + index * 16;
    const length = ico.readUInt32LE(entry + 8);
    const offset = ico.readUInt32LE(entry + 12);
    assert.ok(offset + length <= ico.length);
    assert.equal(ico.subarray(offset, offset + 8).toString("hex"), "89504e470d0a1a0a");
  }

  const apple = readFileSync(join(sourceRoot, "app/apple-icon.png"));
  assert.equal(apple.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
  assert.equal(apple.readUInt32BE(16), 180);
  assert.equal(apple.readUInt32BE(20), 180);
});

test("social preview metadata points at bundled images", () => {
  for (const path of ["/images/hero-lab.jpg", "/images/sectors-lab.jpg", "/images/why-us-lab.jpg", "/images/success-hero.jpg"]) {
    const image = socialImage(path);
    assert.ok(existsSync(join(root, "public", path)));
    assert.ok(image.url.endsWith(path));
    assert.equal(image.width, 1376);
    assert.equal(image.height, 768);
  }
});

test("the team and career sections omit the removed wording", async () => {
  const previousDatabaseUrl = process.env.DATABASE_URL;
  delete process.env.DATABASE_URL;
  try {
    const html = renderToStaticMarkup(await WhyUsPage());
    const heading = html.indexOf("Senior consultants, not hand-offs");
    assert.ok(heading >= 0);
    const start = html.lastIndexOf("<section", heading);
    const end = html.indexOf("</section>", heading);
    assert.ok(start >= 0 && end > start);
    const teamSection = html.slice(start, end);
    assert.match(teamSection, /portraits are AI-generated and the profiles are placeholders, not actual staff/i);
    assert.doesNotMatch(teamSection, /illustrative/i);

    const careerHeading = html.indexOf("Supporting Your Career Growth");
    assert.ok(careerHeading >= 0);
    const careerStart = html.lastIndexOf("<section", careerHeading);
    const careerEnd = html.indexOf("</section>", careerHeading);
    assert.ok(careerStart >= 0 && careerEnd > careerStart);
    const careerSection = html.slice(careerStart, careerEnd);
    assert.doesNotMatch(careerSection, /AI-generated illustrative portrait/i);
    assert.match(careerSection, /alt="AI-generated placeholder portrait of a life sciences professional"/);
  } finally {
    if (previousDatabaseUrl === undefined) delete process.env.DATABASE_URL;
    else process.env.DATABASE_URL = previousDatabaseUrl;
  }
});

test("placeholder portraits are accessibly labeled without a photo badge", () => {
  const member = {
    name: "Example Person",
    role: "Consultant",
    image: "/images/team-1.jpg",
    bio: "Example biography",
    linkedin: "https://example.com",
  };
  const illustrative = renderToStaticMarkup(createElement(TeamCard, {
    member: { ...member, imageIsIllustrative: true },
    index: 0,
  }));
  assert.match(illustrative, /alt="AI-generated placeholder portrait for Example Person"/);
  assert.doesNotMatch(illustrative, /illustrative/i);
  for (const entry of teamMembers) {
    if (/^\/images\/team-[1-4]\.jpg$/.test(entry.image)) {
      assert.equal(entry.imageIsIllustrative, true, `${entry.image} must be marked illustrative`);
    }
  }

  const approved = renderToStaticMarkup(createElement(TeamCard, { member, index: 0 }));
  assert.match(approved, /alt="Example Person, Consultant"/);
  assert.doesNotMatch(approved, /illustrative/i);
});

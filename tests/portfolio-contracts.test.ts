import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROFILE, getCertificationById, parseLocale } from '../src/content/profile.ts';
import { DICTIONARY } from '../src/content/dictionary.ts';
import { PROJECTS, getAdjacentProject, getProjectBySlug } from '../src/content/projects.ts';
import { resolveScenePreset } from '../src/lib/scene-presets.ts';

test('parseLocale enforces safe fallback to id on unknown input', () => {
  assert.equal(parseLocale('en'), 'en');
  assert.equal(parseLocale('id'), 'id');
  assert.equal(parseLocale(null), 'id');
  assert.equal(parseLocale('fr'), 'id');
  assert.equal(parseLocale('<script>'), 'id');
});

test('PROJECTS maintains unique slugs and complete bilingual id/en copy', () => {
  assert.ok(PROJECTS.length >= 3, 'Expected at least 3 showcase projects');
  const seenSlugs = new Set<string>();

  for (const project of PROJECTS) {
    assert.match(project.slug, /^[a-z0-9-]+$/);
    assert.equal(seenSlugs.has(project.slug), false, `Duplicate slug: ${project.slug}`);
    seenSlugs.add(project.slug);
    assert.ok(project.stack.length > 0, `Missing stack for ${project.slug}`);

    for (const locale of ['id', 'en'] as const) {
      const localized = project.copy[locale];
      assert.ok(localized.title.trim().length > 0);
      assert.ok(localized.category.trim().length > 0);
      assert.ok(localized.summary.trim().length > 0);
      assert.ok(localized.challenge.trim().length > 0);
      assert.ok(localized.outcome.trim().length > 0);
      assert.ok(localized.role.trim().length > 0);
    }
  }
});

test('getProjectBySlug and getAdjacentProject handle valid and unknown slugs safely', () => {
  const first = PROJECTS[0];
  assert.ok(first);
  assert.equal(getProjectBySlug(first.slug)?.slug, first.slug);
  assert.equal(getProjectBySlug('non-existent-slug'), undefined);

  const next = getAdjacentProject(first.slug);
  assert.ok(next);
  assert.notEqual(next.slug, first.slug);
  assert.equal(getAdjacentProject('unknown-slug')?.slug, first.slug);
});

test('resolveScenePreset returns deterministic 5-shape formations and blur states', () => {
  const home = resolveScenePreset('/');
  assert.equal(home.shapes.length, 5);
  assert.equal(home.blurPx, 0);

  const hoverFull = resolveScenePreset('/', { heroHover: 'full' });
  assert.equal(hoverFull.key, 'monogramDr');
  assert.equal(hoverFull.shapes.length, 5);
  assert.equal(hoverFull.blurPx, 0);

  const hoverNick = resolveScenePreset('/', { heroHover: 'nick' });
  assert.equal(hoverNick.key, 'monogramDr');
  assert.equal(hoverNick.shapes.length, 5);
  assert.equal(hoverNick.blurPx, 0);

  const menu = resolveScenePreset('/work', { isMenuOpen: true });
  assert.equal(menu.key, 'menu');
  assert.equal(menu.blurPx, 0);

  const work = resolveScenePreset('/work');
  assert.equal(work.key, 'work');
  assert.ok(work.blurPx > 0);

  const detail = resolveScenePreset('/work/danu-interactive-3d-studio', {
    accentOverride: { primary: '#112233', secondary: '#445566' },
  });
  assert.equal(detail.key, 'workDetail');
  assert.equal(detail.primaryAccent, '#112233');
  assert.equal(detail.secondaryAccent, '#445566');

  for (const route of ['/about', '/contact', '/404']) {
    const preset = resolveScenePreset(route);
    assert.equal(preset.shapes.length, 5);
  }
});

test('PROFILE and DICTIONARY contain verified CV identity without placeholder tokens', () => {
  assert.equal(PROFILE.fullName, 'Mochamad Danu Rizkyarto');
  assert.equal(PROFILE.displayName, 'Danu Rizkyarto');
  assert.equal(PROFILE.email, 'Rizkyartodanu@gmail.com');
  assert.ok(PROFILE.experience.length >= 3);
  assert.ok(PROFILE.education.length >= 2);
  assert.ok(PROFILE.publications.length >= 1);
  assert.equal(PROFILE.certifications.length, 7);
  assert.equal(PROFILE.socials[0]?.handle, '@MassDann');
  const publicDir = path.resolve(process.cwd(), 'public');
  const portraitPath = path.join(publicDir, PROFILE.photoUrl.replace(/^\//, ''));
  assert.equal(fs.existsSync(portraitPath), true, `Missing portrait image: ${portraitPath}`);
  const cvPath = path.join(publicDir, PROFILE.cvUrl.replace(/^\//, ''));
  assert.equal(fs.existsSync(cvPath), true, `Missing CV PDF file: ${cvPath}`);
  assert.equal(fs.readFileSync(cvPath).subarray(0, 5).toString('ascii'), '%PDF-', 'Invalid CV PDF header');
  const referencedPreviewFiles = new Set<string>();

  const assertPreviewWebp = (url: string) => {
    assert.match(url, /^\/certificates\/[a-z0-9-]+\.webp$/);
    const filePath = path.join(publicDir, url.replace(/^\//, ''));
    assert.equal(fs.existsSync(filePath), true, `Missing certificate preview file: ${filePath}`);
    const data = fs.readFileSync(filePath);
    assert.ok(data.length > 1024, `Preview file unexpectedly small: ${url}`);
    assert.equal(data.subarray(0, 4).toString('ascii'), 'RIFF', `Invalid RIFF header: ${url}`);
    assert.equal(data.subarray(8, 12).toString('ascii'), 'WEBP', `Invalid WEBP signature: ${url}`);
    referencedPreviewFiles.add(path.basename(filePath));
  };

  for (const cert of PROFILE.certifications) {
    assert.ok(cert.previewPages.length >= 1, `Missing preview pages for ${cert.id}`);
    for (const pageUrl of cert.previewPages) {
      assertPreviewWebp(pageUrl);
    }
    assert.ok(cert.title.id.trim().length > 0);
    assert.ok(cert.title.en.trim().length > 0);
  }
  assert.ok(PROFILE.achievements.length >= 2);
  for (const achievement of PROFILE.achievements) {
    if (achievement.certificateId) {
      assert.ok(
        getCertificationById(achievement.certificateId),
        `Unknown achievement certificateId: ${achievement.certificateId}`,
      );
    }
  }
  for (const project of PROJECTS) {
    if (project.previewImage) {
      const previewImgPath = path.join(publicDir, project.previewImage.replace(/^\//, ''));
      assert.equal(fs.existsSync(previewImgPath), true, `Missing project preview image: ${previewImgPath}`);
    }
    if (project.certificateId) {
      assert.ok(
        getCertificationById(project.certificateId),
        `Unknown project certificateId: ${project.certificateId}`,
      );
    }
    if (project.liveUrl) {
      assert.doesNotMatch(project.liveUrl, /\.pdf$/i, 'Public project links must not expose raw downloadable PDFs');
    }
  }

  const diskCertFiles = fs.readdirSync(path.join(publicDir, 'certificates')).sort();
  for (const filename of diskCertFiles) {
    assert.doesNotMatch(filename, /\.(pdf|zip)$/i, `Raw downloadable archive/PDF forbidden in public/certificates: ${filename}`);
  }
  assert.deepEqual(diskCertFiles, Array.from(referencedPreviewFiles).sort());

  for (const locale of ['id', 'en'] as const) {
    const serialized = JSON.stringify(DICTIONARY[locale]);
    assert.doesNotMatch(serialized, /lorem ipsum|todo|tbd/i);
    assert.doesNotMatch(serialized, /895-3327|tel:/i, 'Personal phone number must not appear in public copy');
    assert.doesNotMatch(serialized, /\u2014/, 'Em-dash slop forbidden in DICTIONARY');
  }
  assert.doesNotMatch(JSON.stringify(PROFILE), /\u2014/, 'Em-dash slop forbidden in PROFILE');
  assert.doesNotMatch(JSON.stringify(PROJECTS), /\u2014/, 'Em-dash slop forbidden in PROJECTS');
  assert.doesNotMatch(JSON.stringify(PROFILE.socials), /tel:|phone|895-3327/i);
});

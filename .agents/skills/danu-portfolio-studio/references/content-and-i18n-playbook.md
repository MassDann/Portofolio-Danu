# Content and Bilingual (`ID` / `EN`) Playbook

Reference guide for updating Mochamad Danu Rizkyarto's profile, resume metadata, and portfolio projects.

## 1. Profile Single Source of Truth (`src/content/profile.ts`)

`profile.ts` exports a strongly typed ` PROFILE` constant containing:
- Full name (`Mochamad Danu Rizkyarto`), short handle (`Danu`), and domain brand (`danu / mochamad danu rizkyarto`).
- Location (`Depok, Jawa Barat, Indonesia`).
- Direct email (`Rizkyartodanu@gmail.com`), phone (`+62 895-3327-93777`), GitHub (`@MassDann`), and LinkedIn (`danu-rizkyarto-0619493a8`).
- Education, professional experience, leadership, publications (DOI), registered copyright achievements, certifications, and technical skill groups matching Danu's verified CV.
- Resume path (`/resume-mochamad-danu-rizkyarto.pdf` or printable `/about` summary trigger).

## 2. Project Schema (`src/content/projects.ts`)

Every project item in `PROJECTS` must satisfy the `PortfolioProject` TypeScript interface:

```ts
export interface LocalizedProjectCopy {
  title: string;
  category: string;
  summary: string;
  challenge: string;
  outcome: string;
  role: string;
}

export interface PortfolioProject {
  slug: string;
  indexLabel: string; // "01", "02", ...
  year: string;
  accentHex: string;  // Tints primary 3D shape on hover and detail view
  formationKey: 'prism' | 'orbit' | 'arch' | 'monolith';
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  copy: {
    id: LocalizedProjectCopy;
    en: LocalizedProjectCopy;
  };
}
```

## 3. Rules When Editing Content

1. **Bilingual Parity**: Every string added to `id` must have an equivalent natural translation in `en`. Do not leave empty strings or untranslated placeholders.
2. **No Placeholder Slop (`FE-014`)**: Never commit `Lorem ipsum`, `TBD`, `Sample Project`, or fake testimonials. When a live URL is not yet deployed, omit `liveUrl` cleanly so the UI renders project architecture specs instead of a dead link.
3. **Contrast Safety (`FE-009`)**: `accentHex` tints 3D objects and decorative indicators only; never use an unverified light pastel hex directly as body text color against a light studio background without meeting `4.5:1` contrast.
4. **Contract Test Verification**: Run `npm test` after every content update to validate slug uniqueness, non-empty bilingual fields, and valid `formationKey` mappings.

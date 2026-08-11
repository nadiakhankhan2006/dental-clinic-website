# Easyfix Clinic

Premium multi-doctor dental clinic website — one scrolling homepage.
React + TypeScript + Vite + Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Structure

Single page, sections in order, nav links are anchors (`#about`,
`#services`, etc.) that smooth-scroll to each section:

| Section        | Component                          | Status       |
|----------------|-------------------------------------|--------------|
| Home / Hero    | `src/components/Hero.tsx`           | Built        |
| Trust strip    | `src/components/TrustStrip.tsx`     | Built        |
| About          | `src/components/About.tsx`          | Built        |
| Services       | placeholder in `App.tsx`            | Not built    |
| Doctors        | placeholder in `App.tsx`            | Not built    |
| Reviews        | placeholder in `App.tsx`            | Not built    |
| Before & After | placeholder in `App.tsx`            | Not built    |
| FAQ            | placeholder in `App.tsx`            | Not built    |
| Contact        | placeholder in `App.tsx`            | Not built    |

Each future stage replaces one placeholder in `App.tsx` with a real
component, same pattern as `About.tsx`.

## Workflow

Don't delete your project folder between stages. Each stage only touches
a handful of files — replace just those in your existing repo, then:

```bash
git add .
git commit -m "stage N: <what changed>"
git push
```

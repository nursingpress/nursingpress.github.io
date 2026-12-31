# NursingPress

Academic nursing library and study portal hosted on GitHub Pages, featuring undergraduate (UG), postgraduate (PG), and case study resources alongside published academic material.

## Brand & Identity
- **Author:** Mrs. V. Sivaranjeni, B.Sc. (N), M.Sc. (N) – Medical Surgical Nursing, MBA
- **Affiliation:** Indirani College of Nursing, Puducherry
- **ORCID:** [0009-0008-0516-0149](https://orcid.org/0009-0008-0516-0149)
- **Color Palette:** Sapphire Navy (`#1B365D`), Deep Navy (`#0F223D`), Slate Ice (`#DCE6F2`), and Warm Brass (`#C59B27`)

## Featured Publication
- **Title:** *Nursing Research and Statistics* (1st Edition)
- **Storefront:** [View on Notion Press](https://notionpress.com/in/read/nursing-research-and-statistics)

## Repository Structure
- `index.html` — Main single-page application, compact navigation (`Home`, `UG`, `PG`, `Case Studies`, `Books`, `About Me`, `Privacy Policy`, `Disclaimer`), protected reader view, and automatic post loader.
- `topics.js` — Optional legacy fallback array (`const NURSING_TOPICS = [];`).
- `posts/manifest.json` — Index of published posts loaded automatically by `index.html`.
- `posts/<post-folder>/post.json` — Individual post metadata and HTML content.
- `posts/<post-folder>/images/` — Diagrams and figures belonging to that post.
- `logo.png` — NursingPress emblem displayed in the header.
- `book-cover.png` — Cover artwork displayed on the **Books** section.

## Adding a New Post (Without Editing `index.html`)
1. Create a folder under `posts/` (e.g., `posts/04-new-topic/images/`).
2. Add the post's images inside `images/` and create `post.json` inside the post folder.
3. Add the path `"posts/04-new-topic/post.json"` to `posts/manifest.json`.
4. Commit and push to GitHub.

## Educational Note
All study notes and case studies are provided strictly for academic reference and online reading; copying and printing are restricted inside the reader view.

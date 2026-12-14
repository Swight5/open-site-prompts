# What was checked

**Edition 1.0 · December 14, 2026**

The unit of coverage is one listing in the public [RecordMee gallery](https://recordmee.com/). A listing can be an entire homepage, one section or an animation study. Each has a separate prompt even when two listings share a visual.

## From gallery to brief

1. Inspect the home page in a temporary browser and follow the category navigation. The home feed can change order and reveals cards in batches, so counting its first screen would miss most designs.
2. Compare the card titles and preview paths across all 12 public category pages with the metadata the site ships to its browser. Both sets contain 537 listings. The [data file](../data/catalog.json) retains the source category, gallery title and listing ID. The library assigns stable numbers 001–537 independently of the zero-based source IDs. Find a reference by opening its linked category and searching for the title.
3. Examine public preview frames for the subject, scale, contrast, lettering and object placement. In 20 cases the video request returned HTTP 404. Those entries use the public poster and carry a visible label. Two of the poster files, 360 and 389, were identical. The prompts give them separate uses.
4. Sample five colors per entry. Start with a frequent color, then favor distinct shades with visible area. Order the results by approximate brightness. Compression, motion and the sampled moment affect the result. A sample is a starting palette, not a measured CSS token or a guarantee of contrast. The editor generates its own abstract covers.
5. Write a new brief with a proposed brand, purpose, first view, interaction and small-screen layout. Add reusable rendering guidance and a shared set of build checks. The editor, CLI and Markdown all use [one renderer](../src/prompt.js).

Only public references were used. No paid prompt text, private backend, original project files or gallery assets are distributed. A still frame cannot establish exact timing, offscreen pages, business logic or mobile behavior. The briefs propose those details where needed. No pixel-identical recreation is promised.

### Poster-only prompts

040, 057, 069, 074, 098, 101, 104, 117, 146, 151, 153, 156, 208, 254, 267, 298, 360, 389, 410 and 437.

### Inspection record

Reverse Engineer Anything captured the public browser session and analyzed three publicly delivered JavaScript files. The inspection IDs below identify the local evidence records. The captures contain third-party material and are excluded from the release.

| Record | Identifier |
| --- | --- |
| Browser observation | `ev_32aefa948289c5774304a43f64137e7d96f6e9f89a0c0af836aa4546ccff9258` |
| JavaScript analysis, three files parsed | `ev_3adef384320cf01d3b76ccdecf5a18cb31148a8997c35e901d646e62806abac5` |
| Analyzed directory SHA-256 | `1d4af46e0c4306f14ad8f421cc98f934270fa7ff99cbd5b76d7b6654fdbdc3e2` |

## Three fresh-chat builds

Each example began in a separate coding chat. The chats received a written prompt and delivery instructions, with no screenshot or gallery code. They tested and refined their own files. The shared prompt subsequently gained more explicit offline, color and viewport instructions. Ionwake also received a small navigation change so its detail view works inside the sandboxed preview. The examples illustrate the process. Repeating a prompt can produce a different result.

| Starting prompt | Brief used | Behavior exercised in Chrome |
| --- | --- | --- |
| [008 · Lumora](../prompts/3d/008-lumora.md) | Close match, suggested brand Ionwake | Three distinct studies, changing detail counts, return, motion control, About, PNG export |
| [019 · Glass Orb](../prompts/3d/019-glass-orb.md) | Close match, brand Dewline, a water quality exhibit for families exploring a science museum, action “Compare samples” | Four samples, changing measurements and trace, comparison picker, reset |
| [214 · Hot Sauce](../prompts/food-drink/214-hot-sauce.md) | Ask me, then choose defaults, keep the mustard background and bottle, add a local cart and checkout | Three heat levels, quantity change, checkout, empty cart and return |

### What the tests cover

- Run `npm test` for the entire catalog. Tests check identifiers, category totals, reference types, distinct briefs, palettes, three rendering modes, overrides, CLI behavior, generated Markdown and the embedded examples. Run `npm run build` after edits.
- Chrome was run offline with reduced motion at 1440×900, 768×1024, 390×844 and 320×568. Browser checks exercised the editor, filters, bookmarks, copying, downloads, embedded demos and the three standalone example flows. They checked for page errors, horizontal overflow and outgoing HTTP requests. The PNG export was checked at 390px.
- Only these three websites were generated in fresh chats. The catalog tests check the prompt text and build artifacts. They cannot measure the visual similarity of all 537 potential outputs. Physical devices and other browser engines were outside this run.

## How to check your own build

Compare the first screen with your reference at the same viewport. Check where the subject starts and ends, how much space the headline occupies, the line breaks and where the main action sits. Change one thing at a time. Then try the longest brand name, use only the keyboard, switch to reduced motion and repeat the main flow at 320px. Check the open panel and the return state as well as the first screen.

A useful follow-up prompt is included below.

> Compare my screenshot and the current build at the same dimensions. List the three most visible layout differences in order of impact. Keep my brand, copy and interactions. Fix those differences, then show what changed and which widths you actually checked.

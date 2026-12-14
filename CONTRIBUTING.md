# Contributing

A useful correction identifies the three-digit prompt number, what you saw and what should change. If a build behaves badly, include the browser, viewport and shortest way to reproduce it. Remove private details before sharing a prompt.

## Edit a brief

1. Change the corresponding entry in [data/catalog.json](data/catalog.json). Keep existing IDs stable. The gallery listing ID is separate from the library number.
2. Write original directions. Describe the position, scale, typography, lighting and contrast of the main subject. Name a control, its visible effect and a specific adjustment for narrow screens. Mark static-only references as `poster`.
3. Run `npm run build` and `npm test` with Node.js 18 or newer. Include updated generated files. If you rename a prompt, remove the obsolete Markdown file. Update the edition totals and tests when adding verified entries.
4. Open `index.html`, search for the entry, change its purpose and check all three modes. Include a short note about anything you could not verify.

The editor, Markdown and CLI use [the same renderer](src/prompt.js). Edit templates in `src/`. The HTML editor and the Markdown catalog are generated.

## What belongs here

Use public reference links, original prose, original code and assets you have permission to distribute. Keep paid prompts, third-party source, gallery captures, credentials and private chat logs out of submissions. Contributions are offered under the repository’s [MIT license](LICENSE).

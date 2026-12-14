# Open Site Prompts

**537 free, editable website prompts** across 12 categories. Pick a layout, bring your own subject and ask a coding chat to build it. Every prompt includes a visual composition, five sampled colors, an interaction to implement and a phone layout.

**[Open the editor](https://swight5.github.io/open-site-prompts/)** · [Browse all 537 prompts](CATALOG.md) · [Download the offline editor](https://github.com/Swight5/open-site-prompts/releases/download/v1.0.0/Open-Site-Prompts.html) · [MIT license](LICENSE)

## Three builds from fresh chats

Click a screenshot to try the finished site. Open its prompt to see how it was made or download a standalone copy that works offline.

| [008 · Ionwake](https://swight5.github.io/open-site-prompts/examples/ionwake.html) | [019 · Dewline](https://swight5.github.io/open-site-prompts/examples/dewline.html) | [214 · Scorchline](https://swight5.github.io/open-site-prompts/examples/scorchline.html) |
| --- | --- | --- |
| [![Blue vortex with glass beads](docs/ionwake.jpg)](https://swight5.github.io/open-site-prompts/examples/ionwake.html) | [![A glass drop on a measurement grid](docs/dewline.jpg)](https://swight5.github.io/open-site-prompts/examples/dewline.html) | [![A hot sauce bottle across a mustard hero](docs/scorchline.jpg)](https://swight5.github.io/open-site-prompts/examples/scorchline.html) |
| Switch orbital studies, inspect the parameters and export an image. | Compare four water samples and watch the glass droplet, readings and chart change together. | Choose a heat level, change quantities and complete a simulated checkout. |
| [Copy prompt 008](prompts/3d/008-lumora.md) · [Save HTML](https://github.com/Swight5/open-site-prompts/releases/download/v1.0.0/ionwake.html) | [Copy prompt 019](prompts/3d/019-glass-orb.md) · [Save HTML](https://github.com/Swight5/open-site-prompts/releases/download/v1.0.0/dewline.html) | [Copy prompt 214](prompts/food-drink/214-hot-sauce.md) · [Save HTML](https://github.com/Swight5/open-site-prompts/releases/download/v1.0.0/scorchline.html) |

[Watch the 24-second walkthrough](https://swight5.github.io/open-site-prompts/docs/demo.mp4) · [Download the video](https://github.com/Swight5/open-site-prompts/releases/download/v1.0.0/Open-Site-Prompts-Demo.mp4)

## Use the library

[![Open Site Prompts showing the library, Lumora palette, customization form and generated prompt](docs/library.png)](https://swight5.github.io/open-site-prompts/)

1. Open the [editor](https://swight5.github.io/open-site-prompts/) or the downloaded HTML file in your browser. You can also open `index.html` from a copy of this repository. Everything runs locally.
2. Press `/` to search for a name or a visual detail like “glass”, “filmstrip” or “orange”. On a phone, tap **Browse**.
3. Choose a mode. Fill in the details you care about and leave the rest blank.
4. Select **Copy prompt** and paste it into a new coding chat. Add your own assets or reference screenshot if you have them. The default request is a working, self-contained HTML file.

| Mode | What the chat will do |
| --- | --- |
| **Close match** | Follow the written composition, proportions and focal point. Apply your brand and content. |
| **Remix** | Carry the layout and interaction into a new subject, with original visuals and copy. |
| **Ask me** | Ask up to three questions and offer defaults. Reply “surprise me” to let it choose. |

Use **Style, stack and other details** to set a color direction, add requirements or choose React, Next.js or a site builder. **Save** bookmarks a listing in your browser where local storage is available. Use the download icon beside **Copy prompt** to keep your edits. Drafts last until you reload or close the editor.

You can also open any file in the [catalog](CATALOG.md) and copy the text block directly. No account, install or API key is required to browse or edit. Your chosen coding tool handles generation separately.

**Try a remix.** Choose 019, select **Remix**, set the brand to *Prism House*, the purpose to *a glassblowing workshop for beginners* and the action to *Choose a class*. The prompt asks the chat to carry the central glass sculpture and interactive readouts into your booking flow.

## Find a starting point

| Category | Prompts | Category | Prompts |
| --- | ---: | --- | ---: |
| [3D](prompts/3d/) | 55 | [Hotel & Travel](prompts/hotel-travel/) | 25 |
| [Agency](prompts/agency/) | 68 | [Industry](prompts/industry/) | 16 |
| [AI Product](prompts/ai-product/) | 55 | [Portfolio](prompts/portfolio/) | 45 |
| [Finance](prompts/finance/) | 35 | [Product](prompts/product/) | 70 |
| [Food & Drink](prompts/food-drink/) | 24 | [Real Estate](prompts/real-estate/) | 17 |
| [Health & Wellness](prompts/health-wellness/) | 22 | [SaaS](prompts/saas/) | 105 |

## Command line

With Node.js 18 or newer, run these commands in the repository. There are no runtime dependencies.

```sh
node src/cli.js --list glass
node src/cli.js 008
node src/cli.js 019 --mode remix --brand "Prism House" \
  --purpose "a glassblowing workshop for beginners" --action "Choose a class" > workshop.txt
node src/cli.js "Hot Sauce" --mode ask
node src/cli.js --help
```

The [catalog data](data/catalog.json), [prompt renderer](src/prompt.js) and [contribution guide](CONTRIBUTING.md) are available for anyone building their own tools.

## Coverage and rights

This independent community project covers the 537 public listings found in the [RecordMee gallery](https://recordmee.com/) on December 14, 2026. It uses 517 video previews and 20 static posters as visual references. Each listing links to its gallery category. Several listings share similar artwork.

The prompts are original interpretations. The suggested interactions, responsive layouts and example brands are design choices. Results vary by model and assets. Three examples were built in separate chats. All 537 prompts have automated checks. See the [method, tests and limits](docs/method.md).

The original prompts and code in this repository are free to use and adapt under the [MIT license](LICENSE). No RecordMee paid prompt text, source code, thumbnails or videos are included. The gallery titles identify the references. Their creators retain rights to their work. See [RecordMee’s license](https://recordmee.com/license) and [terms](https://recordmee.com/terms). This project is independent of RecordMee and the featured studios.

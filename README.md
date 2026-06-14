# Krishi AI

India's full-season farm intelligence platform — soil health, crop planning, disease detection, pesticide safety, and post-harvest guidance, all in one place.

## What it does

Krishi AI is a browser-based tool that gives Indian farmers practical, guideline-based advice across five areas of the farming season:

- **Soil Health** — enter your soil test numbers (pH, nitrogen, phosphorus, potassium, organic matter) and get plain-language crop recommendations and a fertiliser plan.
- **Weekly Planner** — select your crop and current growth stage and get a day-by-day plan for the week, including irrigation, fertiliser, pest scouting, and market watch.
- **Disease Check** — describe what you see on your crop and get a likely diagnosis with a confidence level, immediate steps, treatment plan, and prevention advice.
- **Pesticide Check** — log every chemical you have sprayed this season. The tool flags anything banned, overused, or applied at a high dose, and suggests safer alternatives.
- **Post-Harvest** — enter storage temperature, humidity, and distance to your nearest market. The tool estimates spoilage risk as a percentage and tells you the best window to sell.

All five tools work in **English, Hindi, Kannada, and Tamil**.

## Project structure

```
Krishi-AI/
├── index.html       — page structure and markup
├── css/
│   └── style.css    — all styling
├── js/
│   └── app.js        — knowledge base, translations, and module logic
├── README.md
└── LICENSE
```

The frontend is split into three files for clarity:

- **index.html** holds the layout — header, navigation, and the five module forms.
- **css/style.css** holds all visual styling — colours, spacing, typography, layout.
- **js/app.js** holds everything that makes the tool work — the knowledge base (soil ranges, disease database, pesticide limits, spoilage rates, weekly planner tasks), the translation strings for all four languages, and the functions that read form inputs and generate results.

## How it works

There is no backend, no database, no API key, and no internet connection required after the page loads. All the logic — soil ranges, disease matching, pesticide limits, and spoilage calculations — runs directly in the browser using the knowledge base in `js/app.js`, built from ICAR, FAO, NHB, and CIB guidelines.

This was a deliberate choice. A tool that needs a server, an account, or a stable internet connection is not realistic for the farmers it is meant to help.

## Running it

No installation needed.

1. Download the whole `Krishi-AI` folder, keeping the structure intact
2. Open `index.html` in any web browser (Chrome, Firefox, Edge, Safari)
3. That's it — the page will load `css/style.css` and `js/app.js` automatically

### Hosting for free with GitHub Pages

1. Push this folder to a GitHub repository
2. Go to repository **Settings → Pages**
3. Set the source branch to `main` and the folder to `/ (root)`, then save
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`

## Project background

This project was built as part of the **1M1B – IBM SkillsBuild × AICTE AI for Sustainability Virtual Internship**.

### SDGs addressed

- SDG 2 — Zero Hunger
- SDG 3 — Good Health and Well-Being
- SDG 8 — Decent Work and Economic Growth
- SDG 10 — Reduced Inequalities
- SDG 12 — Responsible Consumption and Production
- SDG 15 — Life on Land

### Why these five modules

Most agricultural tools focus on a single problem, usually disease detection, and are English-only. Krishi AI was built around four gaps that are usually left out:

1. **Post-harvest loss** — India loses around 40% of produce after harvest, but almost no tool addresses storage and transport decisions directly.
2. **Pesticide overuse** — farmers often spray more than needed out of habit, with real consequences for their health and their soil. The pesticide module checks usage against CIB limits and the banned chemicals list.
3. **Soil report literacy** — soil test reports exist but are often meaningless to the farmer who receives them. The soil module translates numbers into action.
4. **Proactive planning** — instead of waiting for a question, the weekly planner tells the farmer what to do this week, structured around their crop's actual growth stage.

### Sources

The knowledge base is built from publicly available government guidelines:

- **ICAR** (Indian Council of Agricultural Research) — crop protection and soil management guidelines
- **FAO** (Food and Agriculture Organization) — crop production and pest management manuals
- **NHB** (National Horticulture Board) — post-harvest management protocols
- **CIB** (Central Insecticides Board) — pesticide registration, restrictions, and banned chemical lists

## Disclaimer

Krishi AI is a decision-support tool, not a substitute for professional advice. All outputs are general guidance based on published government guidelines. For confirmation of disease diagnosis, soil correction, or chemical safety, consult your local Krishi Vigyan Kendra (KVK) or agriculture extension officer.

## License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.

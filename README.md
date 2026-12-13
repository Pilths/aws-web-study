# AWS SAA-C03 Mobile Study App

A single-file mobile web app for studying the AWS Solutions Architect Associate (SAA-C03) exam.
Works offline after the first load. No build step required.

## Project structure

```
aws-SA/
├── index.html          # App shell and main script
├── data/
│   ├── dayN.js         # Day N course data (window.DAYS[N]): lessons, compare, quiz
│   ├── dayN-scenes.js  # Animated diagram for every concept (window.SCENES[nodeId])
│   └── dayN-checks.js  # Two quick-check questions per concept (window.CHECKS[nodeId])
├── vendor/
│   └── tailwind.js     # No longer used by index.html (styles are now plain CSS)
└── README.md
```

## Run locally

```bash
# Clone the repo
git clone https://github.com/Pilths/saa-c03-study.git
cd saa-c03-study

# Serve with Python (any machine with Python 3)
python3 -m http.server 8080
```

Open http://localhost:8080 in your browser.

## Run on Termux (Android)

```bash
# Install git and Python if not already present
pkg install git python

# Clone the repo
git clone https://github.com/Pilths/saa-c03-study.git
cd saa-c03-study

# Pull latest changes
git pull

# Start the server
python3 -m http.server 8080
```

Open http://localhost:8080 in your phone's browser. The app is designed for mobile viewports.

## Features

- **Learn** tab — each lesson is a clickable flowchart; tap a box to see one concept: an animated diagram, a real-life picture, the plain explanation and an exam tip, with a Simple / Full switch for the extra detail
- **Quick check** — two short questions under every concept, answered on the spot with the reason
- **Review of earlier days** — every quick-check answer comes back later (missed: tomorrow; right: 3, 7, 14, then 30 days). From Day 2 on, each day opens with a 5-question warm-up from earlier days, once per day
- Days available: Day 1 (IAM, Organizations, KMS, security services), Day 2 (VPC), Day 3 (EC2, EBS, EFS, load balancers, Auto Scaling)
- **Compare** tab — pick-X-over-Y decision cards with wrong-answer explanations
- **Quiz** tab — scenario-based multiple-choice questions; wrong answers saved to Weak Spots
- **Weak Spots** tab — review and retest missed questions; two correct retests in a row clears an item
- Day picker (D1–D14) — days without data show a "not ready" card
- Light and dark theme, phone and desktop layouts
- Plain CSS in index.html, no external files — works without internet access

## Adding more days

Create `data/day4.js` with the same shape as `day1.js`:

```js
window.DAYS = window.DAYS || {};
window.DAYS[4] = {
  day: 4,
  lessons: [ ... ],
  compare: [ ... ],
  quiz: [ ... ]
};
```

Add `data/day4-scenes.js` and `data/day4-checks.js` keyed by the same node ids, then add
the three `<script src="data/day4….js"></script>` tags before the main script in `index.html`.

## MCP server (Kiro)

The project includes `.kiro/settings/mcp.json` with the AWS Documentation MCP server.
Requires [uv](https://docs.astral.sh/uv/) installed. The server fetches official AWS docs
to verify content accuracy during development.

## Accuracy rules

See `.kiro/steering/accuracy.md` — every AWS claim in lesson text must be verified against
the AWS Documentation MCP server.

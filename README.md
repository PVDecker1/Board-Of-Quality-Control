# Board of Quality Control — Red Rising Color Assessment

A zero-build, static personality quiz inspired by Pierce Brown's *Red Rising* series. Answer 18 interleaved workplace and life scenario questions to receive your Society Color dossier, a custom geometric Color sigil, an interactive RPG-style radar chart, your top Color affinities, and your closest character match from the original trilogy.

Built to run entirely in the browser for free static hosting on **GitHub Pages** (and works offline by opening `index.html` directly).

---

## Features

- **6-Axis Vector Scoring:** Evaluates respondents across six core traits—**Ambition, Logic, Autonomy, Grit, Empathy, and Craft**—and uses calibrated 6D Euclidean distance to match against all **14 Society Colors** and **16 original trilogy characters**.
- **14 Unique Society Sigils:** Each Color features its own bespoke lore-inspired geometric SVG emblem across both the Result Dossier and the Society Pyramid explorer modal.
- **Interactive SVG Polar/Radar Chart:** Displays your exact stat polygon with an overlay toggle to compare yourself against your assigned **Color Ideal** or **Closest Character Match**, complete with keyboard- and touch-friendly tooltips.
- **Dynamic Society Sigil Dossier:** Automatically themes the result card to your assigned Color, shows your Top 4 Color Affinities, and highlights notable characters from that Color.
- **URL-Based Result Sharing:** Finishing the assessment syncs your 6 stat scores into the URL query string (e.g., `?s=82,65,40,90,55,70`) so refreshing preserves your dossier and clicking **Copy Shareable Link** lets teammates open your exact result card with no backend database.
- **Keyboard Friendly:** Supports keys `1`–`5` and arrow keys for fast navigation through the assessment, `Escape` to close modals, plus a **Randomize / Quick Demo** mode on the landing screen.

---

## Project Structure

```text
Board-Of-Quality-Control/
├── index.html          # Main entry point (GitHub Pages root), meta/OG tags & favicon
├── css/
│   └── styles.css      # Custom dark obsidian theme, animations, scrollbars & focus states
├── js/
│   ├── space.js        # Subtle deep-space starfield canvas with reduced-motion support
│   ├── data.js         # 6 axes, 18 interleaved questions, 14 calibrated Colors & 16 characters
│   ├── sigils.js       # 14 unique lore-inspired geometric SVG sigil definitions
│   ├── scoring.js      # Pure 6D Euclidean vector math, normalization & URL param parsing
│   ├── radar.js        # Zero-dependency inline SVG radar chart & tooltip controller
│   └── app.js          # View routing, quiz flow, dossier rendering, modal & clipboard sharing
└── README.md
```

---

## Deploying to GitHub Pages

1. Push this repository (`index.html`, `css/`, `js/`, and `README.md`) to your GitHub repository's `main` branch.
2. Go to **Settings → Pages** in your repository.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)` folder, then click **Save**.
5. Wait 1–2 minutes and visit `https://<your-username>.github.io/<repo-name>/`.

---

## How the Scoring Works

Rather than using rigid point buckets, each answer shifts your position across six normalized axes (`0` to `100`):

| Axis | Low End | High End |
| :--- | :--- | :--- |
| **Ambition** | Contentment & stability | Drive, status & conquest |
| **Logic** | Intuition & instinct | Systems & analytical rigor |
| **Autonomy** | Hierarchy & structure | Independence & disruption |
| **Grit** | Comfort & preservation | Endurance under pressure |
| **Empathy** | Detached pragmatism | Emotional intelligence & loyalty |
| **Craft** | Abstract & managerial | Hands-on building & execution |

At the end of the quiz, `js/scoring.js` computes the Euclidean distance between your 6-dimensional score vector and the calibrated target vector of every Color and character. The closest match becomes your primary assignment, and relative distances determine your Color Affinity percentages.

---

## Customizing the Quiz

There is no build step—edit any module directly and refresh your browser:

- **Questions (`QUESTIONS` in `js/data.js`):** Add, remove, or reword prompts and set each question's `axis` (`0`–`5`) and `reverse` (`true`/`false`) flag. Normalization adjusts automatically if you change the number of questions per axis.
- **Colors (`COLORS` in `js/data.js`):** Tune `idealVector` coordinates, color palettes, descriptions, or notable characters.
- **Sigils (`js/sigils.js`):** Customize or replace any Color's inline SVG path markup.
- **Characters (`CHARACTERS` in `js/data.js`):** Add characters from *Iron Gold*, *Dark Age*, or *Light Bringer* if your group has finished the sequel saga.

---

## Spoiler Policy

By default, all character profiles and descriptions are scoped to the **original trilogy** (*Red Rising*, *Golden Son*, and *Morning Star*) to keep results safe for coworkers who haven't started the sequel saga.

---

## Disclaimer

This is an unofficial, non-commercial fan project created for fun. *Red Rising* and all related characters, Colors, and lore belong to Pierce Brown.

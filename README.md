# 🌉 Bridge Building Challenge — Lesson 1 Activity

Interactive research activity for Year 8 Computer Science students.
Built for **Minecraft Education Edition Python 101**.

## Pages

| File | Description |
|------|-------------|
| `index.html` | Mission Hub — overview, progress, stats |
| `mission1.html` | Bridge Types — research + choose your bridge |
| `mission2.html` | Materials — pick Minecraft block IDs |
| `mission3.html` | Design Plan — coordinates, decomposition, Python starter file generator |
| `mission4.html` | Quick Quiz — 5 Python/bridge questions with instant feedback |
| `css/style.css` | Shared stylesheet |
| `js/app.js` | Shared state management (localStorage) + nav |

## Deploying to GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Source**, select **Deploy from a branch**.
4. Choose `main` branch, `/ (root)` folder.
5. Click **Save** — your site will be live at:
   `https://YOUR-USERNAME.github.io/REPO-NAME/`

Give students the URL — they open it on any device in a browser.

## Student Progress

All progress is saved in **localStorage** on the student's device.
Progress persists across page refreshes and browser restarts (same device/browser only).

To reset progress: open browser DevTools → Application → Local Storage → delete `bridge_activity_v1`.

## Customising

### Coordinates
Edit `index.html` — find the `info-box info-green` div near the bottom.
Change `START_X = 95` and `START_Y = 65` to match your world setup.

### Number of students / Z spacing
This is handled in the teacher's coordinate spreadsheet separately.
Students enter their assigned `START_Z` in Mission 3.

### Adding/removing materials
Edit the `MATERIALS` array in `mission2.html`.

### Editing quiz questions
Edit the `QUESTIONS` array in `mission4.html`.
Each question has: `q` (question text), `opts` (4 options), `correct` (0-indexed correct answer index), `skill` label, `feedback` explanation.

### School name / branding
Search for `Year 8 CS · Python 101` across files and replace with your school/class details.

## Tech Stack

- Pure HTML / CSS / JavaScript — no frameworks, no build tools
- Google Fonts (Syne, DM Sans, JetBrains Mono) — loaded from CDN
- localStorage for progress persistence
- Works on desktop and mobile browsers

## File Structure

```
bridge-activity/
├── index.html          ← Mission hub
├── mission1.html       ← Bridge types
├── mission2.html       ← Materials
├── mission3.html       ← Design plan
├── mission4.html       ← Quiz
├── css/
│   └── style.css       ← Shared styles
├── js/
│   └── app.js          ← Shared JS (state, nav, toast)
└── README.md
```

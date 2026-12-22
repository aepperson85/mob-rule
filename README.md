# Mob Rule

A phone voting game for conventions. Players vote on their phones for the answer they think most people will pick. Voters for the most popular answer get 3 points, voters for the second most popular get 1, and if two or more answers tie for first, every tied answer's voters get 2.

Live site: https://aepperson85.github.io/mob-rule/

## Pages in this repo

| File | What it is | Where it's used |
|---|---|---|
| `index.html` | Home page with links to everything else. | Point people here. |
| `host.html` | Host panel. Start a round, lock voting, reveal and score, edit prompts, remove players, start a new event, download results. Built for phones. | Run this on your phone. |
| `display.html` | The big screen. Join code, the current round, results and the leaderboard (shown beside the round). | The TV or projector. |
| `play.html` | Player page. Players scan the QR code on the big screen to open it. | Players' phones. |
| `players.js` | The shared "who is playing" layer (nicknames, new event). Future phone games can reuse it. | Loaded by the pages above. |
| `bg-runtime.js` | Applies the chosen background to the big screen. | Loaded by `display.html`. |
| `backgrounds.js` | The list of choices in the host panel's Display Background dropdown. | Edited when you add a new con or look. |
| `effects.js` | The slime effect used by the Slime backgrounds. | Loaded by `display.html`. |
| `QuantumCon-Logo.svg` | Animated logo for the Quantum-Con background. | Loaded by `display.html`. |
| `2dcon.mp4`, `Akeome.mp4` | Optional video backgrounds. Upload them to the main folder with these exact names (capital letters count) if you want those two backgrounds. | Loaded by `display.html`. |

## Running an event

1. Open `host.html` on your phone and `display.html` on the big screen. Players scan the QR code on the big screen.
2. First time only: press **Add starter prompts**, then **Save prompts**. Add your own prompts any time (2 to 6 answers each; joke answers are welcome).
3. Pick a prompt and a timer, press **Start round**. When voting ends press **Reveal and score**. With a timer, voting locks and the results show by themselves when time runs out. With no timer, press **Lock voting**, then **Reveal and score**. The leaderboard is always on the right side of the big screen.
### Question bank and audience answers

The **Prompts** list on the host page is the question bank. Each prompt is one of two kinds:

- **Typed answers:** you enter 2 to 6 answers ahead of time.
- **Audience suggests the answers** (tick the box on the prompt): when you run it, players type their own answer on their phones first. The big screen shows only the question and how many answers are in, so nothing unreviewed is shown. Press **Stop collecting** and the host page lists the answers, with matching ones grouped (for example "Goku" and "goku!" count together). The top 4 are ticked for you. Tick or untick up to 6, fix spelling in the boxes, or add your own joke answer with **Add**. Pick a voting time, press **Start the poll**, and it runs like any other round (the answers are shuffled).

Press **Add starter prompts** any time to add the built-in ones you don't have yet.

4. **New event: kick everyone off** removes every player and score so the next con starts fresh. Phones return to the join screen. Saved results are kept.
5. **Download results (CSV)** saves every round's answers and vote counts. **Download audience answers (CSV)** saves everything players typed, how many people typed it, and whether it made the poll. That is real crowd data for new Fandom Feud questions.

## Changing the title

"MOB RULE" is one line near the top of the script in `play.html` and `display.html` (`GAME_TITLE`).

## Display size

Near the top of the style section in `display.html`, find `--scale: 1.35;`. Raise it for bigger text, lower it for smaller.

## Firebase

Everything is stored in a Firebase Realtime Database (the same project Fandom Feud uses, under its own names so nothing collides). The settings are embedded in `players.js`. The free plan allows about 100 phones connected at the same time.

## Troubleshooting

- **A change isn't showing up.** After a commit in GitHub, wait a couple of minutes, then reload. Adding `?v=2` to the end of the web address skips a saved copy.
- **Dropdown only shows Plain Black.** `backgrounds.js` is missing or misnamed.
- **A video background is blank.** Upload `2dcon.mp4` or `Akeome.mp4` to the main folder.

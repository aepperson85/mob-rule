# Mob Rule

A phone voting game for conventions. Players vote on their phones for the answer they think most people will pick. Voters for the most popular answer get 3 points, voters for the second most popular get 1, and if two or more answers tie for first, every tied answer's voters get 2.

Live site: https://aepperson85.github.io/mob-rule/

## Pages in this repo

| File | What it is | Where it's used |
|---|---|---|
| `index.html` | Home page with links to everything else. | Point people here. |
| `host.html` | Host panel. Show a question, type the crowd's answers, run the poll, remove players, start a new event, download results. Built for phones. | Run this on your phone. |
| `questions.html` | Question bank. Paste in or type as many questions as you like, one per line. | Used before the event. |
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
2. First time only: open `questions.html` (the link is on the host page and the home page), paste in your questions one per line, and press **Save**.
3. On the host page pick a question from the dropdown (or press **Random question**) and press **Show question**. It goes up on the big screen. Questions already asked at this event get a check mark.
4. Press **Pick a random player** to choose who answers. Their name shows on the big screen.
5. Type the 4 to 6 answers you hear into the boxes. You decide what counts as the same answer (type "Vader" once, not three ways). Pick a voting time and press **Go!**.
6. The answers appear on every phone and on the big screen. Players vote on their phones.
7. With a timer, voting locks and the results show by themselves when time runs out, and the leaderboard updates. With no timer, press **Lock voting**, then **Reveal and score**.
8. Pick the next question from the dropdown (the next unasked one is already lined up) and repeat.

**New event: kick everyone off** removes every player and score so the next con starts fresh. Phones return to the join screen. Saved results stay.

**Download results (CSV)** saves every round's answers and vote counts. That is real crowd data for new Fandom Feud questions.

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

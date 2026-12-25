# Organizer guide

A checklist for running a NACOS FUBK Typathon.

## A week before
- [ ] Do a dry run with 10 to 15 real devices on the same router.
- [ ] Decide the format: number of rounds (1 to 5), level for each round, and whether to eliminate players between rounds.
- [ ] Decide keyboards: laptops only, or separate heats for phones.
- [ ] Book a projector and bring a spare cable.

## On the day
1. Set up the router and connect the organizer laptop (cable if possible).
2. In the project folder run `npm start` (or `node server/index.js`). Keep the window open.
3. Note the **Organizer PIN** and the player addresses it prints, for example `http://192.168.1.5:3000`.
4. Write the address on a board or share it on the projector.
5. On your laptop open the same address, enter a name, go to **Organizer**, enter the PIN, and press **Open dashboard**.
6. Players open the address, enter their name, go to **Typathon**, and press **Join**. Watch them appear on the dashboard.

## Running rounds
- Choose a level and the number of rounds, then press **Start next round**. A 3-second countdown starts for everyone.
- Click a player's card to **mirror** their screen live. Use the arrows to flip between players and **Full screen** for the projector.
- **End round** stops a round early. Players who have not finished score 0 for that round.
- **Back to lobby** returns everyone to waiting. Scores are kept.
- **Keep top N** eliminates everyone outside the top N (ranked by total points, then average WPM). Eliminated players can watch but not race.
- After the final round the **Podium** opens automatically. You can reopen it any time.
- **Export CSV** downloads every round plus the overall standings. Do this at the end, and after each round if you want a backup.
- **New event** clears all scores and brings eliminated players back.

## Scoring
Points per round by finishing position: 1st 10, 2nd 8, 3rd 6, 4th 5, 5th 4, 6th 3, 7th 2, everyone else who finishes 1. No finish, 0. Change the table in `server/config.js`.

## If something goes wrong
| Problem | Fix |
|---|---|
| A player refreshed or lost wifi | Nothing to do. They rejoin with the same score and position. They must reopen the address in the same browser tab. |
| Players cannot open the address | Same wifi? Firewall allowing Node? Router AP isolation off? |
| Wrong PIN | The PIN changes each time the server starts. Read it from the server window. |
| Server window closed | Scores are lost. Restart, and have players rejoin. This is why exporting the CSV matters. |
| A player's name is a duplicate | Names are not unique. IDs are separate, so both can play. |

# Dueck Clicker server

Runs on the old Mac mini (Lubuntu). It handles accounts, cloud saves, leaderboards, visit stats and the
AutoClicker tag. Offline farming stays in the browser. Players reach it through **Tailscale Funnel**, so no
port forwarding is needed.

## One-time setup on the Mac mini

1. On the Mac mini, open GitHub in the browser, press **Code → Download ZIP**, and unzip it (it lands in `Downloads`).
2. Open a terminal in the unzipped folder and run:
   ```bash
   bash server/install.sh
   ```
   It asks for your Lubuntu password a few times. At the end it prints your **admin password**.
   After this you can delete the ZIP. The installer keeps its own copy of the code in `~/dueck`.
3. Put the server on the internet:
   ```bash
   sudo tailscale up
   ```
   Open the link it shows and log in (a free account is fine). Then:
   ```bash
   sudo tailscale funnel --bg 8787
   ```
   The first time, it may give you a link to turn Funnel on. Open it, allow it, and run the command again.
   ```bash
   tailscale funnel status
   ```
   This shows your address, like `https://mac-mini.tail1234.ts.net`.
4. Put that address in the game: in `beta/index.html`, set `DEFAULT_API` to it and push.
   (To test before pushing, open the beta with `?api=https://your-address` on the end of the URL.)

## What happens after that, without touching the Mac mini

- **Power on, crash or reboot:** the server starts by itself at boot (nobody has to log in) and restarts
  within 3 seconds if it ever stops. The installer also tells the Mac mini to **turn itself back on after a
  power cut**. Test it once by pulling the plug and plugging it back in.
- **Updates:** every 5 minutes the Mac mini checks GitHub. When new code in `server/` reaches the `main`
  branch, it downloads it and restarts the server. If the new version won't start, it goes straight back
  to the old one and waits for a fix.
- **Backups:** a copy of the database is made every day in `~/dueck-data/backups` (the last 14 are kept).
- **Sleep** is turned off.

## Admin page

Go to `https://seth-macmini51.tail9d6271.ts.net/admin`. Any username works, and the password is the admin password
(it's in `~/dueck-data/server.env`). Switch between **main** and **beta** at the top.

- **Announcement:** type a message and it pops up once for every player and runs in the news ticker.
- **Global event:** Production or Clicks ×2/×3/×5/×7 for everyone, from 15 minutes to 24 hours. It doesn't
  count toward offline earnings.
- **Visits:** people per day, average visit, and which tabs and games get opened.
- **Data usage:** how many MB the server has sent and received (this hour, today, 7 and 30 days, charts per hour and
  per day, and which kind of request used it), headers included. **Low usage mode** makes open games check the server
  3 to 4 times less often and get smaller answers; turn it on and off with one button. Answers over 1 KB and big save
  uploads are always gzip-squeezed.
- **Players:** hide, ban, remove the AutoClicker tag, or **Rename** (the player can then pick a new name once).
- **Lost login code:** type the player's name (or press **New login code** on their row) to make them a new code.
  It's shown once, so copy it and give it to the player. Their old code stops working; their game is kept.
  Old codes can't be looked up, because the server only stores a scrambled version of each one.
- **Score-jump notes:** the server notes players whose numbers can't come from real play: Duecks made
  jumping far beyond what their last save could reach (it allows a 1,000x casino jackpot, 100,000 seconds of their best
  per second for every real second, plus 7 days offline), casino numbers bigger than everything they've ever made, a brand-new
  account landing straight in the top 10, or anyone more than 10x ahead of the next player on any board. These are only notes:
  nobody is hidden or banned automatically. **Trust** means you checked them, and stops these notes for that player
  (**Untrust** undoes it). These and the sock-account rules below run on main and beta (to try a change on the beta only,
  add `NEW_RULES=beta` to `server.env`).
- **Graph:** every real player as a dot, time played across and Duecks made up (both in steps of ×10). Click a dot or
  a name to draw that player's path from their kept saves. It lists **weird jumps** (Duecks made went up ×10 or more between
  two kept saves, far faster than a typical player grows in that much play time) and players **far above everyone with the
  same play time**. Red dots are those players. Like the notes, it only shows things; nobody is changed. Offline earnings,
  casino wins and old saves loaded from a file can all explain a jump, so check the real time next to the play time.
- **Signing out:** players have to paste their login code back in before they can sign out, so nobody loses their account
  by signing out without it.
- **Sock accounts:** besides sending at most 200 Bucks a day, a player can only *receive* 200 Bucks of
  gifts a day, and a brand-new wallet only shows on Most Bucks once it's a day old or has made a bet. Chat and clan mottos
  turn `<` and `>` into `‹` and `›`. New accounts are limited to 500 an hour from one internet address (main and beta), so a whole school can sign up together.
- **Saves:** every player's older saves (one kept each hour, plus any time a save goes down). **Restore this**
  puts one back, and the player's open game loads it within a minute. The save it replaced is kept too.

## Il Campetto online

The streetball game plays online through this same server, at `/ws/hoops` (a WebSocket, so Tailscale Funnel needs no extra
setup). There is nothing to install: `ws.js`, `hoops.js` and `hoops-sim.js` come with the normal update.

- **The match runs here, not in the players' browsers.** Browsers only send buttons, so an edited game can't score, move
  the ball or change a result. `hoops-sim.js` is the game's own rules, built from `beta/hoop-src/` by `beta/hoop-src/build.sh`. Never
  edit it by hand, and rebuild it whenever the engine changes, so both sides play by the same rules.
- **Rooms:** 1v1 to 3v3, uneven sides allowed, up to 8 people (the rest watch). Bots can fill empty spots and take over for
  anyone who leaves or stops playing. Private rooms show in the list with a lock and need their code.
- **Ranked:** everyone starts at 1000 Elo. The queue looks within about 100 Elo first and widens every second; after
  ten seconds it takes anyone. Leaving a ranked game counts as a loss. A dropped connection has 20 seconds to come back.
- **Cost:** about 1% of one processor core per match and 4 KB a second per player (measured on the development PC).
- **Database:** `hoop_elo` (ratings) and `hoop_games` (ranked results), backed up with everything else.
- **Testing at home:** start the server with `HOOPS_GUESTS=1` and `PORT=8790`, and open the game from `http://localhost` or
  a home network address. It then plays on that server without accounts. Never set `HOOPS_GUESTS` on the real one.

## La Sbandata online

The drift game's rooms run on this same server at `/ws/drift` (`drift.js`, nothing to install).

- **Rooms:** two to four drivers. Private rooms show in the list with a lock and need their four-letter code.
- **Each car is driven in its own player's browser.** The server passes positions around about 20 times a second, starts
  everyone together and sorts the finishing table. Because a score comes from the browser, it never feeds a leaderboard.
- **Slow finishers** have 25 seconds after the first car is home. Leaving mid-race takes you out of the table.
- **Testing at home:** the same `HOOPS_GUESTS=1` and `PORT=8790` as above.

## Community features (beta for now)

- **Feedback:** the 💬 button sends bugs and ideas to the **Feedback** list on the admin page. Press Done to clear one.
- **Clans:** players start or join a clan (up to 25 members) in Multiplayer → Clans. Joining needs the clan's
  **password**, which the boss picks and can change; 10 wrong guesses an hour at most. A clan with no password
  (made before passwords existed) takes no new members until its boss sets one. A clan's score is its
  members' Duecks added together. If the boss leaves, the longest member becomes boss. Delete a clan from the admin page.
- **La Famiglia chat:** each clan has its own chat. There's no word filter in chat (player names, clan names and
  mottos are still filtered), but links are hidden. The admin
  page shows the latest messages with a Delete button, and banned players' messages disappear.
- **Shared stock market:** when a joined player buys or sells, that stock's price moves for everyone else. A trade
  moves it at most 3%, one player at most 5%, everyone together about ±40%, and the push fades by half every
  45 minutes. Your own trades never move the price you see, so you can't pump a stock and sell to yourself.
  Beta Tools saves don't move it.
- **Casino leaderboard:** most lost, most won and biggest win, from the 🏆 button in the casino.
- **Predict (main game and beta):** a Polymarket-style market in its own full-screen window (Play → Predict), played with **Dueck Bucks**. Bucks
  are play money kept on the server, never in a save, so betting can't touch anyone's progress. Everyone starts
  with 500 and can claim 100 free a day. You make the questions in the admin page's **Prediction market** box
  (yes/no, or 2 to 6 answers, with a closing time), and when it's decided you press the winning answer: each
  share of it pays 1 Buck. **Cancel + refund** gives everyone back what they put in. Prices move as people buy
  (an LMSR market maker), and players can sell before betting closes. Limits: 500 Bucks per bet, 1,000 per
  question per player. **Gifting:** players can send each other up to 200 Bucks a day; the admin page lists recent gifts.
- **Automatic sports (Predict):** the server checks ESPN's free scoreboard (every 10 minutes while a game is on, otherwise every hour or few) for US games only: the NFL,
  NBA, NHL, MLB, and college football and basketball (only games with a top-25 team). Games that haven't
  started get a market, opening at the bookmakers' odds (or a guess from the teams' records when there's no
  line yet). Betting closes at kick-off, live scores show while the game is on, and it pays out by itself when
  it's final. A tie, postponement or cancellation refunds everyone. Turn leagues on or off in the admin page.
  Games from a league that's no longer offered are cancelled and refunded.
- **The house's made-up bets:** every few minutes the house makes small pretend trades so prices are never flat,
  even before anyone bets. They only move prices (never anyone's Bucks), and drift back toward where players
  last left the price (for sports, partly toward the bookmakers' odds). They don't count as volume.

## Keeping progress safe

- Before a server save replaces a browser's save, the browser's save is backed up in that browser.
- A device can't save over a newer server save it hasn't seen. If both have new progress, the player picks
  which to keep, and a server save with less progress is never loaded without asking.
- The server keeps 48 older versions of every save, plus a full database backup every day.

## Accounts

Joining needs only a name. Each device can make **up to 3 accounts** (the main game and the beta share the count). A second or third account starts a fresh game; the other accounts keep theirs on the server. To play on
another device, use the login code. Anyone can change their name as often as they like from "Your account". Signing out asks first and reminds the player to copy their login code. Weekly boards reset Monday 00:00 UTC, monthly boards on the 1st.

## Name filter

Names with slurs or swearing are refused when someone joins, including dodges like `n1gg3r`, `f u c k` or
stretched letters, while normal words that contain a bad word (Grape, Peacock, Scunthorpe) still work. The
word lists are in `server/names.js`. If something weird gets through, press **Rename** on the admin page:
the player becomes `Player42` and keeps their progress.

## Anti-cheat

- **AutoClicker tag (automatic):** a player who averages **30+ clicks per second** over at least 20 seconds
  gets `(AutoClicker)` next to their name. Only taps on the face count, and the speed is measured
  generously, so it can only come out lower than the truth. Fast humans manage about 15 per second. You can
  remove a tag from the admin page.
- **Beta Tools:** a beta save that used the cheat tools stays off the leaderboard. Wiping the save puts the
  player back on.
- **Everything else** (like play time jumping ahead) is only a note on the admin page. Nothing happens to
  anyone unless you press a button.

## Handy commands

```bash
systemctl status dueck-server
```
```bash
journalctl -u dueck-server -n 50
```
```bash
journalctl -u dueck-update -n 20
```
```bash
sudo systemctl start dueck-update
```
(The last one checks for an update right now instead of waiting for the next 5-minute check.)

## Is the code being public a problem?

No. The password lives only on the Mac mini (`~/dueck-data/server.env`), never on GitHub. The server only
listens inside the Mac mini, and the tunnel is the only way in. Anyone could copy the code and run their
own empty server, but that can't touch yours, its players or its admin page.

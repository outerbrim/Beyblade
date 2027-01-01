# Beyblade X Tracker

A phone-first web app for Beyblade X: score battles, build combos and decks, track your collection, and keep stats, tournaments and battle clips. Sign in with Discord to sync between your phone and desktop.

It's a plain static site (HTML, CSS and JavaScript, no build step) hosted free on Netlify. Discord sign-in and sync run on three small Netlify functions, with your data in Netlify Blobs. Nothing is always on, so nothing goes to sleep when you don't use it. This is the same setup as the X-Wing dashboard.

## Features

- **Scorer**
  - Casual or Competitive mode, each saved to its own stats.
  - Each player picks a deck of 3 beys. Decks can belong to a player, so theirs are listed first. Opponents without a saved deck can use a **Quick deck** (named, and optionally saved for next time) or **Untracked**.
  - Order of play is set in secret by passing the phone. The other player only sees each bey when it's up. After every 3 rounds, once each bey has battled, each player has to submit their order again. Using the same order is fine, but it must be re-submitted, and nothing is randomised. Launch-error penalty points don't count as a round.
  - In Settings → Decks & order of play you can pick a new order every 3 rounds, set the order once, or pick each round with no set order. You can also turn hiding off, or allow single combos instead of decks.
  - Spin +1, Burst +2, Over +2, Xtreme +3.
  - Launch-error button showing how many faults are left.
  - A −1 button for taking a point off (a judge's penalty or a mistake). It doesn't count as a round in stats.
  - Undo, a 3-2-1 "Go Shoot" countdown with sound, and live win rates.
  - Points to win and the launch-error limit are adjustable.
- **Live matches on two phones**
  - Tap **Live** on the scorer to start a match and share the 5-letter code. Your opponent signs in on their own phone and joins with it.
  - Each player picks their deck and sets their order, and picks a new one every 3 rounds, on their own phone. The server never sends one phone the other's order, only each bey as it's played.
  - Either phone can score. Both update every second or two, and if both phones tap the same point at once it only counts once.
  - When it ends, the match is saved to both players' accounts, with each player linked to the other by Discord.
- **Stadiums**
  - Tap the stadium on the scorer to choose one: 4 Takara Tomy and 11 Hasbro stadiums from the Beyblade Wiki, plus "Other". There's a Hasbro / Takara Tomy / Both filter, and the app remembers your last choice.
  - Each match saves its stadium, including live matches and live tournaments (the organiser's stadium).
  - Insights has a Stadiums table (matches, win rate, average points, Xtreme share), and a filter that narrows every stat to one stadium.
- **Camera**
  - Live preview inside the app, with a frame-rate picker based on what your camera supports.
  - Recording can start on the countdown and stops automatically when the match ends. The clip is saved with the date, players and score.
- **Build**
  - Combo builder (blade, CX assist, ratchet, bit) using the parts you own.
  - 3-combo decks, with a check for duplicate parts.
- **Collection**
  - Hasbro and Takara Tomy sets: starters, boosters, every random booster pull, dual packs, multipacks, deck sets, customize sets and limited releases. Adding a set fills in every part inside it.
  - Loose and custom parts.
  - Your own part photos, with bulk import and automatic white-background removal.
  - A Hasbro / Takara Tomy / Both filter, so you only see the products you buy. Anything you own always shows.
  - **Colourways:** 830 special colours across 303 sets. Names come from the Beyblade Wiki where it has them, like Metal Coat: Blue. The rest were found by comparing each set's photo with the part's standard release. Dagger Dran, for example, comes in Purple (Random Booster Vol. 8), Orange (Vol. 3) and more. Owning a set shows that colour in your collection: its photo or a tinted icon, plus colour dots when you own several. A part's page lists every colourway, including the standard colour (like "Standard · Blue"), which sets it comes in, and how many you own.
  - **Choosing the picture:** when you own a part in several colours, tap **Use as picture** next to any colourway on its page. That colour then shows across the app, in Collection, combos, decks and the scorer. Tap it again to go back to automatic, which is the colour you own most of. The choice syncs between your devices.
  - Attack/Defence/Stamina/Balance tags.
- **Insights**
  - Casual and competitive kept separate.
  - Finish-type breakdown, player table, combo round win rates, and best blades, ratchets and bits.
- **Deck vs single stats:** each match remembers whether each bey was played in a deck or as a single combo. Older matches count as deck matches if a deck was recorded. In Insights, the Combos card has an **All / In a deck / On its own** filter, which also applies to the best blades, ratchets and bits. A combo's stats show both splits.
- **Tournaments**
  - Formats: **Swiss**, **single elimination** and **Swiss + top cut** (top 2, 4, 8 or 16). You can also just collect tagged competitive matches.
  - **Swiss pairing:** players on the same record are paired with no rematches, and byes go to the lowest-ranked player who hasn't had one. Leave the round count on auto to get the usual number for your player count.
  - **Standings:** wins, then opponents' wins (Buchholz), then points difference. Players can be dropped between rounds.
  - **Brackets:** standard seeding (1 v lowest), with byes for the top seeds.
  - **Results:** tap **Play** on a pairing to open the scorer with both players filled in. The result goes back to the tournament, and a player's only deck is picked automatically. Or use **Report result** for a match scored somewhere else.
- **Live tournaments**
  - Start one under Tournaments and share the 5-letter code. Players join on their own phones, and the organiser can add guests who don't have the app.
  - **Start** pairs round 1. When a round's last result comes in, the next round is paired automatically: Swiss rounds, then the top cut, then each bracket round. Everyone sees the pairings, standings and bracket update, and each player gets a notice when their next match is up.
  - Two signed-in players tap **Play live** and get a live match with secret orders, and its result goes straight back to the tournament. For guests, the organiser can **Score here** on their phone, or anyone in the match can **Report result**.
  - The organiser can drop players, undo a pairing, clear a result, and end the tournament. Anyone with the code can watch.
- **Fixing a match:** every scored match has **Edit beys** (in Insights → Matches, a player's match history, and tournaments). **Swap a bey** replaces a wrongly recorded bey in the rounds you pick, and can fix the same mistake in the deck. **Round by round / whole deck** lets you set the bey for each round, or fill the whole match from the deck that was actually used, including matches where no beys were recorded. Insights and combo and part stats update straight away.
- **Players:** profiles with records, favourite combos and match history.
- **Clips**
  - Storage meter, favourites and delete.
  - Save to your gallery through the phone's share sheet.
  - Slow-motion playback from 0.1× to 1×, and frame-by-frame stepping.

## 1. Put it on GitHub

**In the browser (no tools needed)**

1. On GitHub, open your repo (or click **New repository** and leave it empty).
2. Click **Add file → Upload files**.
3. Drag in everything inside this folder, including the `icons` and `netlify` folders, then **Commit changes**.
   - If you're updating an older copy, upload the new `config.js` over the old one, and delete the `supabase` folder and any `.github` folder. Nothing uses them any more.

**Or with git**

```bash
cd beyx-tracker
git add -A
git commit -m "Beyblade X Tracker on Netlify"
git push
```

## 2. Put it on Netlify

1. Sign in at [netlify.com](https://www.netlify.com) (you already have an account from the X-Wing dashboard).
2. **Add new site → Import an existing project → GitHub**, and pick this repo.
3. Leave the build settings as they are. `netlify.toml` already says to publish the folder as-is and where the functions live. Click **Deploy**.
4. Your app is live at an address like `https://beyx-tracker.netlify.app/`. You can rename it under **Site configuration → Change site name**.

The app works at this point, saving on each device only. The next step adds Discord sign-in and sync.

## 3. Turn on Discord sign-in

### a. Create the Discord app

1. Go to the [Discord Developer Portal](https://discord.com/developers/applications). Either reuse the app from the Supabase days or click **New Application** (for example "BeyX Tracker").
2. Open **OAuth2**:
   - Copy the **Client ID**.
   - Click **Reset Secret** and copy the **Client Secret**.
   - Under **Redirects**, add your Netlify address followed by `/api/discord-callback`, for example `https://beyx-tracker.netlify.app/api/discord-callback`. Remove the old Supabase callback if it's there. **Save Changes**.

### b. Give Netlify the keys

In Netlify, open your site, then **Site configuration → Environment variables → Add a variable**, and add these three:

| Key | Value |
|---|---|
| `DISCORD_CLIENT_ID` | the Client ID from step a |
| `DISCORD_CLIENT_SECRET` | the Client Secret from step a |
| `SESSION_SECRET` | any long random text, for example 40+ random letters and numbers. It signs everyone's sign-in, so keep it private. Changing it signs everyone out. |

Then open **Deploys → Trigger deploy → Deploy site**, so the functions pick up the keys.

Reload the app and **Sign in with Discord** appears in Setup and the sidebar. Sign in on your phone and your desktop and everything syncs by itself. There's no sync button: changes go up straight away, and your other devices pick them up when you open the app, when you switch back to it, and every 20 seconds while it's open. Changes made offline wait on the device and go up when you're back online. Video files are the exception; see "Clips and storage" below.

> Never put the Discord **Client Secret** or the **SESSION_SECRET** in this repo. They only go into Netlify's environment variables.

### c. Blader codes (no Discord needed)

For players without Discord, like kids, there's no extra setup: Blader code accounts use the same Netlify keys.

- **Making one yourself:** tap **Sign in → Create a Blader code** and pick a nickname. The app shows an 8-character code, like `BX7K-Q2MD`, and a QR code. That code is the login, so write it down or take a photo of it.
- **Signing in on another device:** scan the QR with the camera (it opens the app signed in), or tap **Sign in** and type the code.
- **A grown-up's Family page:** signed-in players have **Settings → Family**. **Add a blader** makes a code for someone, and **Add to family** links a code they made themselves. From there you can always **Show code** if they lose it, or make a **New code** (the old one stops working; their data stays).
- **What they can do:** Blader code players sync between devices and join live matches and live tournaments like everyone else, under their nickname.
- **Privacy:** only the nickname is stored. No email, real name or age.

## 4. Bring over your data

**From the Supabase version:** browsers keep each site's data separately, so the new Netlify address starts empty. Your data is still saved in the browser at the old address, and a backup file moves it across:

1. On the **old** address (the GitHub Pages one), open **Setup → Export backup**.
2. On the **new** Netlify address, sign in with Discord, then **Setup → Import backup** and choose that file.

Everything you import goes into your Discord account and syncs to your other devices. You only need to do this on one device. Once it's across, you can turn off GitHub Pages (**Settings → Pages**) and delete the Supabase project.

**Anything made while signed out** on a device is added to your account the first time you sign in there.

## Install on your phone

Open your Pages address and add it to your home screen. It then opens full-screen like a normal app.

- **iPhone (Safari):** Share → Add to Home Screen.
- **Android (Chrome):** ⋮ → Add to Home screen / Install app.

## Part photos

### 1. Add photos to your account
- **One at a time:** tap a part in Collection → Parts, then **Add your own photo**. For a special colour, use **Add photo** next to that colourway in the part's **Colourways** list.
- **Lots at once:** Collection → Parts → **Import photos**, and pick many images. File names are matched to parts automatically, including:
  - Part names in either naming: `Hells Hammer.png`, `HammerIncendio.png`
  - Image-site style names: `BladeHellsHammer.png`, `BitKick.png`, `Ratchet1-60.png`, `OverBladeTough.png`, `AssistBladeSlash.png`
  - A colourway in brackets: `HellsHammer (Metal Coat Blue).png`, `BitKick (Pink).png`
  - Ratchet and bit codes: `3-60.png`, `LF.png`

  Anything that doesn't match is listed so you can pick the part yourself.
- White backgrounds are removed automatically, or later with **Remove white backgrounds**.

### Photos already in the app
Two files ship with 724 photos, so everyone sees them straight away:
- **`part-photos.json` (about 5 MB):** a standard photo for almost every blade, over blade, assist blade, ratchet and bit. 263 are from the [BEYBLADE X database](https://beyblade.phstudy.org), and 21 are the owner's own photos where the site has none. This file loads first.
- **`part-photos-colours.json` (about 6 MB):** 440 colourway photos, like Dagger Dran in purple from Random Booster Vol. 8, Kick in pink from the dual pack, or Hammer Incendio in Metal Coat: Blue. This file loads straight after.

The credit shows under Collection → Parts and on part pages. Only Tricera Spiky has no photo. Some newer CX blades only have a limited-release picture on the site, so their photo shows that release's colour.

**Exporting later:** **Export photos for the app** writes everything, standard and colourway photos, into one `part-photos.json`. Upload that, and either keep `part-photos-colours.json` or delete it. Both work.

### 2. Publish them for everyone (do this last)
Once your photos are in, publish them in one go:

1. Open **Settings → Part photos for everyone** and tap **Export photos for the app**. This downloads `part-photos.json` with your photos of official parts, including colourway photos, merged with anything already published. Custom parts only exist in your account, so they're left out.
2. Upload `part-photos.json` to the root of your GitHub repo, next to `index.html`. Netlify redeploys automatically.
3. Check **Settings → Part photos for everyone**. "Published in the app now" should show the new number. Close and reopen the app if it doesn't.

Everyone then sees those photos instead of the drawn icons. Anyone who adds their own photo for a part still sees theirs. To add more later, repeat these steps.

Only publish photos you took yourself or have permission to share. Photos saved from other websites (BeyBXDB, Beyblade Hub, the Beyblade Wiki) are usually owned by Takara Tomy, Hasbro or the photographer.

## Clips and storage

- **Where clips live:** videos are stored in the browser on the device that recorded them. Match details sync everywhere; the video files don't, because they're too big to sync cheaply.
- **Keeping clips safe:** use **Save** on a clip to put it in your gallery.
- **Storage meter:** the meter in Clips shows how much space the browser gives the app on that phone.
- **Frame rate:** phone browsers usually record at 30 or 60 fps. The picker only offers what your camera reports. For 120/240 fps slow-mo, film with your phone's camera app in Slo-mo mode, then use **Clips → Import video**.
- **HTTPS required:** the camera only works over HTTPS (Netlify) or on `localhost`.

## Run it locally

Any static web server works for everything except sign-in and sync:

```bash
cd beyx-tracker
python3 -m http.server 8000
# open http://localhost:8000/
```

To try sign-in locally too, use the Netlify CLI (`npm i -g netlify-cli`, then `netlify dev`). Add `http://localhost:8888/api/discord-callback` to the Discord app's redirects, and put the three keys in a `.env` file that you don't commit.

## Project layout

```
beyx-tracker/
├── index.html            page shell
├── styles.css            design tokens (light + dark), layout, components
├── app.js                the app: parts database, scorer, camera, sync, views
├── config.js             turn cloud sync on or off
├── part-photos.json      (optional) part photos everyone sees, exported from Settings
├── manifest.webmanifest  home-screen install
├── icons/                app icons
├── lib/qrcode.min.js     QR codes for Blader codes (qrcode-generator, MIT licence)
├── netlify.toml          Netlify settings (publish folder, functions folder)
├── package.json          the one dependency the functions use (@netlify/blobs)
└── netlify/
    ├── lib/auth.mjs                signs and checks sign-in tokens
    └── functions/
        ├── discord-login.mjs       /api/discord-login: sends you to Discord
        ├── discord-callback.mjs    /api/discord-callback: Discord sends you back here
        ├── sync.mjs                /api/sync: saves and loads your items
        ├── live.mjs                /api/live: live matches between two phones (rules in lib/match.mjs)
        ├── ltourney.mjs            /api/ltourney: live tournaments (rules in lib/tourney.mjs)
        └── blader.mjs              /api/blader: Blader code accounts and Family
```

### Updating the parts database

Parts and products live at the top of `app.js`. The catalogue was rebuilt from the Beyblade Wiki's Takara Tomy and Hasbro product lists in December 2026, up to BX-57, UX-22 and CX-20.

| What you're adding | Where it goes |
|---|---|
| Blades, with type and series | `BLADES` |
| Hasbro names | `HASBRO` |
| CX assist blades | `ASSISTS` |
| CX over blades (the extra ring on Expand blades, such as the T in TQ5-50GN) | `OVERS` |
| Ratchets | `RATCHETS` |
| Bits | `BITS` |
| Blades with the ratchet built in (Bullet Griffon, Glory Valkyrie and so on) | `FIXED_RATCHET_BLADES` |
| Products, written as `"Blade\|Assist\|Ratchet\|Bit\|Over"` combos (leave the over off if there isn't one) | `SETS` |

- **New releases:** usually one line in `SETS`, plus a line in `BLADES` if the blade is new.
- **Random boosters:** get one `SETS` line per possible pull, because each box holds only one.
- **Customize sets with loose parts:** write each loose part as its own combo, for example `"||1-70|"` for a ratchet or `"|||LR"` for a bit.
- **Renaming a set:** that changes its key. Add the old key to `SET_ALIAS` so anyone who owns it keeps their count.

## Notes

Fan-made and not affiliated with Takara Tomy or Hasbro. Beyblade and Beyblade X are trademarks of their owners. Part icons are drawn by the app; any photos are ones you add yourself.

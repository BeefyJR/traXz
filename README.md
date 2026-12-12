# traXz setup guide: your own Google Drive sync, share links and Spotify

traXz has no server. Everything runs in your browser, and the sign-ins use credentials that you create yourself, so your music and logins stay between you, Google and Spotify.

You need:
- The app hosted at an **https** address (GitHub Pages and Netlify are free and work well). Example below: `https://yourname.github.io/traxz/`
- A Google account and a Spotify account.

Everything you paste into the app is saved on your device only.

---

## 1. Google Drive sync (backs up and syncs your library)

1. Go to https://console.cloud.google.com and create a project (any name).
2. **APIs & Services > Library**: search for **Google Drive API** and click **Enable**.
3. **APIs & Services > OAuth consent screen**: choose **External**, fill in the app name and your email, and save.
   - While the app is in "Testing", add your own Google account (and anyone else who will use it) under **Test users**.
   - Google will show an "unverified app" warning when you sign in. Choose Advanced > Continue. This is normal for your own project.
4. **APIs & Services > Credentials > Create credentials > OAuth client ID**:
   - Application type: **Web application**
   - **Authorized JavaScript origins**: `https://yourname.github.io`
   - **Authorized redirect URIs**: the address shown in traXz under Settings > Backup > Google Drive sync. It looks like `https://yourname.github.io/traxz/` and must match exactly, including the trailing slash.
5. Copy the **Client ID** (it ends in `.apps.googleusercontent.com`).
6. In traXz open **Settings > Backup > Google Drive sync**, paste the Client ID, and tap **Connect**.

Notes:
- traXz only asks for the `drive.file` permission, so it can only see files it created itself (the "Tracks" and "Tracks shared" folders).
- The sign-in lasts about an hour. After that, tap Sync and it reconnects.

---

## 2. Share links (optional)

Share links let someone play a song, album or playlist without signing in. This needs a Google API key in the same project.

1. **APIs & Services > Credentials > Create credentials > API key**.
2. Click the key and set:
   - **API restrictions**: Restrict key > **Google Drive API** only.
   - **Website restrictions**: add `https://yourname.github.io/*`
3. Paste the key in **Settings > Backup > Google Drive sync** (the "Google API key" field), or the first time you tap Share, which asks for it.

The person you share with opens the link in a traXz copy that has its own key, or in yours.

---

## 3. Spotify (import your playlists)

1. Go to https://developer.spotify.com/dashboard and click **Create app**.
2. Under **Redirect URIs** add the address shown in traXz's Connect Spotify dialog. It looks like `https://yourname.github.io/traxz/`. It must be https (or `http://127.0.0.1`). `localhost` is not accepted.
3. Select **Web API**, accept the terms and save.
4. Copy the **Client ID** from the app's settings page. You do not need the Client Secret.
5. In traXz start the Spotify import, paste the Client ID when asked, and approve the permissions.

Notes:
- Spotify apps start in "development mode": only accounts you add under **User Management** in the dashboard can connect. Add your own account there. Spotify's current rules on user limits can change, so check the dashboard.
- traXz only reads your playlists (`playlist-read-private`, `playlist-read-collaborative`). It never changes anything on Spotify.

---

## Troubleshooting

| Message | Likely cause |
| --- | --- |
| `redirect_uri_mismatch` (Google) | The redirect URI in Google Cloud does not exactly match the address in traXz. |
| `Error 403: access_denied` (Google) | Your account is not listed under Test users. |
| `INVALID_CLIENT: Invalid redirect URI` (Spotify) | The redirect URI in the Spotify dashboard does not match exactly. |
| Spotify connects but returns nothing | Your account is not added under User Management. |
| Share link says "no longer shared" or fails | The API key is missing, is not restricted to Drive API, or does not allow your site address. |
| "Spotify needs a secure address" | traXz is open from a non-https address. Open it from your https site. |


---

## Project layout and building

| File | Purpose |
| --- | --- |
| `index.html`, `ui.js` | Page shell and the loader that picks the Classic or Modern interface |
| `classic.js` / `classic.css` | Classic interface (phones, tablets, narrow windows), **minified, this is what runs** |
| `modern.js` / `modern.css` | Modern interface (computers), **minified, this is what runs** |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Offline cache, install info, icons |
| `src/` | Readable, unminified originals of the four files above. Edit these. |
| `README.md` | This file: setup guide, layout and the full changelog |

Deploy every file except `src/` (leaving it online is harmless).

After editing anything in `src/`, rebuild the minified files from the project folder:

```
npx terser src/classic.js --compress passes=2 --mangle --format comments=false -o classic.js
npx terser src/modern.js  --compress passes=2 --mangle --format comments=false -o modern.js
npx csso-cli src/classic.css -o classic.css --no-restructure
npx csso-cli src/modern.css  -o modern.css  --no-restructure
```

Top-level names are deliberately not renamed (the files are plain scripts that share one global scope).

Sections inside `src/classic.js` and `src/modern.js` start at `>>>>>>>>>>` banners (01 foundation, 02 media UI, 03 player actions, 04 layout controls, 05 library tools, and 06 modern-only additions). Search for the banner to jump to a section.

---

# Changelog

NEW - Artist pictures: hero with the artist's Spotify picture on the artist page (computer interface)

- Settings > Library > Artist pictures. "Show pictures" is off by default. Spotify shows whether the connection is set up (tap it to connect or disconnect; it is the same connection as the playlist import). Load all looks up every artist and featured artist in your library in one go (progress as messages; open it again to stop). Clear forgets the saved pictures.
- When on, clicking an artist's name opens a page that starts with a large round picture, the name and the number of songs, then the song table. The picture pops in and the texts follow. The top bar keeps only the back button and the tools.
- Nothing is drawn as a stand-in: when the setting is off, Spotify is not connected, or Spotify has no picture for that exact name, the page looks as before (name in the top bar).
- Pictures are kept on this device in their own small database (tracks-artimg, up to 600 artists, picked up from the first version's saved pictures automatically), so they show instantly and offline. A name Spotify does not know is checked again after a week; a failed lookup waits a minute.
- The "Songs" heading above an artist's own songs is back, like "Featured on", which still separates the songs where the artist is a guest (both show only when the artist also has featured songs).
- FIX: the tails of g, y, q, p and j were cut off in the big name.
- Code: artImgGet / artPreload / artHeroPrep / artHeroHtml / artHeroAnim before fbar() in src/modern.js; fbar() takes an optional fifth argument (a class); the Artist pictures card in openSettings (Library tab); .ahero style lines at the end of src/modern.css.

NEW - Settings > Library > Music folder: add songs from a folder on your device (both interfaces)

- Choose a folder and every song in it (subfolders too) is added to the library by itself. A .lrc file with the same name as a song is attached as its lyrics. Hidden folders and files that are not songs are ignored.
- No questions asked while importing. A song is skipped when it is surely the same: an identical file, or the same title and artist with (nearly) the same length ("Song (1)" and "Song - copy" count as the same title). Different recordings that share a title are both kept.
- When songs were added, a popup opens with "Upload to cloud" (Google Drive, with live progress) and, if some songs are only in Drive, "Download all for offline play". Without a Google Drive connection, Upload opens the Drive setup.
- The Music folder card sits at the bottom of Settings > Library: Folder and Auto-check. Inside the folder sheet a round refresh button (next to Choose folder) adds the songs that are new in the folder.
- Chrome and Edge on a computer remember the folder. Auto-check (on by default) looks for new songs when traXz opens, when you come back to it and every minute while it is open. The browser may ask for permission again after a restart: The refresh button asks and then scans.
- Phones, Safari, Firefox and Brave (unless switched on) cannot keep a folder open: the refresh button opens the folder picker again. Files added before are skipped, and a song you deleted in traXz does not come back. "Forget this folder" clears that memory.
- The folder link is stored only on this device (its own small database plus the setting tracks-mf, which is left out of backups).
- Code: new block "Music folder" before the start-up code in src/classic.js and src/modern.js; addFiles(files,opt) takes {dup:'auto'}; one style line (#mfpp) in both stylesheets.

FIX - phone: stutter in animations while music plays

- One style rule for the wide album page made the browser restyle nearly the whole app each time anything changed, including the song time every second. The page now gets a simple marker instead. It looks the same.

FIX - phone player: the cover no longer jumps when it shrinks or grows

- The frame now changes size gradually (0.75s) and the picture is re-cropped along the way, without being stretched. The bottom fade eases in and out with it.

FIX - phone player: blurred fade under the buttons is back, slower shrink / grow

- In the close-up cover state the picture fades into the blurred background again, instead of into a plain dark colour.
- The cover takes 0.68s to shrink or grow (it was about 0.37s).

UPDATE - phone: lighter, smoother animations (Classic interface)

- Lyrics: the lines around the sung one still fade and shrink, but are no longer blurred.
- Rows and cards appear faster while scrolling, with a shorter rise.
- Performance Auto on phones keeps interface animations at normal length, even on slower devices. It still lightens the heavy effects.
- The moving loading bar is animated with a transform.

NEW - export a whole album or playlist (both interfaces)

- The 3 dots menu of an album or playlist has "Export album" / "Export playlist". It saves one ZIP with the songs numbered in order, an .m3u8 playlist file and the cover (when the album / playlist has its own picture).
- Works for Liked Songs and Rotation too.
- Songs that are only in Drive are downloaded first if you are signed in; otherwise they are left out and you are told.

UPDATE - phone: folder buttons and logo

- Inside a folder (Albums and Playlists), back and the 3 dots now sit in the same places and are the same size as on an album / playlist page. The folder name is between them. Artist and record pages in Songs use the same back position.
- A small traXz logo sits in the top middle, between + and the gear.

UPDATE - phone player, third performance pass (Firefox on Android)

- Auto performance mode now starts Firefox on Android in the light-GPU look: no frosted glass, no moving blobs, still covers, simpler song transitions. Interface animations keep their normal length.
- In that look the cover grows / shrinks (and moves for lyrics) with a transform instead of animating its size, and its bottom fade is a plain dark gradient instead of a mask. The lyrics list has no edge-fade mask.
- Opening / closing the player no longer fades the blurred background as one big layer.

UPDATE - phone player, second performance pass

- Once the big player is open, the page underneath (top bar, list, bottom bar, mini player with their frosted blur) is no longer drawn. It comes back the moment the player starts to close.
- The controls rising in no longer also scale (opacity and slide only).
- Drifting blobs are about 40% smaller on touch screens.

UPDATE - lighter phone player (Classic interface)

- Drifting background blobs no longer use a CSS mask (three large off-screen surfaces less); the colour fade is built into the blob itself.
- The blobs rest while the cover moves, while the player opens / closes, and while a sheet or the queue covers the player.
- Opening / closing the player: the fade is carried by the background layer, no full-screen colour animation any more.
- Phone player cover: removed a large blurred shadow that the cover mask was clipping away anyway (it was still being drawn every frame of the move).
- Close / like buttons in the close-up cover state use a plain dark tint instead of a live backdrop blur over the moving background. Same for the lyrics Resync pill.
- Performance mode starts in Auto on touch devices (if you never chose one). While the player opens, Auto counts slow frames; after two stuttering openings in a row it switches to the light look on its own. Choosing Auto again in Settings re-tests the device.

UPDATE - PC: Resync button in the Now playing panel

- After you scroll the panel's lyrics, they stay where you put them and a "Resync" button appears. It brings back the line being sung (clicking a line also does).

UPDATE - phone player and lyrics

- Settings: the "Swipe back" switch is gone. Swipe back is always on.
- Lyrics: after you scroll away, a clear "Resync" button appears at the bottom (it replaces the small round icon).
- Phone player: "Player options" opens to the left of its button, so the play controls stay free.
- Phone player: previous and next sit closer to play / pause.

UPDATE - new expanded player on phones (portrait)

- New layout: close and like / add at the top, a large rounded cover, title with the queue button beside it, seek bar, transport, then normalize + edit (bottom left) and player options + lyrics (bottom right).
- The cover moves up close by itself after 5 seconds. Tap it to make it small again (it then stays small), tap once more for the close-up.
- Opening: the mini player cover grows into the big one and the controls rise in one after another. Closing does the reverse.
- Lyrics: small cover, title and queue button on top, the words below.
- The volume slider is not shown here (use the phone's volume buttons). PC, tablet and landscape are unchanged.

UPDATE - player background: "Mirror edges" switch (both interfaces)

- In Settings > Player background (Cover and Blobs + cover styles) there is a new "Mirror edges" switch. When you move or zoom the picture out and an edge shows, turn it on and the picture continues as mirror image, image, mirror image... on every side, so there is no empty edge. It is saved per album / song like the other background settings.
- Works for pictures, album covers and GIFs. A video background is not mirrored.

UPDATE - expanded player: soft glow on the seek bar playhead (both interfaces)

- The round playhead and the white part of the progress line that has already played now have a soft white glow in the big player. The times next to it are unchanged.

FIX - queue window is now truly modal (both interfaces)

- While the queue window is open, the page behind it can no longer be hovered, pressed or scrolled (rows, buttons, the navigation bar, the dock handle and the volume bar). A click outside the window closes it and does nothing else.

FIX - queue window: clicking outside it only closes it (both interfaces)

- When the queue window was open and you clicked outside it (not the X), the window closed but the click also went through to whatever was behind it, for example playing a song. That click is now used up by the close.

FIX - selection mode: the featuring artist no longer drops to a new line (both interfaces)

- When you turned on multi-select in a song list, "feat. ..." moved below the artist name. The artist name now stays inline with it, as in the normal list.

FIX - PC: clicking a pinned folder in the navigation bar only folds / unfolds it

- A pinned folder in the bar no longer jumps to the folder's screen. Clicking it just unfolds or folds it in the bar, like a solo navigation control.
- To open the folder's screen, right-click or hold the pinned folder and choose "Open folder".
- Pinned albums and playlists (and pins inside an unfolded folder) still open as before.

FIX - PC: pinned folders in the navigation bar

- Clicking a pinned folder now always jumps to that folder's screen (it also unfolds in the bar if it was folded). Clicking it again while it is showing and unfolded folds it.
- The grey line under the last item of an unfolded pinned folder is gone.
- A pinned folder now has a folder silhouette: a border in the folder's colour with a tab on the top left.

FIX - lists no longer replay the scroll-in effect after a menu (both interfaces)

- When a menu closed (or you liked a song, sorted, etc.) the list was redrawn and the rows fell back into the fade-and-rise sequence. Rows you have already seen on the page now stay put; only rows you have never seen are revealed. Going to another page starts fresh.

UPDATE - artist name stands out (both interfaces)

- Song lists: the title stays bold, the main artist is regular weight at about 80% white and featuring artists stay muted gray, so there are three clear levels.
- Big player, bottom bar and Now playing panel: the main artist is brighter and a little bolder. In the players the song title is a touch dimmer so the artist reads first. Featuring artists stay plain.

FIX - closing popups animate from where they were (both interfaces)

- The fading copy of a closing popup was missing some of the popup's styles: on PC it dropped to the bottom of the screen while shrinking, and the Settings window lost its two-column layout while closing. It now keeps the exact look and place it had.
- The volume bar can no longer be closed twice at once.

FIX - PC: right-click menu is now the same small popup as the 3-dots button

- Right-clicking a song, album, playlist or folder (or empty space) used to open a wider, big-title copy of the menu at the cursor. It now opens the same compact popup as the 3-dots button. Both interfaces.

FIX - PC: hiding / showing the navigation bar no longer makes the top bar twitch

- The top bar used to be slid sideways while its width jumped, so a gap showed at one end and its buttons and blur jumped. Now its edge glides together with the content below, so it resizes smoothly.

UPDATE - new animations (both interfaces)

- Big popups (menus, pickers, settings, details, share cards) use Spring pop: they grow in with a soft overshoot and shrink away when closed. On a phone the sheet also rises a little from the bottom edge.
- Small question dialogs (confirmations, rename) use Dialog pop: a quick scale-in with a fade.
- Right-click menus, the like / add menu, the volume bar and the player options menu grow out of the point they belong to, and their items drop in one after another (Menu from anchor).
- Messages (toasts) drop in with a soft overshoot and lift away when they leave.
- Buttons ripple from the point you tap (pills, chips, icon buttons, menu rows).
- Song rows and album / playlist / folder cards fade and rise into view as you scroll (Reveal on scroll). Anything already on screen stays put, so redrawing the list never flickers.
- Lyrics: the line being sung is sharp and full, the lines around it fade, shrink and blur with distance (Lyric focus). Scroll the lyrics yourself and everything becomes readable again.
- All of it respects reduced motion, and Performance mode (Interface animations) shortens or skips it.

FIX - baked loop / join: cleaner sound on phones

- Baking no longer clips: where a crossfade added up past full scale, the 16-bit file used to cut the peaks (crackle). The file is now brought down just enough to stay clean, only when needed.
- Volume normalization now asks the phone for large audio buffers (playback mode) instead of the smallest ones, which glitch on weaker phones. Both interfaces.

UPDATE - "Album name in song files" popup has its own icons

- Save as record: a disc. Create or join an album: stacked albums with a plus. Ignore it: a crossed circle. Both interfaces.

UPDATE - PC: narrower popups

- Popups (Create, menus, confirmations, pickers and the rest) are now 360px wide instead of 520px. The busier ones keep 420px. Right-click menus and Settings are unchanged.

FIX - big player: back button in small windows (PC interface)

- In a narrow PC window the cover area sat on top of the back (down arrow) button, so clicks never reached it. The button now sits above the cover and works at every window size.

UPDATE - beat effects removed (both interfaces)

- The whole beat-effects feature is gone: the glow / bounce / ripple engine, its settings sheet, the "Beat effects" entry in the big player menu, the "Beat effects" option in Performance mode, and its styles.
- Volume normalization keeps working (it uses its own small audio path now). Playback no longer runs through the old analyser / delay chain.

UPDATE - big player: output device removed

- The "Output device" entry is removed from the big player menu. Output is still chosen in Settings > Sound (and from the Now playing side panel on PC).

UPDATE - PC: no cover size button

- The cover size button (top bar and inside folders) is removed from the PC interface. The phone interface keeps it.

UPDATE - every popup uses the compact settings look

- All popups (menus, confirmations, rename, song / album / playlist / folder details, pickers, background, beat effects, Google Drive, sharing, duplicates, tagging, output device, crop and position, make cover, and the rest) now match the new Settings: small title bar, 13px text, 10px section labels, soft grey cards, 9px-radius buttons and fields.
- Selected options and the main button are filled with the theme text colour; delete / danger actions stay red.
- Menu groups (Queue, Browse, Manage ...) sit inside one card each, with their heading inside the card.
- PC: a centred card, 360px wide (420px for the busier ones). Phone: the same bottom sheet as before, in the compact look. Touch screens keep 16px fields (no zoom on focus) and bigger tap targets.
- Right-click context menus, Settings and the confirmation toast keep working as before (the toast is now slightly smaller). Both interfaces.

FIX - settings: paired cards match in size

- Look: Background and Performance mode now always have the same height (when one grows, the other follows). Both interfaces.
- Backup: Sync and Device now always have the same height. Both interfaces.

UPDATE - new settings menu

- Settings (both interfaces) now use the compact sidebar + cards design: Look / Playback / Library / Backup on the left, small cards on the right, Undo and Sync under the tabs, close button top right. On a phone the tabs sit in a row on top and the cards stack in one column.
- Every selected option (sidebar tab, segmented choices, theme, animations, performance mode, switches) is filled with the theme text colour, never the song colour, so it is always visible on any theme.
- Cards keep their own height; Background and Performance mode sit side by side; the two right-click toggles are removed.
- All settings and their actions are unchanged; long descriptions moved to tooltips.


FIX - smoother switch between the PC and the phone interface

- When the window crosses the limit, a black cover fades in over the whole screen (including the buttons that sat outside the app area), then the splash plays on the same black. No old buttons stay visible.


FIX - big window song rows

- Big window (Album column shown): the song name and the artist sit close together, centred on the cover, instead of being pushed apart.


FIX - album or record, never both

- A song that already had both an album and a record (older data) now loses the record when the app starts, so only the album remains and the song can be edited normally. Both interfaces.


UPDATE - album column, panel gives way to songs, splash back on switch

- PC song list: the album / record name is no longer next to the artist. In a roomy window the list grows wider and the album / record has its own Album column (click the heading to sort by album).
- Interface switch (PC <-> phone): the intro splash is back. The old interface is still hidden the moment the window crosses the limit.
- Smaller window: the song list keeps its room first. The Now playing panel narrows (down to about 200px) and then disappears; the bottom player bar stays.


UPDATE - compact list everywhere, centred cards, silent interface switch

- PC song list: the compact table (cover, title over artist, time) is now the layout at every window size. The wide table with the Artist / Album / Added column header is removed.
- PC albums, playlists, folders: cards keep a fixed size per cover-size setting and the grid is centred, so spare room is split evenly left and right instead of leaving one big gap on the right. The grid also uses the whole content column.
- Switching between the PC and the phone interface (window resized across 640px): the old interface is hidden the moment the limit is crossed (no squeezed navigation bar / buttons), and the splash screen is skipped for that reload.


UPDATE - PC full player, Now playing, one list layout, fixed card sizes

- PC full player: the normalize button sat too far left and too low (leftover phone offsets). It now sits in the top row between the options and the lyrics button, evenly spaced.
- Now playing panel and the bottom player bar: only the artist is shown. The album / record name is gone from both.
- PC song list: one layout at every window size (cover, title, artist, album, added, time). It no longer switches to the compact title-over-artist table when the window gets smaller, and row size / text size no longer change at the 900px / 760px breakpoints.
- PC albums, playlists and folders: cards keep a fixed size for the chosen cover size (Small / Medium / Large / Custom). A smaller window shows fewer columns instead of resizing the cards.


UPDATE - album / record in one slot, tab order

- Playlist pages: the song line under the title shows the artist only. The album / record name is no longer next to the artist (Modern wide list too; the Album column still has it).
- Songs: a song shows its album, or its record when it has no album, in the album position (song lines, full player, Album column). Never both.
- Edit song: only one of Album or Record can be filled. Typing or picking one clears the other; saving with an album removes the record.
- Phone: tab order is now ALBUMS, SONGS, PLAYLISTS (swipe left/right follows the same order).


FULL PLAYER TITLE, PC ALBUM WIDTH, NORMALIZE DOT, PC SCROLLBAR

- Full player: song name, then the artist, then the album / record name, each on its own line (both interfaces).
- PC: the stray dot at the bottom middle of the screen in the full player was the normalize button's "on" marker, drawn at the wrong place. Fixed.
- PC album / playlist page: the page is wider (up to 1440px) and the track rows fill the whole column instead of a narrow centred strip.
- PC scrollbar: the native one ran under the header and the bottom player bar. It is replaced by a slim scrollbar that sits between them. It fades in while scrolling or when the pointer is at the right edge; drag it or click the track to page.

PHONE: SELECT GESTURE, CLEANER HEADER, ALBUM / PLAYLIST BAR, SONG MENU

- Song menu (right-click and the 3 dots, both interfaces): the two "Go to" entries now have their own "Browse" section instead of sitting under Queue. Remove from playlist / album and Use as cover moved to a "Manage" section below them.
- Phone: the multi-select button and the cloud button are gone from the top bar (Google Drive sync is still in Settings, and the Sync button there).
- Phone: hold two fingers for 1 second on an album, playlist or folder to switch multi-select on (the held album / playlist is picked). Do it again to switch it off. The same gesture on a song row switches song selection on and off (Songs tab, album and playlist pages).
- Phone, album / playlist page: the Add songs and Add to queue buttons are removed. "Add album to queue" / "Add playlist to queue" and "Add songs" are in the 3 dots menu. Back and 3 dots are now 44px circles like the top buttons, with the same side margins and room from the top.
- Liked Songs and Rotation now have the 3 dots too (Add playlist to queue, Sleep timer).

SONG MENU REORDER
- The song menu (the ... button) is now in sections: ADD TO (Liked Songs, playlist, album), QUEUE (Play next, Add to queue), then "Go to <record name>" and "Go to <album name>" (each shown only when the song has one), Share and Export side by side, Edit details / Replace audio file / Trim & loop / Sync lyrics as a row of icons (hover for the name), and Delete song at the bottom.

REMOVE TAGS IN MULTI-SELECT
- Select songs > Tag: new "Remove from these songs" row (Artist, Featuring, Album, Record, Cover). Tap one or more to switch them on, then Apply. The matching field is greyed out and cleared from every selected song.
- Removing tags is recorded in Settings > Library > Change history, so Undo brings them back.

ALBUM NAME OPTION AND TAG RESCAN
- Settings > Library > Album name in song files: choose where the album tag of an imported file goes: Record (default), Album (join or create an album with that name) or Ignore it. Applies to files, folders and the Spotify zip.
- Settings > Library > Rescan song files for tags: reads the tags in your files again. Pick what to read (name/artist/featuring, album name, cover). By default only empty fields are filled; "Replace what is already filled in" overwrites. One Undo / Change history step covers the whole rescan.
- Replaces the old "Add albums from song files".

FIX - FEATURING AND NO AUTO ALBUMS
- Importing songs: the Artist field now holds only the main artist. Names after a comma or "feat./ft./featuring" in the artist tag go to Featuring only, never in both.
- The album tag in song files is ignored: no album is created or joined automatically (files, folders, Spotify zip). Importing a folder as an album still works.
- Removed Settings > Library > "Add albums from song files".
- Exception list for artist names that contain a comma (Tyler, The Creator; Earth, Wind & Fire; Crosby, Stills & Nash...). These stay as one artist. Add your own in Settings > Library > Artist names with a comma. Artists already in your library are also never split.

CHANGE HISTORY, ALBUMS FROM FILES, LYRICS SYNC
- The cover is much bigger (about 170px on desktop, 140px on phones) on the two screens with the Import / Make / Remove cover buttons: Song details and New / Customize playlist. Nowhere else.
- Settings > Library > Change history: lists recent changes (newest first) with the time. "Go back here" undoes that step and every change made after it (it asks first when that is more than one step). Clear history removes it. Kept small on purpose: last 10 changes, 30 days, on this device only.
- History now also records song edits (name, artist, cover, album...) and moves into an album, not only deletions. The Undo button in Settings still undoes the newest step.
- Albums from song files: the album tag of MP3, FLAC, M4A and Ogg files is read on import (files, folders and the Spotify zip). Songs join the album with the same name or a new one is created. Album artist is used when the file has one. Folder-as-album import still wins over the tag.
- Settings > Library > Add albums from song files: does the same for songs already in the library that have no album (can be undone from the history).
- Long song name (desktop): the slide now loops by itself (slide, rest, slide...) without the pointer; hovering still plays it at once.
- Lyrics: scrolling the lyrics now keeps them where you left them. A small sync button appears in the lyrics; tap it (or a line, or change song) and the lyrics follow the song again.

CLOUD SYNC WINDOW RESTYLE
- The Google Drive window and its setup guide now use the same look as the Settings menu: large title with close button, padded body, rounded cards with small uppercase headings (Status, Connection setup, Sign in with a token), and the same row style for Disconnect.
- The info (i) and Back buttons sit in the header next to the close button.

CLOUD SYNC SCREEN (phone and desktop)
- New layout: status card with a coloured dot (green connected, red error, grey off), full-width Sync / Download buttons, and collapsible "Connection setup" and "Sign in with a token" sections.
- Visual progress: a progress bar shows "Uploading 3 of 12" or "Downloading 3 of 12", the song name and a live percentage (real byte progress per file). Other steps (connecting, reading Drive, merging, saving library) show a moving bar. The cloud button in the top bar pulses while syncing.
- A second bar shows how many songs are saved on this device.
- Copy token is now always visible (it was pushed off screen by the button row on phones); it is greyed out until you are signed in, and also works where the clipboard API is blocked.
- Redirect URI has its own Copy button.
- Info (i) button in the title, and next to the client ID and API key fields, opens a step-by-step guide for the Google Cloud project, Drive API, OAuth client ID, API key and common errors, with copy buttons for the exact origin and redirect URI.

FIX - phone sliders and Songs list

SLIDERS (phone / touch)
- Every slider (seek, volume, settings, effects, trim, cover editor) now follows the finger directly: touch anywhere on it and drag. Before, the pull-to-refresh guard and the screen-edge back swipe could cancel the drag, so the slider felt stuck or only jumped.
- The edge back-swipe and the pull-to-refresh guard now ignore touches that start on a slider.

SONGS LIST (phone)
- Song numbers are gone from the Songs section (the select checkbox still shows in select mode).
- The artist / feat. / album line can use two lines instead of being cut off after a few letters.
- Tighter row end (like, lyrics mic, time, 3 dots) so the title gets more width.

FIX - "Sync failed: offline" while online

- Signing in to Google tested only accounts.google.com first, and any failure of that one request (ad blocker, privacy shield, network filter) was reported as offline. If that test fails, the app now checks its own site too and goes on to sign in when that answers. It reports offline only when both fail.

UPDATE - set up your own accounts (Google Drive, share links, Spotify)

- The Google API key for share links is no longer built into the app. Paste your own in Settings > Backup > Google Drive sync, or when Share asks for it (the dialog now has a field and a Save key button). It is stored on this device only. Advanced: you can still paste it into GKEY0 in the code.
- Spotify no longer falls back to another person's address when the page is not https. It now explains that Spotify needs a secure address.
- New SETUP.md: step-by-step guide for the Google OAuth client, the API key and the Spotify app.

traXz 2.5 V3 - polish pass

BUGS
- Added the missing "undo" icon (queue Undo button and Settings > Undo were drawing an invalid SVG path) in Modern and Classic.
- Spotify: spRedirect() fell back to the Netlify debug address on any other origin. Netlify removed; GitHub Pages is the only redirect URI.

CONSISTENCY
- App name is "traXz" everywhere visible: manifest name/short_name (was "traX"), service worker header.
- American spelling in all visible text (Color, favorites, customizable); "Switching..." now uses the ellipsis character like every other string.
- Classic now has the same readable-accent safeguard as Modern (grey or dull album art no longer makes the accent disappear).
- Modern (PC) wording says Click / Double-click instead of Tap / Double-tap. Classic (phone) keeps Tap.

INSTALL / PWA
- manifest: added id, description, categories, orientation; icons split into separate "any" and "maskable" entries.
- index.html: added favicon link, description, and iOS/Android web-app meta tags (install shortcut name is traXz).

DEAD CODE REMOVED (nothing referenced it)
- Modern: cropTf
- Classic: gis, lyKey, cropTf, exportBackup, fmtLen, DOCKS, dkMax, IC_NAME, IC_ICON, IC_POS, IC_TAB, icSave

NOT CHANGED ON PURPOSE
- Storage keys (tracks-*) and Drive folders ("Tracks", "Tracks shared"), so existing libraries and backups keep working.


UPDATE - records in album sort, simpler settings

ALBUM SORT / COLUMN
- Sort by Album now treats a song's record as its album name when it has no album ("Album / record A to Z" and "Z to A"). Songs with neither still sort last.
- The Album column (wide list) shows the record when a song has no album, as a link to that record. In that case the record no longer repeats under Artist.

SETTINGS (Modern and Classic)
- Removed the Top bar color / transparency / blur setting. Its old saved value is cleared on start.
- Tabs: Look, Playback, Library, Backup (the separate Layout / Interface tab is gone).
- Look: Layout (mode + navigation bar), Theme (+ background image/video), Performance (+ animated media).
- Playback: Sound, Buttons and menus (playlist buttons + right-click + hints).
- Library: library tools + lyrics in one card.
- Backup: sync, backup file and protection in one card.


UPDATE - automatic interface, sync button, top bar look

INTERFACE
- Removed Settings > Interface style. The interface is automatic: Modern on computers (mouse/trackpad, window 640px or wider), Classic on phones, tablets and narrow windows. The ?ui= address option is gone.
- Layout mode (Auto / Phone / PC) removed from Settings; Auto is the only behavior. Old saved values (tracks-ui, tracks-layout) are cleared on start.

CLOUD SYNC
- Settings now has a Sync button (Google Drive) at the bottom, right next to Undo, visible on every tab. The header sync button stays.

TOP BAR
- New Settings > Look > Top bar: Transparency and Blur sliders, each with its own reset button. Applies to the top bar and the navigation bar. Untouched = original look.


UPDATE - cleanup and reliability pass

UNDO
- Undo now survives closing the app: the last 10 steps are kept on this device for 30 days (local "trash" store, DB version 5; never synced, never in backups). Deleted songs keep their audio and custom covers.
- If an undo fails, the step stays in the list instead of being lost.

LOADER (ui.js)
- Scripts are added in order with async=false instead of document.write.
- Computer test is stricter: phones, tablets and iPads with a mouse (or asking for the desktop site) stay on Classic.
- Resizing across 640px keeps your place (tab, open folder / album / playlist, scroll). It waits while a dialog is open instead of reloading it away.

CLEANUP
- Removed the LAY object, setLayout and the old tracks-ui / tracks-layout / tracks-topbar cleanup code from the app files (the loader clears those keys once).

TOP BAR
- Sliders now drive the same gradient as the default look (default = 34% transparency, 18px blur), so the first touch causes no jump.

LOGIN
- Spotify redirect address is now this page's own https address (the Connect dialog shows it); falls back to the GitHub Pages address only when the page is not on https / 127.0.0.1.
- Google Drive sheet shows the exact redirect URI to add to your OAuth client.


UPDATE - not downloaded songs

- Playing a song that is only in Drive while offline (or when Drive cannot be reached) now opens a "Song not downloaded" popup that says so and points to Download all, instead of a raw network error. If the connection merely failed, the popup has Try again.
- Signing in to Google first checks that the connection works, so an expired sign-in no longer sends the page to the browser's error screen when offline.


UPDATE - fewer files (22 -> 11)

- Each interface is now one script and one stylesheet: modern.js + modern.css (computers), classic.js + classic.css (phones, tablets, narrow windows). Only the one that is needed is downloaded, as before.
- The former files are kept inside the bundles in the same order, each under a ">>>>>>>>>> js/0X-name.js" banner, so the code organization is unchanged.
- splash.js moved into ui.js (new data-part="splash"). The loader now adds one script instead of six or seven.
- Updated to the new file names: service worker precache list (sw.js) and the update-check hash list (swuHash, in the foundation section of both bundles).
- Not changed: Content-Security-Policy (no inline scripts, so the loader stays a separate file), storage keys, behavior.

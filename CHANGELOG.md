# Changelog

NEW - More audio formats

- Added: OGA, WEBA, MKA, M4B, M4R, MP2, WAV(E), AIF, AIFC, CAF, AMR, AC3 and EC3, next to MP3, M4A, AAC, FLAC, OGG, Opus, WAV, AIFF and WMA. Whether a file plays still depends on the browser.
- A file the browser cannot play is now skipped and counted in the message, instead of being added as a silent 0:00 song.
- Fixed: Opus and other files that a phone hands over without a type are no longer exported or shared as `.mp3`; exports keep the original extension.
- ZIP import now accepts the same list as the other import paths.
- Code: `AUD_RE`, `AUD_MIME`, `isAudio`, `audFix`, `audExt` in both src files (just above `getDur`).


FIX - Joined and looped songs are saved as MP3

- Join parts and Loop saved an uncompressed WAV (about 10 MB per minute), which could make playback lag on phones. They now save a 192 kbps MP3. Songs built earlier stay WAV until you save them again in Trim & loop.
- New file to deploy: `lame.min.js` (lamejs 1.2.1, LGPL).

NEW - Export selected songs

- When you select songs (Select in the Songs list, an album or a playlist) there is a new **Export** button in the selection bar, next to the tag button.
- One selected song is downloaded as a file; several are saved together as one ZIP ("traXz songs"). Tags and covers are written in the same way as for album exports (see below), and songs that are in Drive only are downloaded first when you are synced.
- Code: `selexp` in the click handler; `exportColl` takes an optional list of songs.

NEW - Tags are written into exported songs (MP3, M4A, FLAC)

- **Export song** and **Export album / playlist** now bake the info you see in traXz into the audio files: name, artist (with featuring), album artist, album (or record) and the cover picture. Album exports also number the tracks. Other apps and players now show the same title, artist and cover.
- Only what traXz has is written; genre, year, lyrics and anything else already in the file is kept, and the audio itself is never touched. If a file looks unusual, or is not MP3, M4A or FLAC, it is exported exactly as it was.
- **Settings > Library > Song files > Tags in exports** switches this on or off (on by default).
- The artist tag holds only the main artist. Featuring artists are written into the title as `Song (feat. Guest, Guest 2)`, the usual convention; traXz moves them back into Featuring when you import the file again.
- Code: `tagBake`, `twMp3`, `twM4a`, `twFlac` in both src files (just above `exportSong`); used by `exportSong` and `xzRun`. Not covered: songs exported from someone else's share link.

NEW - Paste a copied picture as the cover, and right-click in the player bar and Now playing panel

- **Paste image** (both interfaces): in Song details > Find cover there is a **Paste image** button. On Genius (or any site) right-click the picture, choose **Copy image**, then press Paste image, or just press **Ctrl+V** anywhere in Song details. The picture becomes the cover; tap Save to keep it. Text still pastes normally. The browser may ask once for permission to read the clipboard when you use the button; Ctrl+V never asks.
- **Right-click the song popup** (computer interface) now also works on the cover and the song name in the player bar at the bottom and in the Now playing side panel, not only in the big player.
- Code: `pasteImg`, `pasteBtn`, `onPaste` in editSong (both src files); the right-click handler above `HDAC` in `src/modern.js` has the new targets.

FIX / NEW - Grey frame in the big player, image address in Find cover, right-click on the big player (computer interface; the first two also in the phone interface)

- **Grey frame removed**: the big player showed a thin rounded border around the whole cover area. The Find cover panel (added in the last update) used the class `.fcv`, which the big player already uses for its cover holder, so the panel's border and padding leaked onto it. The panel is now `.fcf` (CSS in both stylesheets, `#dfp` in both src files).
- **Image address bar in Find cover**: under **Search covers in Genius** there is now a field to paste an image address (right-click the picture on Genius, Copy image address) and a **Use** button (Enter works too). The picture is downloaded and used as the cover; tap Save to keep it. If the site does not allow the download, or the address is a web page and not a picture, a short message says so (use Import cover with the saved picture instead). What you typed stays while the suggestions load.
- **Right-click in the big player**: right-click the cover or the song name (and artist) to open the same song popup as the 3 dots (Add to Liked Songs, playlist, album, Play next, Share, Export, Edit, Delete...). It follows Settings > the right-click item switch. Right-click anywhere else behaves as before.
- Also fixed: the controls column of the big player (`.ppn`) reached over the cover and swallowed clicks meant for it; it is now click-through and only its own buttons react.
- Code: `useUrl` inside the `#dfc` click handler (both src files); right-click handler just above `HDAC` in `src/modern.js`; CSS at the end of both stylesheets.

NEW - Keyboard shortcuts switch, Search in Genius, Find cover (both interfaces)

- **Keyboard shortcuts on / off**: Settings > Keybinds (computer interface) starts with a switch for all shortcuts at once: playback keys, Browse keys and the Trim & loop editor keys. When it is off the key list is dimmed and nothing reacts to the keyboard. Your key choices are kept. Esc still closes dialogs and panels. The classic interface has the same switch in Settings > Playback > Keyboard (it controls its Space, arrows, M, Q, L and / keys). Saved as `tracks-kbon` ('0' = off).
- **Search in Genius**: when a song has no lyrics, the "No lyrics for this song" area (full player and the Now playing side panel) has a new **Search in Genius** button. It opens genius.com's search in a new tab with "Artist Song" (featuring tags and track numbers removed). Nothing is sent from the app itself.
- **Find cover**: Song details shows **Find cover** next to Import cover / Make cover while the song has no cover. It looks up covers from the artist and song name typed in the form (iTunes Search: matching songs first, then albums by the same artist) and shows them as pictures; tap one to use it, then Save. There is also **Search covers in Genius**, which opens genius.com's search for that artist and song. The button disappears once a cover is set and comes back after Remove cover.
- Code: `geniusUrl`, `geniusOpen`, `fcSearch` before "big player" in both src files; `KB.on` (modern, in the Keybinds block) and `KB` (classic, above the shortcuts handler). Song details: ids `dfc` (button) and `dfp` (panel). New CSS at the end of both stylesheets (`.fcv`, `.kboff`).

NEW - Mix for albums and playlists (both interfaces)

- The 3 dots menu of an album or playlist has **Mix**. It lists the songs with the transition between each two; tap one to open the mix editor. **Play** plays the collection from the top.
- A preset can be applied to all transitions at once. New presets: DJ swap, Long mix, Slow burn, Slam, Drop, Breather, Radio.
- Customize: more volume and bass shapes, custom fade points, custom bass swap point and smoothness, match tempo on / off, and your own named presets (tracks-mxp).
- A mix belongs to its album / playlist. It plays only while the queue comes from it and the two songs follow each other, and it wins over the transition style and "Keep albums gapless".
- The "Edit mix" button is gone from Settings > Sound > Transitions; the basic settings stay. Mixes saved with the old editor are no longer used.

NEW - Mix editor and Spotify-style Automix (both interfaces)

- Settings > Sound > Transitions > Automix has a new button, **Edit mix**. It opens a full-screen editor for the mix from the song that plays to the next one in the queue: both waveforms, the volume curves (blue) and the bass curves (yellow), the tempo, the key (Camelot, like 11A) and the length of each song. An orange "!" marks tempos that cannot be beat-matched; an amber key means the keys clash.
- Drag the top waveform to move where the mix starts, drag the lower one to move where the next song comes in (both snap to bar lines when the songs are analysed). The Length slider sets the overlap (2-24 s). The play button previews the mix with the real songs. **Save** keeps the mix for that pair of songs (tracks-mx) and Automix uses it from then on. The menu (three dots) resets to Auto or removes the saved mix.
- Presets: Auto (what Automix would do), Fade, Rise, Blend, Cut. Volume: Smooth crossfade, Linear, Fade out then in, Rise, Cut at center. EQ: None, Center / Early / Late bass swap, Gradual bass blend.
- **Bass swap** (new switch in the Automix card, on by default): during a beat-matched mix the old song loses its bass and the new song gets it in the middle, like a DJ. It is a low-shelf filter on the audio graph, which is built on the first tap or key press when Automix is on (browsers only allow that inside a tap). Without the graph the mix is a plain crossfade.
- Analysis now also finds the musical key (chroma from the middle of the song, major/minor profiles). Because of that the saved analysis was renewed (AM_V 2): songs are analysed again in the background the first time they are needed.
- Code: block "Mix editor" before "Music folder" in both src files (MXV, MXE, MXP, mxSaved, mxAuto, mxEdit). Hooks: fxGraph adds fxBass, xfPlan checks mxSaved, xfLaunch uses MXV / MXE when the plan has `mx`, amCore returns `ky`. Styles: "Mix editor" at the end of both stylesheets.

NEW - Trim & loop editor redesigned, and a Keybinds tab in Settings (computer interface only)

- The Trim & loop sheet is now one wide editor instead of a phone-sized column. Tool tabs (Trim, Join parts, Loop) sit on top, then a pinned stage with the transport (play, time, beat steps, snap) and one large waveform, then the controls of the open tool on the left, and Tempo & beat grid and Preview result on the right. Only the open tool is shown; the Show / Off buttons of Join parts and Loop are gone because the tabs do that job. Trim and Join parts share the same zoom and scroll. The tool colours follow the handles: Trim = accent, Join parts = amber, Loop = blue.
- The waveform has a ruler (bar numbers when the tempo is known, times otherwise), grips on the handles, time flags on each handle, the length of the selection in the middle, a cursor with the time under the pointer (it shows the snapped time when Snap is on), and the mouse cursor changes over a handle. The scroll wheel moves along the song while zoomed in, Ctrl + wheel zooms.
- Start / End boxes are compact (typed time next to \"At playhead\", the four nudges in one row). Snap (Off, half beat, Beat, Bar) moved into the transport. Smooth the cuts / loop seam is a collapsible block. Below about 1000 px the editor falls back to one scrolling column, on short windows the waveform gets lower so the controls keep room.
- Settings > Keybinds: every shortcut in one list (Playback, Browse, Trim & loop editor). Click a key, press the new one; Esc cancels, Backspace clears, the arrow button puts one back, Reset all returns everything. A key already used in the same group is taken over (the old action is left without a key). Ctrl or Alt with a letter is refused because the browser keeps those. New actions: volume up / down (Shift + up / down), Like (K).
- Editor keys (Space play, I / O set start / end at the playhead, left / right one beat, + / - zoom, T / J / L tools, A add part, S snap, H hear, P preview, Ctrl + Enter save) work while the editor is open and are skipped while typing in a box. After a mouse click on a button the button lets go of focus, so Space plays instead of pressing it again.
- Code: `KBD` (the table of actions and defaults), `KB`, `kbCombo` (letters upper case, symbols as typed so layouts like Slovak work, AltGr is not Ctrl+Alt), `kbPage` / `kbRecStart` for the tab, one global handler and `edKey` inside `trimSheet`. Stored in `tracks-kb` (only changes). The editor DOM ids are unchanged; removed ids: `tm-jt`, `tm-lpt`, `tm-lh`, `tm-sn`. The new CSS is at the end of `src/modern.css`. Classic is untouched.

FIX - computer player: the cover could end up over the title and buttons

- The cover and the column no longer slide when lyrics open or close, or when the window changes; they jump straight to their place (the lyrics still fade).
- The cover size is measured again whenever the title, seek bar or buttons change height, so it can no longer be sized from a half-built column.

TWEAK - computer player made simple (one column, lyrics on the right)

- The expanded player on the computer is one column: cover, title with the queue button, seek bar, then the round controls and the tools row, all as wide as the cover. The close-up (click or 6 s idle) is gone, along with its extra blur layer; the cover is no longer a button, except that clicking it while lyrics are open closes them.
- With lyrics the column glides to the left and the lyrics fill the right side (up to 560 px, smaller text). Without lyrics the column is centred. Cover, column and lyrics all move with one 0.75 s transition, and the first placement does not animate.
- Windows narrower than 900 px keep the phone-style single column.
- Code: ppPlace sets --cs/--cx/--cy, --pw/--px/--py and --lx2/--lw2; styles in the @media (min-width:900px) block at the end of src/modern.css. ppSet/ppArm remain as empty stubs for their callers.

TWEAK - computer player: smaller cover, gentler close-up, smaller lyrics, smooth lyrics switch; stats page hides the navigation-bar button

- The cover at rest is smaller (about 70 % of the stage, at most 500 px). Clicking it (or waiting 6 s) now only makes it a little bigger (about 28 %), while the whole background gets an extra blur and a soft dark gradient. The full-screen close-up is gone, and the top buttons and "Now Playing" stay as they are.
- Lyrics: synced lines are about 35 % smaller (19-28 px) and plain lines 15-18 px; the lyrics column is at most 600 px wide.
- Lyrics on/off is smooth: the cover glides with its own CSS transition (the old slide on top of it, which made it jump, is skipped in this player), the controls column glides down and back (padding-top instead of a hard switch), and the lyrics box keeps the same place so it only fades.
- Stats page: the Hide / Show navigation bar button is hidden while the page is open (html.sxon).
- Code: ppPlace sets --bs/--bx/--by (close-up) and --pt (controls); lyToggle skips its cover slide when #full has .pp.

TWEAK - Stats page is compact and works on phone and computer (both interfaces)

- Settings > Manage > Stats: one small header row (close, title, 7 d / 30 d / 12 mo / All), a small top artist row, six facts in one block, one card for the calendar with hour and weekday bars, then Top artists, Top songs and Top albums. All explanatory text and the footer are gone.
- Top 20: artists and songs show 10, "Show top 20" opens 20.
- Narrow screens (phones) show Artists / Songs / Albums as tabs; wide windows show artists and songs side by side with the albums below. The layout follows the width of the page itself.
- The phone (Classic) interface now has the same page and keeps the daily log (tracks-stx), so 7 days, 30 days and 12 months fill up there too. Backups from either interface merge. Artist pictures still need the computer interface; the phone shows the cover of the artist's top song.
- Code: block "Stats v3" (SX*, sx*) in both src files; the old Stats v2 styles were replaced at the end of src/modern.css and added to the end of src/classic.css.

NEW - Listening stats page with artist pictures, and a new expanded player (computer interface)

- Settings > Manage > Stats is now a full page. Ranges: 7 days, 30 days, 12 months, All time. It shows the most played artist with a large Spotify picture, time listened, plays, different songs and artists, the current streak and the longest day, a 6-month calendar, listening by hour and by weekday, top artists (pictures, time, plays), top songs (select one to play the list from there) and top albums.
- Pictures: the ones saved for the artist pages are used at once. When Spotify is connected, missing ones for the visible artists are looked up and filled in while the page is open. Without a picture the cover of the artist's most played song is shown. If Spotify is not connected the page offers to connect it.
- New daily log (tracks-stx, 400 days, included in backups and merged by day). It only starts recording with this version, so 7 days, 30 days and 12 months fill up over time; All time keeps using the old totals (tracks-stats).
- The expanded player on the computer now follows the phone player: round buttons, Now Playing, like / one / album / playlist at the top, a cover card that grows into a close-up that fades into the background (after 6 s without moving the mouse, or click the cover), title row with the queue button, shuffle and repeat at the ends, tools in a bottom row with the volume. With lyrics the lyrics fill the left side and the cover moves above the controls. Windows narrower than 900px use one column like the phone.
- Code: block "Stats v2" (SX, sx*) before ST in 14-transitions, statsSheet replaced; block "PC player v2" (pp*) before openFull; ppDecorate() runs from renderFull. Styles at the end of src/modern.css. The phone interface is unchanged.

NEW - Automix and smarter transitions (both interfaces)

- Settings > Sound > Transitions has a new style, **Automix**. traXz listens to each song once, on your device and in the background (Web Worker, nothing is uploaded), and learns where the sound really starts and ends, where the outro begins, the tempo and the beat grid of the start and the end. The result is kept in `tracks-am`.
- When a song is about to end, Automix starts the mix on a bar line of the old song (at the outro when there is one) and starts the next song on one of its own bar lines. The next song is sped up or slowed down a little so both beat together (never more than 10 %, the pitch stays), the beats are kept locked while both play, and the speed eases back to normal afterwards.
- Mix length: Short, Medium or Long. A quiet outro or intro lets the mix run longer. "Match the tempo" can be switched off.
- Songs with no clear beat, tempos too far apart (more than about 8 %), songs you trimmed or gave their own fades, and songs that are not analysed yet get a plain fade instead, at the real end of the old song and from the real start of the new one. Songs of one album stay gapless when "Keep albums gapless" is on.
- The current song and the next three are analysed ahead of time. "Analyse all songs" in the sheet does the whole library (stop any time). Test jumps to just before the mix.
- **Skip silence** (new switch, on by default, for Crossfade and Automix): the fade runs against the last sound of the old song and the new song starts at its first sound. Gapless is left untouched.
- Code: block "Automix" before the Transitions sheet in both src files. Pure parts: `amCore` (analysis, also sent to the worker as text, so it must stay self-contained), `amMixPlan`, `amSyncPos`, `amLock`. Hooks: `xfPlan` now wraps the old planner (`xfPlan0`), `xfLead` honours `lead`, `xfLaunch` calls `amBegin` / `amTick` / `amEase`, `xfWatch` looks ahead up to 80 s in Automix.

FIX - review pass (both interfaces)

- Share links: `shBase()` referred to `SP_REDIRECTS`, which does not exist, so building a share link threw an error on localhost / 192.168.x / 10.x addresses. It now always uses the page's own address (`redir()`).
- Browser storage full: settings, play stats and the last position used to fail to save without any sign. traXz now shows one message when the browser reports that storage is full (`lsFull`, used by `LS`).
- Performance: the loop watcher (`lpTick`, every 25 ms) now runs only while a song is playing. The PC scrollbar's 900 ms check only does layout work when the page height really changed.
- Cleanup: removed the unused `FSZ_IC` table (PC) and the unreachable code in the PC `fszBtns`. Documentation: the changelog moved to CHANGELOG.md, and `package.json` adds `npm run build` (same terser / csso commands as before, same output).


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
- New setup guide (it was a separate SETUP.md; it now lives at the top of README.md): step-by-step for the Google OAuth client, the API key and the Spotify app.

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

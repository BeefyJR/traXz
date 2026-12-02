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

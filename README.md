# directtobase64

Paste a direct download link to any audio file (mp3, ogg, wav, flac, m4a, ...), press **Convert**, and copy the base64 (raw or as a `data:` URI).

- `index.html`: the whole UI. Conversion happens in the browser.
- `api/proxy.js`: a Vercel Edge Function that fetches the file when the host blocks direct browser requests (CORS).

## Deploy

Import the repo on Vercel. No build step or settings needed.

## Run locally

```bash
npx vercel dev
```

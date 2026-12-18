# Direct RECAP video downloads from Cloudflare R2

The homepage now downloads clips in the **visitor's browser** from `clip.video_url`.
This keeps the video bytes off Vercel Compute and preserves the existing Play and
Download controls and the `Recap_YYYY-MM-DD_HH-MM-SS.mp4` filename.

## Required R2 CORS setting

For each R2 bucket hosting RECAP clips, go to **Cloudflare Dashboard → R2 →
bucket → Settings → CORS policy** and allow GET from the website origins.
For example:

```json
[
  {
    "AllowedOrigins": ["https://dalerecap.com", "https://www.dalerecap.com"],
    "AllowedMethods": ["GET", "HEAD"],
    "AllowedHeaders": ["*"],
    "MaxAgeSeconds": 3600
  }
]
```

Adjust for any other actual production origins. Playback does not require this
setting, but downloading via JavaScript `fetch()` does. Once CORS is active,
the browser fetches the video directly from R2, converts it to a Blob URL and
triggers a local filename-preserving download. No R2 secret is needed in the
web app because the clips are public.

Until CORS is enabled, the download button **falls back to the existing
Vercel `/api/download` endpoint**, so the user-facing Download button should
continue to work, but those fallback downloads still consume Vercel transfer.
The fallback route now rejects non-HTTPS and non-R2 URLs to mitigate SSRF.
If clips use a custom R2 domain instead of `*.r2.dev`, also set Vercel's
`RECAP_DOWNLOAD_ALLOWED_HOSTS` environment variable to the exact hostname(s),
comma-separated, to support fallback downloads.

## Verify before merging into production

1. In a preview deployment, open Chrome DevTools → Network.
2. Download a video from the RECAP results section.
3. Confirm a successful video request to the R2 public domain, with **no
   `/api/download` request**, and confirm the saved filename and playable file.
4. Repeat on a phone (Safari or Chrome) to check the download prompt/location.
5. If the browser falls back to `/api/download`, inspect the browser console
   for a CORS error and update the R2 bucket policy.
6. After deploying, check Vercel **Fast Origin Transfer** over a comparable
   usage window. The homepage's `/video3.mp4` still contributes separate
   CDN transfer and is not changed by this PR.

Cloudflare reference: https://developers.cloudflare.com/r2/buckets/cors/

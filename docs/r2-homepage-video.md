# Serving the RECAP homepage video from Cloudflare R2

## Status

This change **prepares** the homepage to use R2 for both appearances of the
same video without changing the homepage's appearance, controls, autoplay,
muted state, or looping behavior.

It does **not** move the binary media file into R2. Do not set the environment
variable or delete the local asset until the uploaded R2 video has been tested.

## One-time upload

1. Download the original `public/video3.mp4` from the repository:
   https://github.com/smartinezdf/recap/blob/main/public/video3.mp4
   (use GitHub's Download raw file button).
2. In Cloudflare Dashboard → R2 → choose the bucket containing the public
   RECAP media → Objects → Upload, upload that MP4.
   A simple root key is `video3.mp4`, as long as it doesn't replace an
   existing object. Use a different name if it already exists.
3. Get the exact PUBLIC URL for the uploaded object. Open it in a private
   window and confirm it plays the **same** homepage video. Prefer an R2
   custom domain for production use, if configured; `r2.dev` is intended
   for development and may be rate-limited.
4. In Vercel → recap → Settings → Environment Variables add:
   `NEXT_PUBLIC_RECAP_HOMEPAGE_VIDEO_URL` = the full verified HTTPS R2 URL.
   Apply to Production, and Preview if testing in preview.
5. Redeploy AFTER setting the variable, as Next.js embeds
   `NEXT_PUBLIC_*` values at build time.
6. In Chrome DevTools → Network, reload https://dalerecap.com,
   then confirm both homepage video requests have the new R2 host, not
   `dalerecap.com/video3.mp4`. Verify both video placements loop and
   play silently. Also verify clip playback and downloads still work.
7. Only after this verification, optionally remove the now-unused
   `public/video3.mp4` from GitHub/Vercel in a separate change.

### Rollback

Delete `NEXT_PUBLIC_RECAP_HOMEPAGE_VIDEO_URL` (or set it to
`/video3.mp4`) and redeploy. The original homepage video continues
working from Vercel as a safe fallback.

### Notes

The R2 bucket is already public for user clip videos. This homepage video
does not need special CORS permission for an ordinary `<video src>` playback,
but its bucket must be publicly readable at the supplied URL.

Cloudflare's documentation: https://developers.cloudflare.com/r2/objects/upload-objects/

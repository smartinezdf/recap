This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Homepage video on Cloudflare R2

The homepage showcase video plays directly from the public Cloudflare R2 URL:

```text
https://pub-a24ccb8eb0ea4e87b2bc39e6e975dafc.r2.dev/video3.mp4
```

Both homepage video elements use this URL, instead of the local `/video3.mp4` asset.
The video remains muted, inline, looping, and autoplaying.

After merging the pull request, let Vercel deploy the new code. Open browser
Developer Tools > Network, filter by `video3.mp4`, and confirm the request
is made to `pub-a24ccb8eb0ea4e87b2bc39e6e975dafc.r2.dev`.
Verify the URL is publicly reachable and the homepage video plays correctly
before removing `public/video3.mp4` from the repository in a separate change.
No Vercel environment variable is required.

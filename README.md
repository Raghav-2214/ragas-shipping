# Ragas Shipping

The website is in `index.html`. Images and videos are in `public/`.

## GitHub Pages

Publish the repository from the `main` branch and `/(root)` under Settings → Pages. Keep the `public` folder beside `index.html`.

The enquiry form submits to `https://formspree.io/f/mljnajzg`. Manage its notification recipient in Formspree. The intended recipient is `director@ragasgroups.com`.

## Optional backend

`app/api/enquiry/route.ts` contains a separate Next.js enquiry endpoint using Resend. To run it on a server that supports Next.js, install dependencies with `pnpm install` and use `pnpm dev`. Set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` in the server environment. Use a sender address authorized by Resend. The static website currently uses Formspree and does not call this endpoint.

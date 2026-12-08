# The opp list. / frostflight.com

A responsive, single-page Next.js leaderboard for Penny Road Sigmas. The five names and reasons are intentionally blank. Movement arrows are fixed initial directions; they are not calculated automatically.

## Update the ranking
Open `app/rankings.ts`. Fill in each `name` and `reason`, and set `movement` to either `up` or `down`. The array order determines rank. No account, database or admin UI is included; updates appear online after redeployment.

## Run locally
Install Node.js 20+ and run:

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy on Vercel
Push this project to the repository connected to the Vercel project for frostflight.com, or import it as a new project. If using a new project, move the domain assignment in Vercel to the new deployment. Do not delete your existing domain or its DNS records. Preserve any existing mail-related DNS records. Back up the existing site before replacing it.

The site uses no external images, fonts or runtime APIs. The default metadata requests that search engines not index it; this is not access control.

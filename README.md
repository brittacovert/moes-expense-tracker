# BOW — Weekly Cash Planner

A responsive web app for planning upcoming expenses week by week.

## What it includes

- Editable cash at beginning of week and projected income
- Automatic weekly available-cash calculation
- Bills and non-bill purchases
- Monthly, quarterly, biannual, yearly, and weekly recurrence
- Advance allocations spread across multiple weekly budgets
- Debts and savings goals with last-updated dates
- Persistent database-backed records
- Desktop, tablet, and mobile layouts

## Put this project on GitHub

1. Create a new empty repository on GitHub.
2. Upload everything inside this folder, preserving the folder structure.
3. Commit the uploaded files.

GitHub stores and versions the source code. Because BOW includes a database and
server route, GitHub Pages alone cannot run the complete app.

## Run on Windows 10

Install:

- Node.js 22 or newer
- Git
- pnpm (`npm install -g pnpm`)

Then open PowerShell in this folder and run:

```powershell
pnpm install
pnpm dev
```

Open the local address printed in the terminal in current Chrome, Edge, or
Firefox.

The bundled local Cloudflare runtime currently requires Windows 11 or a
supported Linux environment. On Windows 10, use WSL2 with a current Ubuntu
distribution for local development, or deploy the GitHub repository and use
the hosted app directly in your Windows browser.

## Deploy

The project uses:

- Next.js-compatible vinext
- Cloudflare Workers
- Cloudflare D1 for saved records

The easiest full-featured deployment target is Cloudflare. Create a D1 binding
named `DB`, apply `drizzle/0000_normal_darkhawk.sql`, build the project, and
deploy the generated Worker output.

The current private hosted version is:

https://bow-weekly-cash-planner.brittacovert.chatgpt.site

## Data note

The app currently uses one shared planner record. Before making a deployment
public or supporting multiple people, add authentication and per-user database
ownership so each person sees only their own financial information.

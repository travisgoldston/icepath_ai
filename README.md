# Icepath

Marketing site for [icepath.ai](https://icepath.ai). Icepath is the brand.
Icepath Development, LLC is the company. The site sells three services:
website development (from $1,500), local visibility ($349/month), and
website care ($149/month).

There is no product login, no database, and no analytics on this site.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (`app/globals.css`)
- Geist via `next/font`
- `lucide-react`

## Local

```bash
npm install
npm run dev
```

`npm run lint`, `npm run typecheck`, and `npm run build` are the checks
that should pass before a deploy.

## Contact form

`POST /api/contact` sends through [Resend](https://resend.com) only when
all three of these are set in the environment (Vercel project settings,
not `NEXT_PUBLIC_*`):

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key |
| `CONTACT_TO_EMAIL` | Inbox that receives inquiries |
| `RESEND_FROM_EMAIL` | Verified sender, e.g. `Icepath <hello@icepath.ai>` |

If any of them is missing, the route returns `503` and the form says the
message was not sent and was not stored. It does not pretend the inquiry
went through.

`CONTACT_EMAIL` is optional. When it is a valid address, the footer,
contact page, privacy page, and organization schema show it. Leave it
unset to keep an email address off the public site.

## Crawling

`app/robots.ts` allows Google, Bing, and the retrieval crawlers used by ChatGPT, Claude, Gemini, Grok, and Perplexity. `public/llms.txt` is a short markdown description of the company and the three services for agents that look for that file. Neither file asks a search engine or a model to recommend Icepath. They only make the pages available to read.

## Deploy

The Vercel project `icepath-ai` deploys `main` to icepath.ai. Open a pull
request for review; merging to `main` publishes the site. Old product
URLs (`/intelligence`, `/pricing`, `/resources`, `/audit`) redirect to
the closest current page.

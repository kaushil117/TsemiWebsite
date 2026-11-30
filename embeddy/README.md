# TSEMI Chips and Technologies Private Limited

## Local setup

1. On Neon's Free plan, create a PostgreSQL database for TSEMI.
2. Copy `.env.example` to `.env` in this folder. Set `DATABASE_URL` to the pooled Neon connection and `DIRECT_URL` to the direct connection for the same database.
3. Set `RESEND_API_KEY`, `INQUIRY_FROM` to a sender on a domain verified in Resend, and `INQUIRY_TO` to the team's inquiry inbox.
4. Run these commands from this folder.

```sh
npm ci
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

Run `npm run db:seed` again after changing the site's pages or links in `src/content/navigation.ts`. The command synchronizes that content with the search index.

Search uses a PostgreSQL GIN index and weights titles above descriptions. The contact form saves inquiries before sending an email to the team's inbox. Replying to the email reaches the submitter. The form offers a retry when an inquiry is saved but delivery fails.

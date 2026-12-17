# Fieldnotes API

This API uses Express, MongoDB, Mongoose, Zod, and signed HTTP-only JWT cookies.

## Local setup

1. Copy the root `.env.example` to `.env` and set MongoDB, cookie/JWT secrets, Cloudinary credentials, and admin credentials.
2. From the repository root, run `npm install`, then `npm --prefix server install`.
3. Run `npm --prefix server run seed` once to insert the included 20 stories, 8 categories, 5 authors, and environment-configured administrator. The seed uses upserts and can be rerun.
4. Start the API with `npm --prefix server run dev` and the frontend with `npm run dev` in a second terminal.
5. The API is at `http://localhost:5000/api/v1`; health is `GET /api/v1/health` and Swagger UI is `/api-docs`.

Set `CLIENT_ORIGIN` to the exact frontend origin. Use HTTPS in production, strong independent random secrets, managed MongoDB backups, and deployment-provided environment variables. Never commit `.env`.

The API covers authentication, blogs, categories, authors, media, settings, dashboard summaries, contact, and newsletter. The frontend reads and mutates API data, uses cookie-based admin sign-in, and sends contact/newsletter submissions to the API. Demo fixtures in `src/data` are used by the idempotent server seed.

The included API tests are smoke tests for health, unauthenticated admin access, and request validation. Add database-backed integration coverage before production rollout. Review `npm audit` output for dependency advisories, and verify your own MongoDB and Cloudinary deployment settings.

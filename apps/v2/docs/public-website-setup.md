# Public website setup

The public website is a Next.js App Router project. From this directory:

```sh
npm install
npm run dev
```

Open `http://localhost:3000`.

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the canonical site origin. The local default is `http://localhost:3000`; set the production domain before deployment so canonical URLs, sitemap entries and social previews use it.

The contact page needs a monitored destination before visitors can submit an enquiry. Set either `NEXT_PUBLIC_CONTACT_EMAIL` to enable an email draft form, or `NEXT_PUBLIC_CONTACT_URL` to link to an existing contact form. The website does not claim that a message was sent or received by Raffora.

The site map is generated from the route data in `lib/site-content.ts`. Product status and security copy should be updated there when the application changes.

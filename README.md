# Encouraging Lives website

Website for **Encouraging Lives CIC** (Community Interest Company no. 13808050), supported housing in Birmingham. Office: 116 Yardley Road, Acocks Green, Birmingham B27 6LG. Built by SiteSake on Nobeen's [landing-page-starter](https://github.com/NobeenIslam/landing-page-starter) template.

- **Stack:** Next.js 16, React 19, Tailwind CSS 4, GSAP (scroll and intro animations), React Hook Form + Zod, Resend, Bun. Conventions are in **[AGENTS.md](./AGENTS.md)**.
- **Pages:** `/` only (hero, letter, values, services, how living with us works, referrals, partners, residents' rights, call-back form).
- **Preview (not final):** https://shamiaali28.github.io/encouraging-lives-website/ . Hosted free on GitHub Pages, so it doesn't use the SiteSake Netlify credits. Every push to `main` rebuilds it through `.github/workflows/pages.yml`. It's set to `noindex`, so Google keeps away while it's a preview.
- **Domain:** `encouraginglives.co.uk` is at **GoDaddy** and is **not pointed at this site yet**. Its email runs on **Microsoft 365**: never touch the MX, TXT (SPF and `NETORGFT10002137.onmicrosoft.com`) or autodiscover records. At launch only the `@` A records and the `www` CNAME change.

## Running it locally

```bash
bun install
cp .env.example .env.local   # optional for local work
bun dev
```

Open [http://localhost:3300](http://localhost:3300).

| Command                               | What it does                                   |
| ------------------------------------- | ---------------------------------------------- |
| `bun dev`                             | Development server on port 3300                |
| `bun run build`                       | Production build (normal Next.js, with server) |
| `GITHUB_PAGES=true bun run build`     | Static export into `out/`, as the preview uses |
| `bun run lint`                        | ESLint                                         |
| `bun run type-check`                  | TypeScript                                     |
| `bun run format:check` / `format:fix` | Prettier                                       |

## Where things are

- **All the words:** `src/features/landing/content.ts`. Change text there, not in the components.
- **Phone, email, address, company number:** `src/lib/constants/business.constants.ts`.
- **Page title, description, link previews, `noindex`:** `src/lib/constants/site.constants.ts` (`indexable: false` while it's a preview).
- **Sections:** `src/features/landing/sections/` (one file each), put together in `LandingPage.tsx`.
- **Design:** `src/app/globals.css`, ported 1:1 from the approved mockup. It sits in Tailwind's `components` layer, so Tailwind utilities can still override it.
- **Photos and logo:** `src/assets/`. The room photos are Sherbaz's own iPhone shots, except `kitchen.jpg`, which may be stock (check with him).

## How the home page moves

- **Hero:** the room switches between day and night on its own, first after about 2 seconds and then every 5 seconds, while it's on screen. The second headline line swaps between "Support by day." and "Help through the night.". The headline letters blur in on load.
- **Letter:** the words light up one by one as you scroll.
- **Services:** one service is highlighted at a time and the photo swaps to match. On desktop it steps every 3.2 seconds while in view and pauses when you hover. On phones it follows the scroll.
- **Living with us:** a sun travels along the arc as you scroll (desktop).
- **Referrals:** the line fills and the steps light up as you scroll.
- **Everything marked `.reveal`** fades and lifts a little once (`components/RevealOnScroll.tsx`). Visitors who prefer reduced motion get the finished page with no animation.

## The call-back form

The form (who it's for, name, phone, best time to call) is validated with Zod (`src/features/landing/schemas.ts`), and `src/actions/email.actions.ts` sends it with Resend.

**On the GitHub Pages preview it doesn't send.** A static export can't run server actions, so `next.config.ts` swaps in `src/actions/email.actions.preview.ts` when `GITHUB_PAGES=true`. A valid submit then shows: "This is a preview, so the form isn't connected yet. Please call 0121 514 2126."

To connect it at launch:

1. Host the normal build on a server host such as Netlify (`netlify.toml` is ready: `bun run build`, publish `.next`), not GitHub Pages.
2. In Resend, verify `encouraginglives.co.uk`. Resend's DNS records go on a subdomain, so the Microsoft 365 email is untouched.
3. Set `RESEND_API_KEY`, `CONTACT_EMAIL_TO` (defaults to info@encouraginglives.co.uk), `CONTACT_EMAIL_FROM` and `NEXT_PUBLIC_URL=https://encouraginglives.co.uk`.
4. Set `indexable: true` in `site.constants.ts` so Google can list it, and add a privacy page before collecting details.

## Still to confirm with Sherbaz

- The landlords line ("Own a property in Birmingham? Let's talk.").
- Whether `kitchen.jpg` is one of his houses.

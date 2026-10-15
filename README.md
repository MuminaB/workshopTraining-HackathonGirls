# HackathonGirls: AI for Web Development Workshop website

Next.js (App Router) + TypeScript + Tailwind CSS. No database, no backend. Registration happens in your Google Forms.
 
## 1. Run it on your computer (VS Code)
1. Install **Node.js LTS** from https://nodejs.org (accept the defaults). Restart VS Code afterwards.
2. Unzip this folder. In VS Code: **File > Open Folder** and choose it.
3. Open the terminal (**Terminal > New Terminal**) and run:
   - `npm install` (takes a few minutes, needs internet)
   - `npm run dev`
4. Open http://localhost:3000. Edits save and refresh automatically. Stop with `Ctrl + C`.

## 2. Where to edit things
| What | Where |
|---|---|
| Dates, venue, hero facts | `src/config/site.ts` > `event` |
| **Participant form link** | `src/config/site.ts` > `links.participantRegistrationUrl` |
| **Coach form link** | `src/config/site.ts` > `links.coachApplicationUrl` |
| Contact email, social links | `src/config/site.ts` > `contact`, `socials` |
| Partners | `src/config/site.ts` > `partners` |
| FAQ | `src/config/site.ts` > `faq` |
| About HackathonGirls text (provisional) | `src/config/site.ts` > `aboutOrg` |
| Brand colours | `src/app/globals.css` > `@theme` block |
| Logo | put file in `public/`, set `logoSrc: "/logo.png"` in `site.ts` |

### Add the Google Form links
Replace the text `PASTE_PARTICIPANT_FORM_URL_HERE` and `PASTE_COACH_FORM_URL_HERE` with the real links (in quotes, starting with `https://`). Until you do, the buttons do NOT open anything: the site says registration is not open yet. Get a link in Google Forms with **Send > link icon > Copy**. Make sure each form is set to accept responses and anyone with the link can open it.

### Add / remove partners
Put the logo in `public/partners/`, then add an entry to `partners`:
`{ name: "Org name", logo: "/partners/org.png", description: "Optional", url: "https://org.example" }`
Delete the entry to remove it. With no partners, the logo grid is hidden and a "partnership opportunities" message shows instead. The "Become a Partner" button emails the contact address unless you set `links.partnerEnquiryUrl`.

### Instagram
The Instagram link you supplied was the Facebook URL, so Instagram is left empty (and hidden). Paste the real Instagram URL into `socials` to show it.

## 3. Test before publishing
- Run `npm run build` (should finish without errors), then `npm start`.
- Click every nav link, both header/hero buttons, the form buttons (each must open the right form in a new tab), the email link and each social link.
- Resize the browser to phone width and check nothing scrolls sideways; try the Menu button.
- Tab through the page with the keyboard and check you can see where focus is.

## 4. Publish on Vercel (free)
1. Create a GitHub account (https://github.com) and a Vercel account (https://vercel.com, "Continue with GitHub").
2. Install Git (https://git-scm.com). In VS Code, open **Source Control**, click **Initialize Repository**, type a message, **Commit**, then **Publish to GitHub** (choose a repository name).
3. On Vercel: **Add New > Project**, pick your repository, leave defaults, click **Deploy**.
4. You get a free `*.vercel.app` address. Every time you edit, commit and **Sync/Push** in VS Code and Vercel republishes automatically.

## 5. Later: hosting it yourselves
The site is fully static-friendly, so you have options:
- **Own domain on Vercel (easiest):** buy a domain from a registrar, then Vercel > Project > Settings > Domains > Add, and copy the DNS records Vercel shows into the registrar.
- **Any ordinary web host (no Node needed):** in `next.config.mjs` use
  `const nextConfig = { output: "export", images: { unoptimized: true } };`
  then run `npm run build`. Upload the contents of the new `out/` folder to the host's `public_html` (or Netlify, Cloudflare Pages, GitHub Pages). Re-run and re-upload after each change.
- **Your own server (VPS):** install Node LTS, copy the project (e.g. `git clone`), run `npm install`, `npm run build`, `npm start` (keep it alive with PM2), put Nginx in front and add HTTPS with Certbot. Point the domain's DNS at the server.

# tictrack.org

Website for **TicTrack**, a research project building a platform for reliable tic tracking using AirPods head-motion data.

Built with [Astro](https://astro.build), built with [Deno](https://deno.com) in GitHub Actions, and hosted on GitHub Pages.

## Develop

With Deno (same as CI):

```sh
deno install
deno task dev       # http://localhost:4321
deno task build     # output in dist/
```

npm also works: `npm install && npm run dev`.

## Structure

```
src/
  pages/          index, design, tourettes, contribute, contact, 404
  layouts/        Base (header/footer), Page (title banner + prose)
  components/     Header (responsive / hamburger), Footer, Logo, NeuronField (hero background)
  lib.ts          nav items + url() helper that respects the base path
.github/workflows/deploy.yml   build with Deno + deploy to Pages
```

Always build internal links with `url('page')` from `src/lib.ts` so they work under a sub-path (`/tictrack.org/`) as well as on a custom domain.

## Deployment

Every push to `main` builds and deploys the site. One-time setup: in the GitHub repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

The site is served at `https://eligiltman.github.io/tictrack.org/`. To use the custom domain `tictrack.org`:

1. Settings → Pages → Custom domain → enter `tictrack.org` and save.
2. At your DNS provider, add `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, and a `CNAME` record for `www` pointing to `eligiltman.github.io`.
3. Once the DNS check passes, tick **Enforce HTTPS**, then re-run the deploy workflow so the base path changes to `/`.

## Contact form (Google Form → Sheet → email)

1. Go to <https://forms.google.com> and create a blank form, e.g. "TicTrack contact". Add fields: Name (short answer), Email (short answer, with response validation set to "email"), Topic (dropdown: General / Participate / Collaborate / Press), Message (paragraph).
2. **Send responses to a spreadsheet:** open the **Responses** tab, click **Link to Sheets**, then choose **Create a new spreadsheet**. Every submission now appears as a new row.
3. **Email notifications:** on the **Responses** tab, open the ⋮ menu and choose **Get email notifications for new responses**. Google emails the form owner on each submission. The notification has a link to the response, not the full text.
   - *Optional, to receive the full message by email:* in the linked Sheet choose **Extensions → Apps Script** and paste:
     ```js
     function onFormSubmit(e) {
       const body = Object.entries(e.namedValues)
         .map(([k, v]) => `${k}: ${v.join(', ')}`).join('\n');
       MailApp.sendEmail(Session.getActiveUser().getEmail(), 'New TicTrack contact form message', body);
     }
     ```
     Then go to **Triggers (clock icon) → Add Trigger**, choose `onFormSubmit`, event source *From spreadsheet*, event type *On form submit*, save, and approve the permissions.
4. **Embed:** in the form click **Send**, choose the `<>` tab, and copy the URL inside `src="..."`. It looks like `https://docs.google.com/forms/d/e/XXXX/viewform?embedded=true`.
5. Paste it into `GOOGLE_FORM_EMBED_URL` at the top of `src/pages/contact.astro`, then commit and push. Change `FORM_HEIGHT` if the form is cut off.
6. In the form's **Settings → Responses**, make sure **Restrict to users in your organization** is off, or visitors without your org account won't be able to submit.

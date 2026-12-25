# HybeelDynamicTech

Next.js App Router + TypeScript, React, Tailwind, Framer Motion and Lucide. Fonts are bundled locally. Use Node.js 24 and npm.

## Run

Run `npm ci`, then `npm run dev`. Visit http://localhost:3000. For a production check, run `npm run build`, then `node tests/inquiry.mjs`, then `npm start`. The tests mock both providers and expect the original sample configuration. They do not send real email. Update fixtures when renaming services or changing recipients.

## Edit in three steps

1. Open **src/data/siteConfig.ts** in GitHub and click the pencil.
2. Edit the quoted values. Change the public site copy in **site**, copy an object in **services** to add a service with a unique id, or copy an object in **projects** to add a project. Set its service to an existing id. Upload screenshots to **public/images** first, then set image to a path such as `/images/store.jpg` and url to a full HTTPS address. When image is empty, diagram controls the sample illustration. Empty values produce a category illustration and hide the external link. Categories and intake choices update automatically. The service order also controls the finder choices. The last hero word receives the accent color.
3. Commit changes. Check the Vercel preview before publishing changes on the production branch. For a local check, run `npm run check` and `npm run build`.

## GitHub and Vercel

For a fresh repo, extract the archive and open a terminal in the directory containing package.json. With the GitHub CLI already authenticated to the desired account, run these commands only if the remote repository does not already exist.

    git init -b main
    git add .
    git commit -m "Build HybeelDynamicTech website"
    gh repo create HybeelDynamicTech/hybeeldynamictech-agency --private --source=. --remote=origin --push

For an existing repository, clone it first, copy the extracted source into the clone, review the changes and commit normally. Preserve existing work. Never commit credentials.

In Vercel, import the GitHub repository as a Next.js project using its root folder, select Node 24 and the default build settings. Add environment variables before deploying. Use SITE_URL for the public HTTPS origin if you use a custom domain. The sharing image otherwise uses the Vercel production hostname.

## Inquiry delivery

Choose one route. Save credentials as server-only environment variables in Vercel or .env.local. Redeploy after any change.

- Resend uses RESEND_API_KEY and INQUIRY_FROM. Supply a verified sender such as Agency <hello@your-domain.example>. Both configured addresses receive the inquiry. The visitor's address is the reply-to.
- Alternatively, set INQUIRY_WEBHOOK_URL to an HTTPS Make or Zapier endpoint. Configure your scenario to send an email to **both** entries of the to array, mapping subject, text and reply_to. The structured brief is also included. Respond with 2xx on acceptance. Resend takes priority if both integrations are configured.

The API validates fields, checks origins, includes a spam trap and limits requests per warm server instance. Add shared rate limiting at the host for higher traffic. There is no local database. A successful submission means provider acceptance. Verify receipt in both inboxes with a live test before promoting the site. If the provider is unavailable, the visitor can retry, start a chat or open Jotform. The chat summary contains the visitor's name, brand, selected services, a short goal excerpt, budget and timeline.

## Before launch

- Replace platform homepage links with direct profile URLs. Direct Telegram chat uses the configured handle. Whop uses the Frosted UI WhopLogo20 icon.
- The banner is the saved teal brand image. The logo is an SVG recreation. Replace those files or edit their paths in the configuration.
- Review availability claims and publish only work you can share. Portfolio illustrations, workflow activity, projected metrics and ROI assumptions are examples. The finder assumes a configurable 30% time recovery. It estimates capacity before costs, not profit.
- Check the supplied Jotform link and both WhatsApp numbers. Review data handling and privacy disclosures for your audience.

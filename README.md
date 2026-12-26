# Tan Media website

Next.js site with a guided enquiry, a Sanity content editor at /studio, and Netlify hosting.
It works without Sanity: until you connect it, content comes from `src/content/defaults.json`.

## 1. Put it online (about the current site: nothing here touches it)
1. Unzip. Create an empty repository on GitHub and upload the contents of the `tanmedia` folder
   (GitHub Desktop is the easiest way).
2. In Netlify: Add new project > Import an existing project > GitHub > pick the repository.
   The settings are read from `netlify.toml`. Deploy.
3. In Netlify, open Forms and enable form detection, then trigger a new deploy.
4. Set up an email notification for the `enquiry` form to ntoheeb12@gmail.com.
5. Send yourself a test enquiry. Check it appears under Forms and the email arrives.

## 2. Turn on the content editor (needs Node 22+ on your computer)
1. Create a free project at sanity.io/manage with a dataset called `production`. Copy the project ID.
2. In the project's API settings add your netlify.app address (and http://localhost:3000) as
   CORS origins with credentials allowed.
3. In the project folder, create `.env.local`:
       NEXT_PUBLIC_SANITY_PROJECT_ID=yourid
       NEXT_PUBLIC_SANITY_DATASET=production
4. Load the current content (run once; running it again with --replace overwrites your edits):
       npm install
       npm run seed
       npx sanity login
       npx sanity datasets import sanity-seed.ndjson --dataset production --project-id yourid
5. In Netlify environment variables add the two values above plus SANITY_REVALIDATE_SECRET
   (any long random text). Redeploy.
6. In Sanity > API > Webhooks, add a webhook: URL `https://YOUR-SITE.netlify.app/api/revalidate`,
   dataset production, trigger on create, update and delete, and the same secret.
7. Edit at https://YOUR-SITE.netlify.app/studio and press Publish.

Replace a service illustration: open the service, upload "Picture". It appears on the Services page, the service page and the home chooser.

Connect a specialised page: open the service, paste its address in "Specialised page link". The menu and service links then open that page.

Add a portfolio screenshot: create a "Portfolio image", upload it (watermark it first) and list the service slugs it belongs to.

Add a video: create a "Video" and upload a file, or paste a YouTube or Vimeo link. Tag it "ai-video" to show it on the video page.

Live website links: create a "Live website link" with a name and address.

New case study: create a "Case study", click Generate next to the slug, add image and text, publish.
Empty fields (challenge, solution, results) are simply hidden.
To hide the two portfolio placeholders: Site settings > Show portfolio placeholders.

## 3. GoHighLevel webhook (later)
1. In GoHighLevel create a workflow with the Inbound Webhook trigger and copy its URL.
2. In Netlify add GHL_WEBHOOK_URL with that URL, then redeploy.
3. Send a test enquiry, then map the fields in the workflow:
   service, business, goal, status, timeline, budget, name, company, email, phone, website, details, source.
Inbound webhooks are a premium trigger, so check your GoHighLevel usage.

## 4. Custom domain later
Add it in Netlify, set NEXT_PUBLIC_SITE_URL to it, redeploy, and add it to Sanity's CORS origins.

## Check before launch
- Booking calendar and contact form on /contact load and submit (not testable where this was built).
- Read /privacy and /terms; they are drafts, not legal advice.
- Keep records behind the figures shown in testimonials.
- Replace the small project images with larger originals.

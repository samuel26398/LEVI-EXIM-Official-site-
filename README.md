# LEVI EXIM Website

A responsive static website for LEVI EXIM, focused exclusively on agricultural commodity exports from India to international buyers.

## Included
- Home, About, Products, Export Services, Process and Contact sections
- Rice (Basmati and Non-Basmati), Sugar and Maize catalogue
- Bagged and bulk packaging enquiry options
- Buyer enquiry form that prepares an email to Queries@leviexim.com
- Phone and WhatsApp contact links for +91 79771 07164
- Responsive mobile navigation
- Uploaded LEVI EXIM logo assets

## Run locally
Open `index.html` in a browser, or run a local static server from this folder:
`python -m http.server 8000`

Then visit `http://localhost:8000`.

## Deploy to Vercel
1. Create a GitHub repository and upload the contents of this folder.
2. In Vercel, import the repository.
3. Select the static site / Other framework preset.
4. Leave the build command and output directory blank (or use `.` as the output directory).
5. Deploy.
6. Add `leviexim.com` and `www.leviexim.com` in Vercel project settings.
7. Update the DNS records at GoDaddy exactly as Vercel instructs.

## Important notes
- The contact form uses a `mailto:` workflow. It opens the visitor's email application; it does not store or transmit enquiries by itself. For reliable web-based submissions, connect a form service or backend before launch.
- Product photos are illustrative remote images. Replace with supplier-approved product photography before publication.
- Product grades, specifications, certifications, stock, prices and shipment commitments are not asserted. Confirm them with suppliers and relevant service partners before quoting.
- The supplied logo files are included in `assets/`.

# homeoptometry.com

Static site. No build step: push to GitHub and deploy (Vercel / Cloudflare Pages / your current host).

## Upload to GitHub
Copy everything in this folder into the **root** of your repo:
- `index.html` replaces your current homepage.
- `images/logo.png` replaces the old logo; all other new images are `.webp` and don't overwrite anything.
- **Keep** your existing blog article pages (`onsiteoptometry.html`, `eyeexam.html`, `eyehealth.html`), `thank-you`, and the old `css/` and `js/` folders; those pages still use them.

## Files
| File | Purpose |
|---|---|
| index.html | Homepage |
| for-optometrists.html | For ODs page |
| essentials.html | Exam essentials (equipment + CE lecture) |
| case-reports.html | Case reports; PDFs live in doc/ |
| od.css | Styles for the OD pages |
| review.html | Patient review page (opened from a personal invite link) |
| review-admin.html | Staff-only: create invite links, approve reviews. Don't link to it publicly. |
| config.js | **Paste your Apps Script URL here** to turn the forms on |
| form.js | Appointment form (compiled) |
| form.jsx | Source for form.js; not loaded by the site |
| form.css, site.css | Styles |
| reviews.js | Review links + published reviews |

Forms stay inactive until `config.js` has your Apps Script URL (see backend-setup/SETUP.md).

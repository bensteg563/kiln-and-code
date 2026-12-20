# Kiln & Code

Official Kiln & Code website.

## Repository structure

- `index.html` — production homepage
- `web-design-for-fabricators.html` — interactive workshop example. The sample updates in the browser and never sends a quote request. The separate contact buttons are for web design enquiries.
- `assets/fabricators.css`, `assets/fabricators.js`, `assets/bracket.svg`, `assets/brackets-preview.jpg` — workshop page styles, controls, illustration and social preview
- `assets/styles.css` — production site styles
- `assets/*-concept.png` — previous concept images. The interactive examples use trades.js and SVG illustrations
- `favicon.svg` — browser icon
- `robots.txt` / `sitemap.xml` — search-engine discovery
- `thanks.html` — guidance for visitors returning from the previous form
- `client-template/` — reusable starter for client websites

## Editing rules

- Keep business contact details and pricing consistent with the sales system.
- Concept work must remain clearly labelled as demo/concept work until replaced by genuine client work.
- Do not expose private credentials or API keys in this repository.
- Test the production deployment after changing `main`.

## Enquiry route

Visitors can use the Facebook page or email hello@kilnandcode.co.uk. The website does not submit messages. A visitor can copy a draft or choose to open it in their email app, then review and send it there. Keep the plain email link and the Facebook route usable without JavaScript.

The examples and draft fields stay in the browser until a visitor chooses a handoff. Keep personal details out of page URLs, analytics, static links and the public repository. A click, copy or opened draft is not a confirmed enquiry.

The former FormSubmit integration remains paused. Check the current mailbox and reply path with an independent inbox, including spam placement. Verify an end-to-end form submission before bringing back a form or recording a successful submission. The old markup is in commit 50c813b.

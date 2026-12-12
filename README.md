# Cebu Caritas, Inc. — Website

Static, dependency-free site (HTML + CSS + vanilla JS). Deploy the folder as-is to Vercel, Netlify, GitHub Pages or any web host.

```
index.html          page structure, SEO metadata, icon sprite
css/styles.css      design system (colors, type, components, breakpoints)
js/content.js       ALL editable content: contact, programs, partners, news, events, stats
js/app.js           rendering, navigation, program dialogs, form validation and submission
assets/img/         optimized images (WebP)
```

## Updating content
Edit `js/content.js` only. Programs, partners, news, events, stats, contact details and social links all render from it.

## Forms (important)
No backend is configured. By default both forms validate the input, then open the visitor's email app with the message pre-filled to the office email. **Nothing is stored until the visitor presses Send.**
To store submissions, create a form at Formspree, Getform or Basin and paste its endpoint into `forms.formEndpoint` in `content.js`. The site then POSTs JSON and shows loading, success and error states.

## Before launch: confirm with the office
- [ ] Social media URLs (`@cebucaritascci` handles, from SunStar Cebu coverage in 2021)
- [ ] Official partner logos. Partners currently show as text tiles from the existing partners page.
- [ ] More real activity photos for the six programs that show illustrated panels (`image: null`)
- [ ] Official donation channels (the site intentionally lists none)
- [ ] Formal vision statement and history, if the office wants them shown
- [x] Canonical and social preview URLs set to https://cebu-caritas-inc.vercel.app

## Content sources
- Organization, programs, assistance, contact and partners: https://cebucaritasinc.vercel.app/ and its subpages
- "Our heart is service" and photos: official Cebu Caritas banner
- News items: linked published coverage (CBCP News / Interaksyon, EWTN News, SunStar Cebu)
- 113+ Parish Caritas Units: existing partners page

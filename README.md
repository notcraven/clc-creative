# CLC Creative website

Static rebuild of clc-creative.com for GitHub Pages. Plain HTML and CSS, no build step.

## 1. Images

The images came from Squarespace's servers. A one-time GitHub Action (`.github/workflows/fetch-images.yml`) downloads them all into `images/` and commits them, so they stay put after Squarespace is cancelled. If any are ever missing, run it again from the Actions tab, or run `bash fetch-images.sh` locally. Sources are listed in `images/manifest.json`.

## 2. Preview, then move the domain

The site is live for preview at https://notcraven.github.io/clc-creative/ . When you're happy with it:

1. Repo Settings > Pages > Custom domain: enter `clc-creative.com` and save. (This adds a `CNAME` file to the repo.)
2. At your domain registrar, replace the Squarespace DNS records:
   - Four `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - One `CNAME` record for `www`: `<your-github-username>.github.io`
3. Back in Settings > Pages, wait for the DNS check to pass, then tick "Enforce HTTPS" once it becomes available.

Email (cort@clc-creative.com) is set by MX records, which are separate. Leave those alone when you change DNS.

## Pages

| URL | File |
|---|---|
| / | index.html |
| /the-problem/ | the-problem/index.html |
| /packages/ | packages/index.html |
| /portfolio/ and six case studies | portfolio/ |
| /about/ | about/index.html |

The old Squarespace addresses (/portfolio-1-3, /about-5-1, /store/p/...) redirect to the new ones, so existing links keep working.

## Things to wire up

- **Booking buttons** ("Book a free 20 minute chat", "Book a call", "Get in touch") open an email. To use a scheduler instead, find-and-replace `mailto:cort@clc-creative.com?subject=Free%2020-minute%20chat` with your Calendly, TidyCal, or similar link.
- **Package buttons** replaced the Squarespace cart. Each "Ask about..." button emails you with the package name in the subject. If you want people to pay online, create a Stripe Payment Link per package and put it in that button's `href` in `packages/index.html`.
- **Styles** live in `assets/style.css`. Brand colors are the variables at the top.

# Stephanie.Codes - Personal Portfolio & Technical Showcase

[![Live Site](https://img.shields.io/badge/Live-stephanie.codes-blue)](https://www.stephanie.codes)
[![Built with VuePress](https://img.shields.io/badge/Built%20with-VuePress-green)](https://vuepress.vuejs.org/)

> My personal site as a Solutions Architect and Technical Lead: web platform architecture, development, and technical writing.

**Live Site:** [stephanie.codes](https://www.stephanie.codes)

## About This Project

This site serves multiple purposes:
- **Professional Portfolio** - Showcasing 25+ years of building web platforms for nonprofit, healthcare and commercial organizations
- **Technical SEO Laboratory** - Testing ground for structured data, performance, and technical SEO
- **Knowledge Sharing Platform** - Publishing insights on data, engineering, and discoverability

## What Makes This Site Special

### Architecture & Performance
- Built with VuePress for optimal static site generation
- Optimized for Core Web Vitals and page speed performance
- Implements progressive enhancement for accessibility
- Designed for both human users and machine understanding

### Technical SEO Implementation
This site demonstrates practical applications of:
- Structured data architecture for enhanced discoverability
- Content optimization for traditional search engines and AI platforms
- Semantic HTML and accessibility best practices
- Performance optimization techniques
- Analytics integration and measurement strategies

### Content Strategy
- **Portfolio showcase** highlighting open-source side projects
- **Insights blog** covering structured content, AI search, and automation platforms
- **Technical documentation** making complex concepts accessible

## Tech Stack

- **Framework:** VuePress 2 (Vite bundler, default theme)
- **Hosting:** GitHub Pages
- **Deployment:** Automated via GitHub Actions
- **Performance:** Optimized for Core Web Vitals
- **SEO:** Structured data, semantic markup, optimized metadata

## Features

✅ Responsive design optimized for all devices  
✅ Fast page loads and excellent performance metrics  
✅ SEO-optimized structure and content  
✅ Accessibility-first approach  
✅ Blog/insights platform with structured content  
✅ Project showcase with technical details  
✅ Contact page for roles, projects and agency partnerships  

## Local Development

**Prerequisites:** Node.js 22.22 or newer (required by VuePress 2) and npm.
GitHub Actions builds with Node 24.

```bash
# Install dependencies
npm install

# Run development server (http://localhost:8080 by default)
npm run dev

# Run development server with a cleared cache (use if the page loads blank)
npm run docs:clean-dev

# Build for production (output: docs/.vuepress/dist)
npm run build

# Update VuePress and its plugins to matching versions
npm run docs:update-package
```

VuePress writes generated files to `docs/.vuepress/.temp`, `.cache` and `dist`.
They are rebuilt on every run and are git-ignored, so don't commit them.

Deployment is automatic: pushing to `main` runs `.github/workflows/deploy-docs.yml`,
which builds the site and publishes it to the `gh-pages` branch.

Note: the built HTML uses root-relative paths (`/assets/...`), so opening
`docs/.vuepress/dist/index.html` directly from disk will not load correctly.
Use `npm run dev`, or serve the `dist` folder over HTTP.

## Project Structure
```
├── docs/                     # VuePress source files (one .md file per page)
│   ├── .vuepress/
│   │   ├── config.js         # Site config: head tags, navbar, theme, plugins
│   │   ├── client.js         # Registers Vue components for use in pages
│   │   ├── components/       # ContactForm.vue: the Contact page form, with Cloudflare Turnstile
│   │   ├── public/           # Static files copied as-is (logo, favicons, robots.txt, CNAME,
│   │   │                     #   consulting.html, which redirects the old page to services.html)
│   │   └── styles/           # Theme style overrides (index.scss) and settings (palette.scss)
│   ├── index.md              # Home page
│   ├── services.md           # Services page
│   ├── drupal-upgrades.md    # Drupal upgrade service page
│   ├── projects.md           # Work page: open-source side projects
│   ├── about.md              # About page
│   ├── contact.md            # Contact page
│   └── insights/             # Blog/insights posts (index.md lists them)
├── workers/
│   └── contact/              # Cloudflare Worker behind /api/contact: checks the Turnstile
│                             #   token, then saves the message to ClickUp (deployed with wrangler)
├── .github/
│   ├── workflows/            # GitHub Actions deploy workflow
│   └── dependabot.yml        # Dependency update config
├── package.json              # npm scripts and dependencies
└── README.md                 # This file
```

## Key Pages

- **[Home](https://www.stephanie.codes)** - Introduction to my expertise and services
- **[Services](https://www.stephanie.codes/services.html)** - Services and ways to work together
- **[Drupal Upgrades](https://www.stephanie.codes/drupal-upgrades.html)** - Upgrades from Drupal 7 and 10 to Drupal 11, and to Drupal 12 for sites that are ready
- **[Work](https://www.stephanie.codes/projects.html)** - Open-source side projects
- **[Insights](https://www.stephanie.codes/insights/)** - Technical writing on structured content, AI search, and automation
- **[About](https://www.stephanie.codes/about.html)** - Professional background
- **[Contact](https://www.stephanie.codes/contact.html)** - Contact form for roles, projects and agency partnerships

## Services

I design and build web platforms for nonprofits, healthcare organizations and commercial teams, and I work as a senior partner to the agencies that serve them:

- Platform architecture and CMS migrations (Drupal, WordPress)
- Accessibility audits and remediation (WCAG 2.2 AA)
- Integrations and APIs
- Analytics, measurement and reporting
- Delivery governance: code review, CI/CD approval gates and audit-ready records

For GEO, AEO and visibility in AI search, see my agency, [CitedBy](https://citedby.agency/).

📧 **Inquiries:** [See the Services page](https://www.stephanie.codes/services.html) or [get in touch](https://www.stephanie.codes/contact.html)

## Design Philosophy

This site embodies the principle that effective digital presence requires:
1. **Solid technical foundation** - Fast, reliable, accessible
2. **Strategic architecture** - Built for both users and machines
3. **Clear communication** - Complex ideas made accessible
4. **Continuous optimization** - Always testing and improving

## Learning & Experimentation

This repository also serves as a learning platform where I:
- Test new technical SEO techniques
- Experiment with performance improvements
- Implement structured data strategies
- Document findings through insights posts

## Contributing

While this is a personal site, I welcome:
- Bug reports and fixes
- Performance optimization suggestions
- Accessibility improvements
- General feedback

## License

© 2026 Stephanie Fuda. All rights reserved.

Content on this site is copyrighted, but code implementations for technical features may be referenced for educational purposes.

---

## About the Author

**Stephanie Fuda** is a Solutions Architect and Technical Lead with more than 25 years of experience building web platforms for nonprofit, healthcare and commercial organizations. She works on platform architecture, integrations, migrations, accessibility and delivery governance.

**Connect:**
- Portfolio: [stephanie.codes](https://www.stephanie.codes)
- GitHub: [@StephanieF](https://github.com/StephanieF)
- LinkedIn: [stephanie-fuda](https://www.linkedin.com/in/stephanie-fuda/)
- Medium: [@stephaniefuda](https://medium.com/@stephaniefuda)

---

**Last Updated:** December 2026

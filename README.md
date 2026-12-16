# Stephanie.Codes - Personal Portfolio & Technical Showcase

[![Live Site](https://img.shields.io/badge/Live-stephanie.codes-blue)](https://www.stephanie.codes)
[![Built with VuePress](https://img.shields.io/badge/Built%20with-VuePress-green)](https://vuepress.vuejs.org/)

> My personal portfolio demonstrating expertise in data science, SEO/GEO technical consulting, and performance engineering.

**Live Site:** [stephanie.codes](https://www.stephanie.codes)

## About This Project

This site serves multiple purposes:
- **Professional Portfolio** - Showcasing 25+ years of software engineering and data science expertise
- **Technical SEO Laboratory** - Testing ground for SEO/GEO implementations and optimization strategies
- **Knowledge Sharing Platform** - Publishing insights on data, engineering, and discoverability

## What Makes This Site Special

### Architecture & Performance
- Built with VuePress for optimal static site generation
- Optimized for Core Web Vitals and page speed performance
- Implements progressive enhancement for accessibility
- Designed for both human users and machine understanding

### SEO/GEO Technical Implementation
This site demonstrates practical applications of:
- Structured data architecture for enhanced discoverability
- Content optimization for traditional search engines and AI platforms
- Semantic HTML and accessibility best practices
- Performance optimization techniques
- Analytics integration and measurement strategies

### Content Strategy
- **Portfolio showcase** highlighting data science and engineering projects
- **Insights blog** covering structured content, AI, SEO, and data science
- **Case studies** demonstrating real-world problem solving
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
✅ Contact integration for consulting inquiries  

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
│   │   ├── components/       # Custom Vue components
│   │   ├── public/           # Static files copied as-is (logo, favicons, robots.txt, CNAME)
│   │   └── styles/           # Theme style overrides (index.scss)
│   ├── index.md              # Home page
│   ├── consulting.md         # Consulting page
│   ├── projects.md           # Project showcase
│   ├── about.md              # About page
│   └── insights/             # Blog/insights posts (index.md lists them)
├── .github/
│   ├── workflows/            # GitHub Actions deploy workflow
│   └── dependabot.yml        # Dependency update config
├── package.json              # npm scripts and dependencies
└── README.md                 # This file
```

## Key Pages

- **[Home](https://www.stephanie.codes)** - Introduction to my expertise and services
- **[Consulting](https://www.stephanie.codes/consulting.html)** - Services and how to start an engagement
- **[Projects](https://www.stephanie.codes/projects.html)** - Portfolio of software engineering projects
- **[Insights](https://www.stephanie.codes/insights/)** - Technical writing on data, AI, and SEO
- **[About](https://www.stephanie.codes/about.html)** - Professional background and contact info

## Consulting Services

This site represents my approach to technical problem-solving and optimization. I offer consulting services in:

- SEO/GEO technical strategy and implementation
- Data architecture and pipeline engineering
- Performance optimization for web and data systems
- ML/AI solution development
- Technical content strategy

📧 **Consulting inquiries:** [See the Consulting page](https://www.stephanie.codes/consulting.html)

## Design Philosophy

This site embodies the principle that effective digital presence requires:
1. **Solid technical foundation** - Fast, reliable, accessible
2. **Strategic architecture** - Built for both users and machines
3. **Clear communication** - Complex ideas made accessible
4. **Continuous optimization** - Always testing and improving

## Learning & Experimentation

This repository also serves as a learning platform where I:
- Test new SEO/GEO optimization techniques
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

**Stephanie Fuda** is a data scientist and SEO/GEO technical consultant with over 25 years of software engineering experience. She specializes in architecting discoverable, high-performance systems at the intersection of data science and search intelligence.

**Connect:**
- Portfolio: [stephanie.codes](https://www.stephanie.codes)
- GitHub: [@StephanieF](https://github.com/StephanieF)
- LinkedIn: [stephanie-fuda](https://www.linkedin.com/in/stephanie-fuda/)
- Medium: [@stephaniefuda](https://medium.com/@stephaniefuda)

---

**Last Updated:** December 2026

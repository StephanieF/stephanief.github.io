import { defaultTheme } from '@vuepress/theme-default'
import { defineUserConfig } from 'vuepress/cli'
import { viteBundler } from '@vuepress/bundler-vite'
import { markdownMathPlugin } from '@vuepress/plugin-markdown-math'
import { googleTagManagerPlugin } from '@vuepress/plugin-google-tag-manager'
import { sitemapPlugin } from '@vuepress/plugin-sitemap'
import { seoPlugin } from '@vuepress/plugin-seo'

const hostname = 'https://www.stephanie.codes'

// Only the posts in insights/ are articles; every other page is a regular page
const isArticle = (page) =>
  /^insights\/(?!index\.md$)/.test(page.filePathRelative ?? '')

// Pages that describe themselves in their own front matter JSON-LD
const PAGE_SCHEMA = /"@type": "(Article|AboutPage|CollectionPage|WebPage)"/

export default defineUserConfig({
  lang: 'en-US',

  // Head links
  head: [
    [
      'link',
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' }
    ],
    [
      'link',
      { rel: 'icon', href: '/favicon-32x32.png', type:'image/png', sizes:'32x32' }
    ],
    [
      'link',
      { rel: 'icon', href: '/favicon-16x16.png', type:'image/png', sizes:'16x16' }
    ],
    [
      'script',
      { src: '/sidebar-gtm.js' }
    ],
    [
      'script',
      { defer: true, src: 'https://static.cloudflareinsights.com/beacon.min.js', 'data-cf-beacon': '{&quot;token&quot;: &quot;146bcc21c1e740f880c9bcc995304752&quot;}' }
    ],
    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": "https://www.stephanie.codes/#org",
            "name": "Stephanie Fuda",
            "url": "https://www.stephanie.codes/",
            "logo": "https://www.stephanie.codes/StephanieCodes-Logo-2.png",
            "sameAs": [
              "https://github.com/StephanieF",
              "https://www.kaggle.com/stephaniefuda",
              "https://www.linkedin.com/in/stephanie-fuda/"
            ],
            "founder": { "@id": "https://www.stephanie.codes/#person" }
          },
          {
            "@type": "WebSite",
            "@id": "https://www.stephanie.codes/#website",
            "name": "Stephanie Fuda",
            "url": "https://www.stephanie.codes/",
            "publisher": { "@id": "https://www.stephanie.codes/#org" }
          }
        ]
      })
    ]
  ],

  title: 'Stephanie Fuda',
  description: 'Turning data chaos into organized, discoverable knowledge',

  theme: defaultTheme({
    logo: 'StephanieCodes-Logo-2.webp',
    navbar: [
      { text: 'Home', link: '/' },
      { text: 'Services', link: '/services.html' },
      '/insights/',
      { text: 'Work', link: '/projects.html' },
      '/about',
      { text: 'Contact', link: '/contact.html' },
    ],
    repo: 'https://github.com/StephanieF',
    editLink: false,
    lastUpdated: true,
    // Use heading-based sidebar (in-page headers) and show H2 and H3 only
    sidebar: 'heading',
    sidebarDepth: 2,
  }),

  styles: {
    index: './styles/index.scss'
  },

  plugins: [
    markdownMathPlugin({
      // options
    }),
    googleTagManagerPlugin({
      id: 'GTM-PDKZZTJT',
    }),
    sitemapPlugin({
      hostname: 'https://www.stephanie.codes/',
      outFile: 'sitemap.xml',
      extraExcludes: ['insights/vuepress-setup-guide.md']
    }),
    seoPlugin({
      hostname,
      isArticle,
      // Each page names its .html address as the main one (GitHub Pages also serves /about)
      canonical: (page) => (page.path === '/404.html' ? null : hostname + page.path),
      // Image shown when a page is shared on LinkedIn, Slack, etc.
      fallBackImage: `${hostname}/social-card.png`,
      customHead: (head, page) => {
        const schemas = head.filter(
          ([tag, attrs]) => tag === 'script' && attrs?.type === 'application/ld+json'
        )
        // The plugin puts its own schema first. Drop it if the page already has one.
        if (schemas.slice(1).some(([, , json]) => PAGE_SCHEMA.test(json))) {
          head.splice(head.indexOf(schemas[0]), 1)
        }
        head.push(
          ['meta', { property: 'og:image:width', content: '1200' }],
          ['meta', { property: 'og:image:height', content: '630' }],
          ['meta', { property: 'og:image:alt', content: 'Stephanie Fuda, Solutions Architect and Technical Lead' }],
          ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
        )
      },
    }),
  ],

  bundler: viteBundler(),
})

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

// Schema (JSON-LD). Stephanie and the site are described once, here, and added
// to every page. Pages point to them with { "@id": ".../#person" } and never
// repeat the details, so the pages can't disagree with each other.
const PERSON = {
  '@type': 'Person',
  '@id': `${hostname}/#person`,
  name: 'Stephanie Fuda',
  url: `${hostname}/about.html`,
  jobTitle: ['Solutions Architect', 'Technical Lead'],
  description:
    'Solutions Architect and Technical Lead with more than 25 years of experience building web platforms for nonprofit, healthcare and commercial organizations.',
  sameAs: [
    'https://github.com/StephanieF',
    'https://www.kaggle.com/stephaniefuda',
    'https://www.linkedin.com/in/stephanie-fuda/',
    'https://www.drupal.org/u/stephaniefuda',
    'https://medium.com/@stephaniefuda',
    'https://www.goodreads.com/user/show/163230124-stephanie',
  ],
}

const WEBSITE = {
  '@type': 'WebSite',
  '@id': `${hostname}/#website`,
  name: 'Stephanie Fuda',
  alternateName: 'stephanie.codes',
  url: `${hostname}/`,
  inLanguage: 'en-US',
  publisher: { '@id': PERSON['@id'] },
}

// Pages that describe themselves in their own front matter JSON-LD
const PAGE_TYPES = ['Article', 'CollectionPage', 'ContactPage', 'ProfilePage', 'WebPage']

const isSchema = ([tag, attrs]) =>
  tag === 'script' && attrs?.type === 'application/ld+json'

// Home > Insights > Article. A page can set a short name with `breadcrumb:`.
const breadcrumbs = (page) => {
  const trail = [{ name: 'Home', path: '/' }]
  if (isArticle(page)) trail.push({ name: 'Insights', path: '/insights/' })
  trail.push({ name: page.frontmatter.breadcrumb ?? page.title, path: page.path })
  return {
    '@type': 'BreadcrumbList',
    '@id': `${hostname}${page.path}#breadcrumb`,
    itemListElement: trail.map(({ name, path }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: hostname + path,
    })),
  }
}

// Combine the shared schema with the page's own into one graph
const pageSchema = (page, ownSchemas) => {
  const own = ownSchemas.flatMap(([, , json]) => {
    const { '@context': _, ...schema } = JSON.parse(json)
    return schema['@graph'] ?? [schema]
  })
  const nodes = [PERSON, WEBSITE, ...own]
  if (!own.some((node) => PAGE_TYPES.includes(node['@type']))) {
    nodes.push({
      '@type': 'WebPage',
      '@id': `${hostname}${page.path}#webpage`,
      url: hostname + page.path,
      name: page.title,
      description: page.frontmatter.description,
      isPartOf: { '@id': WEBSITE['@id'] },
    })
  }
  if (page.path !== '/') nodes.push(breadcrumbs(page))

  // A page can add details to a shared entry, such as the services on Services
  const graph = new Map()
  for (const node of nodes) {
    const key = node['@id'] ?? node
    graph.set(key, { ...graph.get(key), ...node })
  }
  return { '@context': 'https://schema.org', '@graph': [...graph.values()] }
}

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
    ]
  ],

  title: 'Stephanie Fuda',
  description: 'Turning data chaos into organized, discoverable knowledge',

  theme: defaultTheme({
    logo: 'StephanieCodes-Logo-2.webp',
    navbar: [
      { text: 'Home', link: '/' },
      { text: 'Services', link: '/services.html' },
      { text: 'Drupal Upgrades', link: '/drupal-upgrades.html' },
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
        // Replace the plugin's schema (always first) and the page's own with one graph
        const [, ...ownSchemas] = head.filter(isSchema)
        head.splice(0, head.length, ...head.filter((tag) => !isSchema(tag)))
        if (page.path !== '/404.html') {
          head.push([
            'script',
            { type: 'application/ld+json' },
            JSON.stringify(pageSchema(page, ownSchemas)),
          ])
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

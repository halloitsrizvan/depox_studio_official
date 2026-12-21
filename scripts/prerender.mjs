import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const siteUrl = 'https://depox.in'
const projects = [
  { slug: 'brightpath', title: 'BrightPath', subtitle: 'Intelligence for Education.', description: 'A premium education management portal with focused tools and dashboards for administrators, teachers and students.', image: '/images/project-1.webp', sector: 'Education' },
  { slug: 'sales-edappal', title: 'Sales Edappal', subtitle: 'Modern Real Estate.', description: 'A real estate platform for browsing, listing and enquiring about properties in Kerala.', image: '/images/project-2.webp', sector: 'Real Estate' },
  { slug: 'flight99', title: 'FLIGHT99', subtitle: 'Travel Management.', description: 'A modern digital presence for a full-service travel management company.', image: '/images/project-3.webp', sector: 'Travel' },
]
const services = [
  ['web-design', 'Web Design', 'Strategic website design for Kerala businesses that need to look credible, communicate clearly and convert more visitors.'],
  ['web-development', 'Web Development', 'Production-ready websites built with modern technology, clean architecture and measurable performance in mind.'],
  ['branding', 'Branding & Graphics', 'A cohesive identity system that makes your business recognizable across every customer touchpoint.'],
  ['social-media-design', 'Social Media Design', 'Consistent, campaign-ready social creative that helps your business show up professionally.'],
  ['ecommerce-development', 'E-Commerce', 'Fast, trustworthy storefronts with a clear buying journey and practical management tools.'],
  ['portfolio-websites', 'Portfolio Websites', 'A focused portfolio that presents your best work and makes it simple for the right clients to contact you.'],
]

const routes = [
  { path: '/', title: 'DepoX Studio | Branding & Web Design in Kerala', description: 'DepoX Studio is a Kerala-based branding and web design studio creating memorable identities, high-performance websites and digital experiences.', image: '/og.png', type: 'website' },
  { path: '/about', title: 'About DepoX Studio | Branding & Web Design in Kerala', description: 'Meet DepoX Studio, an independent branding and web design studio in Kerala helping ambitious businesses look credible, communicate clearly and grow online.', image: '/og.png', type: 'website' },
  { path: '/services', title: 'Branding & Web Design Services in Kerala | DepoX Studio', description: 'Explore branding, web design, web development, ecommerce and social media design services from DepoX Studio in Kerala.', image: '/og.png', type: 'website' },
  { path: '/work', title: 'Web Design & Branding Case Studies | DepoX Studio', description: 'Explore selected branding, web design and digital product work created by DepoX Studio for businesses in education, real estate and travel.', image: '/og.png', type: 'website' },
  { path: '/contact', title: 'Contact DepoX Studio | Start a Web Design Project', description: 'Talk to DepoX Studio about branding, web design, web development or ecommerce for your business in Kerala or anywhere in India.', image: '/og.png', type: 'website' },
  ...projects.map((p) => ({ path: `/work/${p.slug}`, title: `${p.title}: ${p.subtitle} | DepoX Studio`, description: p.description, image: p.image, type: 'article', project: p })),
  ...services.map(([slug, name, description]) => ({ path: `/services/${slug}`, title: `${name} Services in Kerala | DepoX Studio`, description, image: '/og.png', type: 'website', service: { slug, name } })),
]

const organization = { '@type': ['Organization', 'ProfessionalService'], '@id': `${siteUrl}/#organization`, name: 'DepoX Studio', url: `${siteUrl}/`, logo: { '@type': 'ImageObject', url: `${siteUrl}/icon-512.png`, width: 512, height: 512 }, image: `${siteUrl}/og.png`, email: 'clgrizvan@gmail.com', telephone: '+918593826375', sameAs: ['https://www.instagram.com/depox_studio/'], areaServed: [{ '@type': 'State', name: 'Kerala' }, { '@type': 'Country', name: 'India' }] }
const esc = (value) => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

function schemaFor(route) {
  const breadcrumb = route.path === '/' ? null : { '@type': 'BreadcrumbList', '@id': `${siteUrl}${route.path}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` }, { '@type': 'ListItem', position: 2, name: route.service?.name || route.project?.title, item: `${siteUrl}${route.path}` }] }
  const page = { '@type': 'WebPage', '@id': `${siteUrl}${route.path === '/' ? '/' : route.path}#webpage`, url: `${siteUrl}${route.path}`, name: route.title, description: route.description, inLanguage: 'en-IN', isPartOf: { '@id': `${siteUrl}/#website` }, ...(breadcrumb ? { breadcrumb: { '@id': breadcrumb['@id'] } } : {}) }
  const graph = [{ '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: `${siteUrl}/`, name: 'DepoX Studio', inLanguage: 'en-IN', publisher: { '@id': organization['@id'] } }, organization, page]
  if (breadcrumb) graph.push(breadcrumb)
  if (route.project) graph.push({ '@type': 'CreativeWork', '@id': `${siteUrl}${route.path}#project`, name: `${route.project.title}: ${route.project.subtitle}`, description: route.description, image: `${siteUrl}${route.image}`, genre: route.project.sector, creator: { '@id': organization['@id'] }, mainEntityOfPage: { '@id': page['@id'] } })
  if (route.service) graph.push({ '@type': 'Service', '@id': `${siteUrl}${route.path}#service`, name: route.service.name, description: route.description, provider: { '@id': organization['@id'] }, areaServed: ['Kerala', 'India'] })
  return { '@context': 'https://schema.org', '@graph': graph }
}

function headFor(route) {
  const url = `${siteUrl}${route.path}`
  const image = `${siteUrl}${route.image}`
  const schema = JSON.stringify(schemaFor(route)).replaceAll('<', '\\u003c')
  return `<!--seo:start-->
    <title>${esc(route.title)}</title>
    <meta name="description" content="${esc(route.description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <meta name="author" content="DepoX Studio" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="${route.type}" /><meta property="og:site_name" content="DepoX Studio" /><meta property="og:locale" content="en_IN" />
    <meta property="og:url" content="${url}" /><meta property="og:title" content="${esc(route.title)}" /><meta property="og:description" content="${esc(route.description)}" />
    <meta property="og:image" content="${image}" /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /><meta property="og:image:alt" content="DepoX Studio — branding and web design studio" />
    <meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content="${esc(route.title)}" /><meta name="twitter:description" content="${esc(route.description)}" /><meta name="twitter:image" content="${image}" />
    <script type="application/ld+json">${schema}</script>
    <!--seo:end-->`
}

function rootFor(route) {
  const nav = `<nav aria-label="Primary"><a href="/">DepoX Studio</a> <a href="/#work">Work</a> <a href="/#services">Services</a> <a href="/#contact">Contact</a></nav>`
  const footer = `<footer><p>DepoX Studio — branding and web design in Kerala, India.</p><a href="mailto:clgrizvan@gmail.com">clgrizvan@gmail.com</a></footer>`
  if (route.project) return `<div id="root" data-static="true">${nav}<main><article><header><p>Case study · ${esc(route.project.sector)}</p><h1>${esc(route.project.title)}</h1><p>${esc(route.project.subtitle)}</p></header><img src="${route.image}" alt="${esc(route.project.title)} website homepage" width="1600" height="900"><section><h2>The brief</h2><p>${esc(route.description)}</p></section><a href="/#contact">Start a similar project</a></article></main>${footer}</div>`
  if (route.service) {
    const service = services.find(([slug]) => slug === route.service.slug)
    return `<div id="root" data-static="true">${nav}<main><article><header><p>DepoX Studio · Kerala</p><h1>${esc(route.service.name)} that earns attention.</h1><p>${esc(route.description)}</p></header><section><h2>A clear process. A useful result.</h2><p>Strategy, responsive design, production, performance optimization and launch support shaped around your business.</p></section><section><h2>Selected work</h2>${projects.map((project) => `<a href="/work/${project.slug}">${esc(project.title)} — ${esc(project.subtitle)}</a>`).join(' ')}</section><a href="/#contact">Discuss your project</a></article></main>${footer}</div>`
  }
  return `<div id="root" data-static="true">${nav}<main><header><h1>Building brands that get remembered.</h1><p>${esc(route.description)}</p></header><section><h2>Selected work</h2>${projects.map((project) => `<article><h3><a href="/work/${project.slug}">${esc(project.title)}</a></h3><p>${esc(project.description)}</p></article>`).join('')}</section><section><h2>Branding, web design and creative content.</h2>${services.map(([slug, name, description]) => `<article><h3><a href="/services/${slug}">${esc(name)}</a></h3><p>${esc(description)}</p></article>`).join('')}</section><section><h2>Small team. Full attention.</h2><p>DepoX Studio is an independent creative studio in Kerala, India.</p></section><section id="contact"><h2>Start a project</h2><a href="mailto:clgrizvan@gmail.com">Email DepoX Studio</a></section></main>${footer}</div>`
}

// Extra SEO landing pages use the same prerender template with route-specific static content.
const landingMarkup = {
  '/about': ['Small team. Full attention.', 'What we believe', 'Good design should make a business easier to understand, easier to trust and easier to choose.'],
  '/services': ['Services built to perform.', 'What we do', services.map(([slug, name, description]) => `<article><h3><a href="/services/${slug}">${esc(name)}</a></h3><p>${esc(description)}</p></article>`).join('')],
  '/work': ['Work that earns attention.', 'Case studies', projects.map((project) => `<article><h3><a href="/work/${project.slug}">${esc(project.title)}</a></h3><p>${esc(project.description)}</p></article>`).join('')],
  '/contact': ['Let’s build something useful.', 'Talk to us', '<p><a href="mailto:clgrizvan@gmail.com">clgrizvan@gmail.com</a></p><p><a href="https://wa.me/918593826375">WhatsApp +91 85938 26375</a></p>'],
}
const originalRootFor = rootFor
rootFor = (route) => landingMarkup[route.path] ? `<div id="root" data-static="true"><nav aria-label="Primary"><a href="/">DepoX Studio</a> <a href="/work">Work</a> <a href="/services">Services</a> <a href="/about">About</a> <a href="/contact">Contact</a></nav><main><header><h1>${landingMarkup[route.path][0]}</h1><p>${esc(route.description)}</p></header><section><h2>${landingMarkup[route.path][1]}</h2>${landingMarkup[route.path][2]}</section></main><footer><p>DepoX Studio — branding and web design in Kerala, India.</p></footer></div>` : originalRootFor(route)

const template = await readFile(resolve('dist/index.html'), 'utf8')
for (const route of routes) {
  const html = template
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, headFor(route))
    .replace('<div id="root"></div>', rootFor(route))
  const outputDir = route.path === '/' ? resolve('dist') : resolve('dist', route.path.slice(1))
  await mkdir(outputDir, { recursive: true })
  await writeFile(resolve(outputDir, 'index.html'), html)
}

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map((route) => `  <url><loc>${siteUrl}${route.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`
await writeFile(resolve('dist/sitemap.xml'), sitemap)

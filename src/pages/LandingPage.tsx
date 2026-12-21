import { TLink } from '../components/TLink'
import { CONTACT, PROJECTS, SERVICES, waLink } from '../data'
import { SITE_URL, usePageMeta } from '../lib/seo'

type Props = { kind: 'about' | 'services' | 'work' | 'contact' }

const copy = {
  about: { title: 'About DepoX Studio | Branding & Web Design in Kerala', description: 'Meet DepoX Studio, an independent branding and web design studio in Kerala helping ambitious businesses look credible, communicate clearly and grow online.' },
  services: { title: 'Branding & Web Design Services in Kerala | DepoX Studio', description: 'Explore branding, web design, web development, ecommerce and social media design services from DepoX Studio in Kerala.' },
  work: { title: 'Web Design & Branding Case Studies | DepoX Studio', description: 'Explore selected branding, web design and digital product work created by DepoX Studio for businesses in education, real estate and travel.' },
  contact: { title: 'Contact DepoX Studio | Start a Web Design Project', description: 'Talk to DepoX Studio about branding, web design, web development or ecommerce for your business in Kerala or anywhere in India.' },
} as const

export default function LandingPage({ kind }: Props) {
  const meta = copy[kind]
  usePageMeta({ title: meta.title, description: meta.description, path: `/${kind}`, jsonLd: { '@context': 'https://schema.org', '@type': kind === 'contact' ? 'ContactPage' : 'WebPage', '@id': `${SITE_URL}/${kind}#page`, url: `${SITE_URL}/${kind}`, name: meta.title, description: meta.description, isPartOf: { '@id': `${SITE_URL}/#website` } } })

  return <main id="main" className="section seo-page">
    <p className="eyebrow">DepoX Studio · Kerala, India</p>
    <h1 className="display" style={{ fontSize: 'clamp(4rem, 11vw, 10rem)', maxWidth: '12ch', margin: '1.5rem 0 2rem' }}>{kind === 'about' ? <>Small team. <em>Full attention.</em></> : kind === 'services' ? <>Services built to <em>perform.</em></> : kind === 'work' ? <>Work that earns <em>attention.</em></> : <>Let’s build something <em>useful.</em></>}</h1>
    {kind === 'about' && <><p className="seo-lead">DepoX is an independent creative studio helping businesses build memorable brands and high-performance websites. We combine strategy, identity, design and development in one focused process.</p><section className="section" style={{ paddingInline: 0 }}><h2 className="display">What we believe</h2><p className="seo-lead">Good design should make a business easier to understand, easier to trust and easier to choose. Every project starts with the audience and ends with a practical system your team can use.</p></section></>}
    {kind === 'services' && <div className="seo-grid">{SERVICES.map((service) => <article key={service.slug}><h2 className="display"><TLink to={`/services/${service.slug}`}>{service.title}</TLink></h2><p>{service.intro}</p><TLink to={`/services/${service.slug}`} className="case-back">Explore service →</TLink></article>)}</div>}
    {kind === 'work' && <div className="seo-grid">{PROJECTS.map((project) => <article key={project.slug}><img src={project.image} alt={`${project.title} website project by DepoX Studio`} width="1600" height="900" /><h2 className="display"><TLink to={`/work/${project.slug}`}>{project.title}</TLink></h2><p>{project.description}</p></article>)}</div>}
    {kind === 'contact' && <div className="seo-lead"><p>Tell us what you are building, where it is today and what success looks like.</p><p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a><br /><a href={waLink('Hi DepoX Studio! I would like to discuss a project.')} target="_blank" rel="noopener noreferrer">WhatsApp {CONTACT.phoneDisplay}</a></p><TLink to="/#contact" className="btn btn-primary">Start a project</TLink></div>}
  </main>
}

import { useParams } from 'react-router-dom'
import { Arrow, ArrowUpRight } from '../components/Brand'
import { Magnetic } from '../components/Magnetic'
import { TLink } from '../components/TLink'
import { SERVICES, PROJECTS, waLink } from '../data'
import { SITE_URL, usePageMeta } from '../lib/seo'
import NotFound from './NotFound'

export default function ServicePage() {
  const { slug } = useParams()
  const service = SERVICES.find((item) => item.slug === slug)

  usePageMeta({
    title: service ? `${service.title} Services in Kerala | DepoX Studio` : 'Page not found | DepoX Studio',
    description: service?.intro,
    path: service ? `/services/${service.slug}` : '/404',
    noindex: !service,
    jsonLd: service ? {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebPage', '@id': `${SITE_URL}/services/${service.slug}#webpage`, url: `${SITE_URL}/services/${service.slug}`, name: `${service.title} Services in Kerala`, description: service.intro, isPartOf: { '@id': `${SITE_URL}/#website` }, breadcrumb: { '@id': `${SITE_URL}/services/${service.slug}#breadcrumb` } },
        { '@type': 'Service', '@id': `${SITE_URL}/services/${service.slug}#service`, name: service.title, description: service.intro, provider: { '@id': `${SITE_URL}/#organization` }, areaServed: [{ '@type': 'State', name: 'Kerala' }, { '@type': 'Country', name: 'India' }] },
        { '@type': 'BreadcrumbList', '@id': `${SITE_URL}/services/${service.slug}#breadcrumb`, itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: service.title, item: `${SITE_URL}/services/${service.slug}` },
        ] },
      ],
    } : undefined,
  })

  if (!service) return <NotFound />

  return (
    <main id="main" className="service-page">
      <header className="service-hero">
        <TLink to="/#services" className="case-back"><Arrow /> All services</TLink>
        <span className="eyebrow">DepoX Studio · Kerala</span>
        <h1 className="display">{service.title} <em>that earns attention.</em></h1>
        <p>{service.intro}</p>
        <Magnetic>
          <a className="btn btn-primary" href={waLink(`Hi DepoX Studio! I'd like to discuss ${service.title}.`)} target="_blank" rel="noopener noreferrer">
            <span>Discuss your project</span><ArrowUpRight />
          </a>
        </Magnetic>
      </header>

      <section className="section service-details" aria-labelledby="included-title">
        <div className="section-head">
          <span className="eyebrow">What is included</span>
          <h2 id="included-title" className="display">A clear process. <em>A useful result.</em></h2>
        </div>
        <ol className="service-deliverables">
          {service.deliverables.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, '0')}</span><h3>{item}</h3></li>)}
        </ol>
      </section>

      <section className="section related-work" aria-labelledby="related-work-title">
        <div className="section-head"><span className="eyebrow">Selected proof</span><h2 id="related-work-title" className="display">Work made to <em>perform.</em></h2></div>
        <div className="related-work-grid">
          {PROJECTS.slice(0, 3).map((project) => (
            <TLink key={project.slug} to={`/work/${project.slug}`}>
              <img src={project.image} alt={`${project.title} website project`} loading="lazy" width={1600} height={900} />
              <h3>{project.title}</h3><p>{project.subtitle}</p>
            </TLink>
          ))}
        </div>
      </section>
    </main>
  )
}

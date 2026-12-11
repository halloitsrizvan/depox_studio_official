import { CONTACT, SERVICES } from '../data'
import { DEFAULT_DESCRIPTION, SITE_URL, usePageMeta } from '../lib/seo'
import { Hero } from '../sections/Hero'
import { Manifesto } from '../sections/Manifesto'
import { Work } from '../sections/Work'
import { Services } from '../sections/Services'
import { Process } from '../sections/Process'
import { Testimonials } from '../sections/Testimonials'
import { Contact } from '../sections/Contact'
import { Studio } from '../sections/Studio'

export default function Home() {
  usePageMeta({
    title: 'DepoX Studio | Branding & Web Design in Kerala',
    description: DEFAULT_DESCRIPTION,
    path: '/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: 'DepoX Studio', description: DEFAULT_DESCRIPTION, inLanguage: 'en-IN', publisher: { '@id': `${SITE_URL}/#organization` } },
        { '@type': ['Organization', 'ProfessionalService'], '@id': `${SITE_URL}/#organization`, name: 'DepoX Studio', url: `${SITE_URL}/`, logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 }, image: `${SITE_URL}/og.png`, description: DEFAULT_DESCRIPTION, email: CONTACT.email, telephone: `+${CONTACT.whatsapp}`, sameAs: [CONTACT.instagram], areaServed: [{ '@type': 'State', name: 'Kerala' }, { '@type': 'Country', name: 'India' }], knowsAbout: SERVICES.map((service) => service.title) },
        { '@type': 'ItemList', name: 'DepoX Studio services', itemListElement: SERVICES.map((service, index) => ({ '@type': 'ListItem', position: index + 1, item: { '@type': 'Service', name: service.title, description: service.text, provider: { '@id': `${SITE_URL}/#organization` }, areaServed: 'India' } })) },
      ],
    },
  })

  return (
    <main id="main">
      <Hero />
      <Manifesto />
      <Work />
      <Services />
      <Process />
      <Studio />
      <Testimonials />
      <Contact />
    </main>
  )
}

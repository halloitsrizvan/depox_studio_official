export const CONTACT = {
  email: 'clgrizvan@gmail.com',
  phoneDisplay: '+91 85938 26375',
  whatsapp: '918593826375',
  instagram: 'https://www.instagram.com/depox_studio/',
  instagramHandle: '@depox_studio',
}

export const waLink = (text: string) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`

export type Project = {
  slug: string
  index: string
  title: string
  subtitle: string
  sector: string
  description: string
  url: string
  image: string
}

export const PROJECTS: Project[] = [
  {
    slug: 'brightpath',
    index: '01',
    title: 'BrightPath',
    subtitle: 'Intelligence for Education.',
    sector: 'Education',
    description:
      "A premium, high-fidelity management portal designed for modern tuition centers and educational institutions. It provides a comprehensive 'Executive Command Center' for administrators, streamlined tools for teachers, and performance-centric dashboards for students.",
    url: 'https://www.brightpatheduvora.com/',
    image: '/images/project-1.webp',
  },
  {
    slug: 'sales-edappal',
    index: '02',
    title: 'Sales Edappal',
    subtitle: 'Modern Real Estate.',
    sector: 'Real Estate',
    description:
      'A comprehensive real estate platform designed for Sameer Edappal, a trusted consultant in Kerala. The platform enables users to browse, list, and inquire about properties with powerful management tools for admins.',
    url: 'https://www.salesedappal.com/',
    image: '/images/project-2.webp',
  },
  {
    slug: 'flight99',
    index: '03',
    title: 'FLIGHT99',
    subtitle: 'Travel Management.',
    sector: 'Travel',
    description:
      'FLIGHT99 Travel Enterprises has grown from a small ticketing agency to a comprehensive travel management company, providing seamless solutions for the modern traveler.',
    url: 'https://www.flight99.co.in/',
    image: '/images/project-3.webp',
  },
]

export const SERVICES = [
  { slug: 'web-design', title: 'Web Design', text: 'Creating distinctive, user-centric interfaces that are visually refined and easy to navigate.', intro: 'Strategic website design for Kerala businesses that need to look credible, communicate clearly and convert more visitors.', deliverables: ['UX and content structure', 'Responsive interface design', 'Interactive prototypes', 'Design system and handoff'] },
  { slug: 'web-development', title: 'Web Development', text: 'High-performance websites built for speed, accessibility, security and long-term scalability.', intro: 'Production-ready websites built with modern technology, clean architecture and measurable performance in mind.', deliverables: ['Responsive frontend development', 'CMS and API integration', 'Performance optimization', 'Testing, deployment and support'] },
  { slug: 'branding', title: 'Branding & Graphics', text: "Distinct visual identities that communicate your brand's story consistently across every platform.", intro: 'A cohesive identity system that makes your business recognizable and gives every customer touchpoint a shared visual language.', deliverables: ['Brand strategy and direction', 'Logo and identity system', 'Typography and colour system', 'Practical brand guidelines'] },
  { slug: 'social-media-design', title: 'Social Media Design', text: 'Scroll-stopping campaign creatives designed to build recognition and engagement across social platforms.', intro: 'Consistent, campaign-ready social creative that helps your business show up professionally without losing its personality.', deliverables: ['Campaign art direction', 'Reusable post templates', 'Launch and promotional creatives', 'Platform-ready exports'] },
  { slug: 'ecommerce-development', title: 'E-Commerce', text: 'Conversion-focused online stores designed to turn product discovery into confident purchases.', intro: 'Fast, trustworthy storefronts with a clear buying journey, practical management tools and room to scale.', deliverables: ['Storefront UX and development', 'Product and collection structure', 'Payments and integrations', 'Conversion and performance review'] },
  { slug: 'portfolio-websites', title: 'Portfolio Websites', text: 'Compelling digital showcases that turn your professional work and experience into a clear story.', intro: 'A focused portfolio that presents your best work, explains your value and makes it simple for the right clients to contact you.', deliverables: ['Case-study content structure', 'Custom visual design', 'Responsive development', 'SEO and analytics setup'] },
] as const

export const STATS = [
  { value: 20, suffix: '+', label: 'Sites launched' },
  { value: 98, suffix: '%', label: 'Client satisfaction' },
  { value: 3.2, suffix: 'x', label: 'More conversions', decimals: 1 },
  { value: 5, suffix: ' days', label: 'Average delivery' },
]

export const PROCESS = [
  { title: 'Share your vision', text: 'Tell us about your brand, your audience and where you want to go. One conversation is enough to start.' },
  { title: 'Wireframes', text: 'We map the structure and the story first, so every page has a job before it has a look.' },
  { title: 'Design', text: 'Identity, type, colour and motion come together into a site that feels unmistakably yours.' },
  { title: 'Code & launch', text: 'We build it fast, responsive and search-ready, then ship it. All in days, not quarters.' },
]

export const TEAM = [
  { name: 'Muhammed Sabith', role: 'Founder & Tech', image: '/images/member2.webp' },
  { name: 'Muhammed Rizwan', role: 'Co-Founder & Design', image: '/images/member1.webp' },
  { name: 'Badrul Husain', role: 'Creative Director', image: '/images/member3.webp' },
]

export const TESTIMONIALS = [
  {
    quote: "A complete rebuild in five days. The result outperformed everything we'd spent months building before.",
    name: 'Sameer',
    role: 'CEO, Sales Edappal',
  },
  {
    quote: "Conversions up 4x. That's not a typo. The design just works differently when it's built on real data.",
    name: 'Robinh R',
    role: 'Founder, ROB Architects & Design Studio',
  },
  {
    quote: "They didn't just design our site. They defined our brand. World-class doesn't begin to cover it.",
    name: 'Hibathulla',
    role: 'Founder, BrightPath Eduvora',
  },
]

export const SERVICE_OPTIONS = ['Web Design', 'Web Development', 'Branding', 'Social Media', 'E-Commerce', 'Other']

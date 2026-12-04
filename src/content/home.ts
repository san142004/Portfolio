import type {
  CapabilityItem,
  EnquiryContent,
  FaqItem,
  HeroContent,
  ServiceItem,
  WorkExperience,
  WorkflowStep,
} from '@/types/content'

export const heroContent: HeroContent = {
  eyebrow: 'Sanchit Pawar · Independent frontend developer',
  headline: 'Frontend development for agencies and growing businesses.',
  supportCopy:
    'I build responsive websites, business interfaces and interactive web experiences from a design or a clear brief.',
  primaryCta: {
    label: 'Discuss a project',
    href: '#contact',
  },
  secondaryCta: {
    label: 'View selected work',
    href: '#work',
  },
  artControls: {
    enable3d: 'Explore in 3D',
    showStill: 'Show still image',
    fallbackMessage: 'The interactive view is unavailable. You can still explore my work below.',
  },
}

export const servicesContent: {
  heading: string
  intro: string
  ctaLabel: string
  items: ServiceItem[]
} = {
  heading: 'What I can build for you',
  intro:
    'Tell me what you’re launching, redesigning or handing off. I can build a complete frontend within an agreed scope or take on a defined part of an existing project.',
  ctaLabel: 'Discuss a project',
  items: [
    {
      id: 'websites-and-landing-pages',
      title: 'Website and landing page development',
      description:
        'Give visitors a clear way to understand your offer and take the next step. I build responsive websites and campaign pages, and I can update an existing site where its layout or navigation makes it difficult to use.',
      caseStudySlug: 'dcodetech',
      caseStudyLinkLabel: 'View the Dcodetech case study',
    },
    {
      id: 'agency-frontend-support',
      title: 'Agency frontend support',
      description:
        'I can turn approved designs into responsive pages and reusable components. Share the designs, target date and requirements, and we can agree how the work fits your review and handoff process.',
      handoffLabel: 'Design-to-code handoff',
    },
    {
      id: 'product-interfaces-and-dashboards',
      title: 'Product interfaces and dashboards',
      description:
        'I build the screens, tables, forms and status views people use to complete everyday tasks. If you have an existing API, we can agree which data and interactions the frontend needs.',
      caseStudySlug: 'real-estate-crm',
      caseStudyLinkLabel: 'View the Real Estate CRM case study',
    },
    {
      id: 'interactive-web-experiences',
      title: 'Interactive web experiences',
      description:
        'I build browser-based interactions that let visitors explore a place, product or set of details. We can plan how the experience should behave on touch devices and what a still version needs to show.',
      caseStudySlug: 'royal-regency-suites',
      caseStudyLinkLabel: 'View the Royal Regency Suites case study',
    },
  ],
}

export const aboutContent: {
  heading: string
  bio: string
  experience: WorkExperience
  capabilitiesHeading: string
  capabilities: CapabilityItem[]
  educationSummary: string
} = {
  heading: 'About Sanchit',
  bio: 'I’m Sanchit Pawar, an independent frontend developer based in Thane, Maharashtra, India. I help agencies and businesses build responsive websites, product interfaces and interactive experiences.',
  experience: {
    role: 'Frontend Developer Intern',
    company: 'BrightWave Software',
    period: 'July–September 2026',
    summary:
      'I built reusable UI components and responsive workflows, connected frontend screens to REST APIs, and contributed to pull requests and code reviews. My work included real estate CRM interfaces and the course discovery experience for Dcodetech.',
  },
  capabilitiesHeading: 'Selected capabilities',
  capabilities: [
    {
      title: 'Responsive websites',
      description: 'layouts, controls and content that work across screen sizes.',
    },
    {
      title: 'Frontend interfaces',
      description:
        'reusable components and consistent page and application states using React, Next.js and TypeScript.',
    },
    {
      title: 'API integration',
      description:
        'interfaces that read or update information through an existing API, with attention to loading, errors and validation.',
    },
    {
      title: 'Browser interaction',
      description: 'Three.js and WebGL for experiences such as a panoramic room tour.',
    },
    {
      title: 'Collaboration',
      description: 'Git and GitHub for reviewable changes within an agreed workflow.',
    },
  ],
  educationSummary:
    'B.Sc. in Information Technology, Mumbai University, 2025. Full Stack Python certification, NetTech India, 2026.',
}

export const workflowContent: {
  heading: string
  steps: WorkflowStep[]
} = {
  heading: 'What to expect when we work together',
  steps: [
    {
      number: '01',
      title: 'Discuss the project.',
      description: 'Tell me what you’re building, who will use it and what you already have.',
    },
    {
      number: '02',
      title: 'Agree the scope.',
      description: 'We agree what I’ll build, what you’ll provide and who will review it.',
    },
    {
      number: '03',
      title: 'Build and review.',
      description: 'I share the agreed pages or screens for feedback at the points we’ve planned.',
    },
    {
      number: '04',
      title: 'Test and hand over.',
      description:
        'I check the agreed flows and devices, then prepare the frontend for the handoff we’ve arranged.',
    },
  ],
}

export const faqContent: {
  heading: string
  items: FaqItem[]
} = {
  heading: 'Frequently asked questions',
  items: [
    {
      id: 'existing-design',
      question: 'Can you work from an existing design or website?',
      answer:
        'Yes. Send a design link or your current site and tell me what needs to change. We can agree which pages, screens or interactions I’ll build and what content or design work still needs to be supplied.',
    },
    {
      id: 'mobile-3d',
      question: 'Can you build interactive 3D experiences that work on phones?',
      answer:
        'Yes, where the interaction suits the content and the devices people use. I can plan a touch-friendly version or a still alternative alongside the full experience.',
    },
    {
      id: 'cost-and-timing',
      question: 'How do you estimate cost and timing?',
      answer:
        'I look at the pages or screens, interactions, content readiness and dependencies. Once we’ve discussed those details, I can outline the scope, timing and fee.',
    },
    {
      id: 'launch-and-handoff',
      question: 'What happens at launch and handoff?',
      answer:
        'We agree who will deploy the site and what I’ll hand over. If you need updates or support after launch, we can discuss that separately while scoping the project.',
    },
  ],
}

export const enquiryContent: EnquiryContent = {
  heading: 'Discuss a project',
  intro:
    'Tell me what you’re building or changing, who it’s for, and when you’d like to start. A link to your current site, designs or a public brief helps me understand the work. I’ll review your email and reply with any questions and a suggested next step.',
  emailLabel: 'Email Sanchit',
  helperHeading: 'Prepare an email draft',
  helperIntro:
    'Use these prompts to put your enquiry together. You can open the draft in your email app or copy it to send yourself.',
  optionalDisclosureLabel: 'Add project details',
  submitLabel: 'Prepare email draft',
  privacyNote:
    'This helper prepares your draft on this page. You choose whether to open it in your email app or copy it. Please leave out passwords and confidential material.',
  fields: [
    {
      name: 'name',
      label: 'Name',
      placeholder: 'Your name',
      required: true,
      validationRequired: 'Enter your name.',
    },
    {
      name: 'email',
      label: 'Email',
      placeholder: 'you@example.com',
      required: true,
      validationRequired: 'Enter an email address.',
      validationFormat: 'Enter an email address in a format like you@example.com.',
    },
    {
      name: 'goal',
      label: 'What are you building or changing?',
      placeholder: 'What should visitors or users be able to do?',
      required: true,
      validationRequired: 'Tell me a little about the project.',
    },
  ],
  statuses: {
    draftReady: 'Draft ready. Open it in your email app or copy it to send.',
    draftCopied: 'Draft copied.',
    copyFailed:
      'You can select the draft text below and paste it into your email app. Send your message to sanchitpawar53@gmail.com.',
  },
}

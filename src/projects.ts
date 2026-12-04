export const projects = [
  {
    id: 'royal-regency-suites',
    title: 'Royal Regency Suites',
    category: 'Interactive hospitality',
    number: '01',
    summary: 'A Dubai Marina hospitality website with a 360° room tour that lets guests explore before they enquire.',
    context: 'For a property where the layout and atmosphere matter, a panoramic room tour gives prospective guests more information about the space than a fixed set of photographs can provide.',
    challenge: 'Give visitors enough camera control to explore freely while keeping points of interest, room navigation, and the enquiry path easy to find.',
    approach: 'The tour renders panoramic room environments in Three.js and WebGL. Visitors can look around and zoom, open interactive hotspots, and move between rooms. The hospitality website connects that exploration to an enquiry flow.',
    features: ['360° room panoramas', 'Interactive hotspots', 'Camera controls and zoom', 'Room navigation', 'Hospitality enquiry flow'],
    stack: ['Three.js', 'WebGL'],
  },
  {
    id: 'real-estate-crm',
    title: 'Real Estate CRM',
    category: 'Frontend internship contribution',
    number: '02',
    summary: 'CRM interfaces for the steps between a new property lead and a signed agreement.',
    context: 'Frontend internship work covered real estate CRM interfaces. The application supported property sales teams through lead management, site visits, bookings, and agreements.',
    challenge: 'Make it easy for staff to find the relevant record and take the next action as a sale moves across scheduling, verification, and inventory workflows.',
    approach: 'The frontend scope included reusable interface components, responsive layouts, and REST API integration across CRM workflows. The case study covers the interface contribution within the larger application.',
    features: ['Lead management', 'Site visit scheduling', 'Bookings and inventory', 'KYC verification', 'Agreement workflows'],
    stack: ['REST APIs', 'Reusable components', 'Responsive interfaces'],
  },
  {
    id: 'dcodetech',
    title: 'Dcodetech Website',
    category: 'Education platform',
    number: '03',
    summary: 'A course discovery website with multi-criteria filtering and dedicated course pages.',
    context: 'Prospective students need to narrow a course catalog, understand what each option offers, and find answers before choosing whether to enquire.',
    challenge: 'Keep course discovery organized as visitors move between the catalog, individual course pages, and supporting information.',
    approach: 'Dynamic course pages provide a consistent route into each course. Multi-criteria filters help visitors narrow the catalog. Reusable navigation, expandable FAQs, and testimonial sliders support the decision process across the site.',
    features: ['Dynamic course pages', 'Multi-criteria filtering', 'Interactive FAQs', 'Reusable navigation', 'Testimonial sliders'],
    stack: ['Dynamic pages', 'Component-based UI'],
  },
  {
    id: 'foodiedelight',
    title: 'FoodieDelight',
    category: 'Ordering application',
    number: '04',
    summary: 'A food ordering interface that carries users from browsing a menu through to an invoice.',
    context: 'FoodieDelight brings menu discovery, order review, and checkout together in one web application.',
    challenge: 'Preserve the cart as users browse and help them complete the required checkout information before generating an invoice.',
    approach: 'Category filters organize the dynamic menu. The shopping cart persists in browser storage across reloads, and checkout validation checks the required inputs before invoice generation.',
    features: ['Dynamic menu', 'Category filters', 'Shopping cart', 'Checkout validation', 'Invoice generation', 'LocalStorage persistence'],
    stack: ['React', 'CSS3', 'JavaScript', 'LocalStorage'],
  },
]

export const services = [
  {
    title: 'Business websites & landing pages',
    description: 'Launch a responsive site that shows what you offer, answers the questions customers ask, and makes it easy to enquire. For existing websites, redesign the pages and journeys that need the most attention.',
  },
  {
    title: 'Frontend development & API integration',
    description: 'Turn designs into responsive React and Next.js interfaces with reusable components. Connect them to your APIs so visitors can work with live content and data.',
  },
  {
    title: 'Custom applications, CRMs & dashboards',
    description: 'Give teams one place to review records, schedule work, and act on the information they need. Build the screens around the decisions they make every day.',
  },
  {
    title: 'Interactive 3D websites',
    description: 'Let visitors explore a space or product through a virtual tour or a browser-based interactive scene. Keep the path from exploration to enquiry easy to find.',
  },
]

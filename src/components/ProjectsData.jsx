const projects = [
  {
    id: 1,
    name: "Tecvinson Academy - IT Training Platform",
    image: "https://res.cloudinary.com/kamisama/image/upload/v1770210648/tecvinson-post_bv5srw.png",
    link: "https://tecvinsonacademy.com/",
    category: "Educational Platform",
    type: "fullstack",
    description: "Swedish-based IT training academy empowering businesses and individuals through comprehensive courses in software development, UI/UX design, data analysis, and more with free capacity-building programs.",
    features: [
      "Course catalog and management",
      "Student testimonials system",
      "Multi-track learning paths",
      "Hands-on training modules",
      "Career development programs",
      "Free empowerment initiatives"
    ],
    technologies: ["WordPress", "Learning Management System", "Responsive Design", "User Authentication"]
  },
  {
    id: 2,
    name: "Ektos Group - Electronics Solutions",
    image: "https://res.cloudinary.com/kamisama/image/upload/v1770210935/ektos-post_bzbj6w.png",
    link: "https://ektos.net/",
    category: "Industrial Technology Website",
    type: "freelance",
    description: "Comprehensive electronics solutions provider specializing in development, testing & compliance, and manufacturing services for industries including defense, IoT, healthcare, and energy sectors.",
    features: [
      "Service portfolio showcase",
      "Industry-specific solutions",
      "Case studies and client work",
      "Multi-language support (English/Danish)",
      "Resource center with articles and webinars",
      "Client testimonials carousel",
      "News and updates blog"
    ],
    technologies: ["WordPress", "Custom Development", "Multilingual Support", "Advanced Navigation"]
  },
  {
    id: 3,
    name: "CogniMail - AI Email Outreach Platform",
    image: "https://res.cloudinary.com/kamisama/image/upload/v1770210650/cognimail-post_igrahh.png",
    link: "https://cognimail.ai/",
    category: "SaaS Web Application",
    type: "freelance",
    description: "AI-powered LinkedIn and email personalization platform with psychographic insights, precision targeting, and automated campaign workflows for B2B sales teams.",
    features: [
      "AI-driven lead generation and targeting",
      "Psychographic data enrichment",
      "Automated email sequencing",
      "CRM integration",
      "Multi-tier pricing system",
      "Campaign analytics dashboard"
    ],
    technologies: ["WordPress", "Custom AI Integration", "Database Management", "Payment Processing"]
  },
  {
    id: 4,
    name: "AlphaTrack Digital - Marketing Agency",
    image: "https://res.cloudinary.com/kamisama/image/upload/v1784479999/alphatr-digi_ljjlt5.png",
    link: "https://alphatrack.digital/",
    category: "Corporate Website",
    type: "fullstack",
    description: "Performance marketing agency website featuring comprehensive service offerings including paid search, SEO, programmatic advertising, and marketing automation with data-driven strategies.",
    features: [
      "Service showcase grid",
      "Client testimonials system",
      "Blog integration",
      "Multi-location contact system",
      "Lead generation forms",
      "FAQ section"
    ],
    technologies: ["WordPress", "Custom Theme", "Responsive Design", "Contact Form Integration"]
  },
  {
    id: 5,
    name: "3SIXTEEVENTS - Luxury Event Planning",
    image: "https://res.cloudinary.com/kamisama/image/upload/v1770210649/3sixtee-post_i2j8mw.png",
    link: "https://3sixteevents.com/",
    category: "Event Planning Website",
    type: "freelance",
    description: "Premier event planning firm specializing in multicultural luxury weddings, celebrations, and corporate events with extensive portfolio showcasing Nigerian, Ghanaian, Ethiopian, and African American weddings.",
    features: [
      "Portfolio masonry layout",
      "Client reviews integration",
      "Instagram feed integration",
      "Service categorization",
      "Contact and booking system",
      "Video showcase",
      "Revolution slider hero section"
    ],
    technologies: ["WordPress", "Revolution Slider", "Instagram API", "Custom Post Types", "Contact Forms"]
  },
  {
    id: 6,
    name: "DisGuys Design Studio",
    image: "https://res.cloudinary.com/kamisama/image/upload/v1770210651/isguys-post_v4g4ni.png",
    link: "https://disguysstudio.com/",
    category: "Interior Design Portfolio",
    type: "freelance",
    description: "Creative portfolio website for an interior design studio showcasing residential and commercial projects with elegant visual presentation.",
    features: [
      "Project portfolio showcase",
      "Image galleries",
      "Case study pages",
      "Service breakdown",
      "Contact integration"
    ],
    technologies: ["Custom HTML/CSS", "PHP", "Image Optimization", "Responsive Layout"]
  },
  {
    id: 7,
    name: "Servisbeta Platform",
    image: "https://res.cloudinary.com/kamisama/image/upload/v1784482441/servisbeta-image_ra259s.png",
    link: "https://servisbeta.com/",
    category: "Full-Stack Web Platform",
    type: "fullstack",
    description: "A local business discovery and review platform where users find and review restaurants, services, and businesses in their area. Built with a React 18 and TypeScript frontend and a Node.js backend, with an admin dashboard for managing platform content and listings in real time.",
    features: [
      "Local business discovery and search",
      "Customer reviews and ratings system",
      "Admin dashboard for content and listings management",
      "Real-time platform updates via REST APIs",
      "Reusable frontend component patterns",
      "End-to-end feature ownership, frontend to backend"
    ],
    technologies: ["React 18", "TypeScript", "Vite", "Node.js", "REST APIs", "Admin Dashboard"]
  },
  {
    id: 8,
    name: "State Tax & Revenue Collection System",
    image: "/projects/tax-revenue-dashboard.png",
    link: null,
    category: "Fintech / GovTech Platform",
    type: "fullstack",
    description: "A digital revenue platform supporting state tax payment and government revenue collection, connecting physical POS payment infrastructure with centralized reporting and financial systems. Screenshot is a recreated representative dashboard, not the live employer system.",
    features: [
      "APIs connecting POS devices to centralized reporting",
      "Secure transaction-oriented workflows",
      "Integration with financial and reporting services",
      "Database design for high-volume transaction data",
      "Collaborative delivery within a multidisciplinary engineering team"
    ],
    technologies: ["React.js", "Laravel", "REST APIs", "POS Integration", "Database Systems", "Payment Processing"]
  },
  {
    id: 9,
    name: "Professco – EdTech Platform",
    image: null,
    link: null,
    category: "EdTech Platform",
    type: "fullstack",
    status: "In Development",
    description: "REST APIs and backend services powering an education technology platform, supporting student and course data workflows with a focus on query performance and secure data access.",
    features: [
      "REST API design for education workflows",
      "Optimized database queries for student/platform data",
      "Secure data access patterns",
      "Backend performance improvements",
      "API-driven workflows for frontend applications"
    ],
    technologies: ["Node.js", "REST APIs", "Database Optimization", "Secure Authentication"]
  },
];

export default projects;

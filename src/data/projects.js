/**
 * Single source of truth for every project card and case-study page.
 * Replace the dummy entries below; no component needs to change.
 *
 * - Leave `liveUrl` / `githubUrl` empty ('') and the UI shows a "Coming soon" state.
 * - Leave an image `src` empty ('') and a designed placeholder is shown instead.
 *   Put real screenshots in /public/images/projects/ and use '/images/projects/name.jpg'.
 * - Each `slug` must be unique; it becomes the URL: /projects/<slug>
 */

/**
 * Single source of truth for every project card and case-study page.
 * Real project data — no component changes required.
 */

export const projects = [

  {
    slug: 'golden-earth',
    title: 'Golden Earth',
    category: 'E-commerce frontend',
    year: '2026',
    summary:
      'A premium organic honey e-commerce experience featuring product discovery, flavour collections, and a modern shopping interface.',
    overview:
      'Golden Earth is an organic honey e-commerce website designed around a premium, modern brand identity. The frontend focuses on presenting honey products through immersive visuals, product collections, and a smooth shopping experience. The project is currently frontend-complete, with backend development planned separately.',
    problem:
      'Many small food brands struggle to present their products through an engaging digital shopping experience. Golden Earth aims to create a premium online storefront that communicates product quality and makes discovering and browsing products simple.',
    features: [
      'Premium organic honey brand identity and landing page',
      'Product collections featuring different honey flavours',
      'Dedicated shopping and product browsing experience',
      'Add-to-cart shopping interface',
      'Interactive animations and visual storytelling',
      'Responsive frontend design',
    ],
    process: [
      {
        title: 'Brand and concept',
        text: 'Developed a premium visual direction for an organic honey brand, using a dark golden aesthetic and product-focused design.',
      },
      {
        title: 'Frontend development',
        text: 'Built the landing page and shopping experience with reusable React components and responsive layouts.',
      },
      {
        title: 'Animations and interactions',
        text: 'Used GSAP and Three.js to explore immersive visual interactions and bring the landing page to life. Backend development is still pending.',
      },
    ],
    tech: [
      'React',
      'JavaScript',
      'CSS',
      'GSAP',
      'Three.js',
      'Responsive Design',
    ],
    cover: {
      src: '/images/projects/golden-earth/landing.mp4',
      alt: 'Golden Earth organic honey e-commerce landing page',
      type: 'video'
    },
    gallery: [
      {
        src: '/images/projects/golden-earth/homepage.mp4',
        alt: 'Golden Earth animated homepage',
        type: 'video'
      },
      {
        src: '/images/projects/golden-earth/shop-page.mp4',
        alt: 'Golden Earth honey product collection',
        type: 'video'
      },
      {
        src: '/images/projects/golden-earth/cart.png',
        alt: 'Golden Earth shopping and cart interface',
        type: 'image'
      },
    ],
    liveUrl: 'https://golden-earth-honey-xl8n.vercel.app/',
    githubUrl: 'https://github.com/jiyad-shaikh/golden-earth--honey',
  },

  {
    slug: 'perplexity-ai-search',
    title: 'Perplexity AI Search',
    category: 'AI-powered web application',
    year: '2026',
    summary:
      'An AI-powered search application built to provide an interactive search experience through a modern React interface.',
    overview:
      'Perplexity AI Search is a full-stack project inspired by modern AI-powered search platforms. It combines a React and Redux frontend with a backend to connect the search experience and handle application data. The project helped me strengthen my understanding of frontend architecture, state management, and full-stack integration.',
    problem:
      'Traditional search experiences often require users to navigate multiple pages to find relevant information. This project explores a more conversational and streamlined way to interact with search results through an AI-powered interface.',
    features: [
      'Interactive AI-powered search interface',
      'React-based component architecture',
      'Redux for application state management',
      'Frontend and backend integration',
      'Responsive user interface',
    ],
    process: [
      {
        title: 'Frontend development',
        text: 'Built the application interface using React and structured the UI into reusable components.',
      },
      {
        title: 'State management',
        text: 'Used Redux to manage application state and coordinate data across the frontend.',
      },
      {
        title: 'Backend integration',
        text: 'Connected the frontend with the backend to complete the application’s search workflow and data flow.',
      },
    ],
    tech: [
      'React',
      'JavaScript',
      'Redux',
      'Node.js',
      'Express.js',
      'REST APIs',
      'CSS',
    ],
    cover: {
      src: '/images/projects/perplexity/perplexity-dashboard.png',
      alt: 'Perplexity AI Search application screenshot',
      type: 'image'
    },
    gallery: [
      {
        src: '/images/projects/perplexity/perplexity-dashboard.png',
        alt: 'AI search homepage interface',
        type: 'image'
      },
      {
        src: '/images/projects/perplexity/perplexity-conversation.png',
        alt: 'AI search results interface',
        type: 'image'
      }
    ],
    liveUrl: '',
    githubUrl: 'https://github.com/jiyad-shaikh/Perplexity',
  },

  {
  slug: 'projectly',
  title: 'Projectly',
  category: 'Full-stack web application',
  year: '2026',
  summary:
    'A collaboration platform designed to help students, developers, and aspiring entrepreneurs find potential partners for their projects.',

  overview:
    'Projectly is a partner-finding platform where users can create an account, present their interests and skills, and explore opportunities to collaborate with others. The intended user journey is simple: sign up, set up a profile, discover potential collaborators, and connect around project ideas. The platform is built with a React frontend and a Node.js backend.',

  problem:
    'Finding the right people to work on a project can be difficult, especially for students and independent developers who may not have an existing network. Projectly aims to make discovering potential project collaborators more accessible through a dedicated platform.',

  features: [
    'User registration and authentication',
    'Secure password hashing with bcrypt',
    'JWT-based authentication',
    'React-based user interface',
    'Backend API built with Node.js and Express',
    'MongoDB database integration',
    'SCSS-based styling',
  ],

  process: [
    {
      title: 'Planning and frontend development',
      text: 'Designed the platform concept and developed the user interface using React, JavaScript, and SCSS.',
    },
    {
      title: 'Backend and database',
      text: 'Built the server-side application using Node.js and Express, with MongoDB and Mongoose for data management.',
    },
    {
      title: 'Authentication and integration',
      text: 'Implemented JWT-based authentication and bcrypt password hashing, then connected the frontend with backend APIs.',
    },
  ],

  tech: [
    'React',
    'JavaScript',
    'SCSS',
    'Node.js',
    'Express.js',
    'MongoDB',
    'Mongoose',
    'JWT',
    'bcrypt',
    'Postman',
  ],

  cover: {
    src: '/images/projects/Projectly/landing.png',
    alt: 'Projectly partner-finding platform interface',
    type: 'image',
  },

  gallery: [
    {
      src: '/images/projects/Projectly/dashboard.png',
      alt: 'Projectly homepage',
      type: 'image',
    },
    {
      src: '/images/projects/Projectly/authentication.png',
      alt: 'Projectly authentication interface',
      type: 'image',
    },
    {
      src: '/images/projects/Projectly/projects-page.png',
      alt: 'Projectly all projects',
      type: 'image',
    },
  ],

  liveUrl: 'https://projectly-e8ak.onrender.com',
  githubUrl: 'https://github.com/jiyad-shaikh/Projectly',
},

  
];

export const getProjectBySlug = (slug) =>
  projects.find((p) => p.slug === slug);

export const getAdjacentProjects = (slug) => {
  const i = projects.findIndex((p) => p.slug === slug);

  if (i === -1) return { prev: null, next: null };

  return {
    prev: projects[(i - 1 + projects.length) % projects.length],
    next: projects[(i + 1) % projects.length],
  };
};

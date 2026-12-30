/* ==========================================================================
   Manish Kumar Aada — Portfolio Configuration & Real Resume Data
   Update live/repo URLs & optional avatar image here anytime!
   ========================================================================== */

window.PORTFOLIO_CONFIG = {
  profile: {
    name: 'Manish Kumar Aada',
    initials: 'MA',
    role: 'Web Developer · PHP / Laravel / Node.js Full-Stack',
    experienceYears: '8',
    totalProjects: '30+',
    location: 'Indore, MP, India',
    fullAddress: "Sch. No. 94, opp. Bombay Hospital Siddhi Vinayak Boy's Hostel, Indore-452001, MP, India",
    email: 'Manish.aada05@gmail.com',
    phone: '+91-9098864464',
    phoneHref: 'tel:+919098864464',
    whatsapp: 'https://wa.me/919098864464',
    github: 'https://github.com/your-username',     // Update with your real GitHub URL
    linkedin: 'https://linkedin.com/in/your-username', // Update with your real LinkedIn URL
    availability: 'Open to Senior Roles & Full-Stack Projects',
    // Optional for GitHub Pages live contact form (free):
    // Formspree example: 'https://formspree.io/f/your-form-id'
    // Web3Forms example: 'your-web3forms-access-key'
    formspreeEndpoint: '',
    web3formsKey: '',
    // To display your photo in the hero card, save it to assets/images/profile.jpg
    // and set: avatarUrl: 'assets/images/profile.jpg'
    avatarUrl: ''
  },

  typingRoles: [
    'PHP / Laravel Full-Stack Developer',
    'Node.js & REST API Engineer',
    'CodeIgniter & CakePHP Specialist',
    'AI-Assisted Dev (Claude Code · LLM · MCP)'
  ],

  /* 6 Core Portfolio Projects (from resume) — 30+ total delivered */
  projects: [
    {
      id: 'crm-laravel',
      title: 'Customer Relationship Management (CRM)',
      category: 'Laravel & MySQL',
      categories: ['laravel', 'fullstack'],
      year: 'Team of 6',
      image: 'assets/images/project-saas-crm.png',
      shortDesc:
        'Full-scale Laravel CRM web admin platform engineered with a 6-member team, clean relational DB schema, and optimized performance.',
      fullDesc:
        'Developed a comprehensive Customer Relationship Management (CRM) system enabling teams to manage leads, customer pipelines, and operations through a structured Laravel web admin panel built for reliability and speed.',
      metrics: [
        { value: 'Team: 6', label: 'Collaboration' },
        { value: 'Laravel', label: 'Framework' },
        { value: 'MySQL', label: 'Database' }
      ],
      highlights: [
        'Designed normalized database and table schema architecture for CRM entities.',
        'Developed the web admin panel with role-friendly workflows and management modules.',
        'Wrote test cases and performed targeted code and query optimization.'
      ],
      stack: ['Laravel', 'PHP', 'MySQL', 'Web Admin', 'Optimization', 'Testing'],
      liveUrl: '#',
      repoUrl: '#',
      note: 'Links can be added in assets/js/data.js for public live demos or repositories.'
    },
    {
      id: 'marine-industry-pms',
      title: 'Marine Industry (PMS — Ship Management)',
      category: 'Laravel & CakePHP',
      categories: ['laravel', 'fullstack'],
      year: 'Solo Build · Team of 1',
      image: 'assets/images/project-marine-pms.jpg',
      shortDesc:
        'End-to-end ship management product covering crew rosters, container tracking, maintenance workflows, and customer financial transactions.',
      fullDesc:
        'Independently built and maintained key modules for a Marine Industry Property/Product Management System (PMS), streamlining complex maritime logistics, vessel upkeep, crew assignments, and accounting records in a unified Laravel & MySQL application.',
      metrics: [
        { value: 'Team: 1', label: 'Solo Ownership' },
        { value: 'Laravel', label: 'Core Backend' },
        { value: 'PMS Suite', label: 'Marine Domain' }
      ],
      highlights: [
        'Built Ship Crew Management modules for tracking personnel assignments and records.',
        'Implemented Ship Container Management and scheduled Ship Maintenance workflows.',
        'Developed Customer and Financial Transaction Management modules with clear reporting.'
      ],
      stack: ['Laravel', 'CakePHP', 'PHP', 'MySQL', 'Bootstrap', 'REST APIs'],
      liveUrl: '#',
      repoUrl: '#',
      note: 'Links can be added in assets/js/data.js for public live demos or repositories.'
    },
    {
      id: 'school-management-node',
      title: 'School Management System (Node.js REST API)',
      category: 'Node.js & MongoDB',
      categories: ['nodejs', 'fullstack'],
      year: 'Team of 4',
      image: 'assets/images/project-school-node.jpg',
      shortDesc:
        'Scalable Node.js & MongoDB REST API powering a Superadmin portal and multi-role school operations dashboard.',
      fullDesc:
        'Collaborated in a 4-developer team to build the backend REST API layer and role-based administration panel for a School Management System using Node.js and MongoDB.',
      metrics: [
        { value: 'Team: 4', label: 'Agile Delivery' },
        { value: 'Node.js', label: 'REST APIs' },
        { value: 'MongoDB', label: 'NoSQL Database' }
      ],
      highlights: [
        'Designed MongoDB database schemas and API contracts for academic workflows.',
        'Developed the Admin Panel supporting Superadmin and multiple distinct user roles.',
        'Wrote test cases and optimized API code paths for faster response times.'
      ],
      stack: ['Node.js', 'MongoDB', 'REST API', 'JavaScript', 'RBAC', 'Testing'],
      liveUrl: '#',
      repoUrl: '#',
      note: 'Links can be added in assets/js/data.js for public live demos or repositories.'
    },
    {
      id: 'ecommerce-online-shopping',
      title: 'Ecommerce Online Shopping Platform',
      category: 'CodeIgniter & PHP',
      categories: ['php', 'fullstack'],
      year: 'Team of 4',
      image: 'assets/images/project-ecommerce.jpg',
      shortDesc:
        'Feature-rich online shopping platform with product warehousing, payment gateway integration, cart management, and sales analytics.',
      fullDesc:
        'Engineered core e-commerce workflows with a 4-member team on CodeIgniter and MySQL — spanning warehousing, bulk catalog import/export, online payments, cart lifecycle, and user activity auditing.',
      metrics: [
        { value: 'Team: 4', label: 'Delivery Team' },
        { value: 'CodeIgniter', label: 'Framework' },
        { value: 'Payments', label: 'Gateway Ready' }
      ],
      highlights: [
        'Designed database & table schemas and implemented test cases with code optimization.',
        'Built product warehousing, catalog management, cart management, and payment gateway integration.',
        'Delivered product import/export, sales reports, and user activity tracking.'
      ],
      stack: ['CodeIgniter', 'PHP', 'MySQL', 'Payment Gateway', 'jQuery', 'Bootstrap'],
      liveUrl: '#',
      repoUrl: '#',
      note: 'Links can be added in assets/js/data.js for public live demos or repositories.'
    },
    {
      id: 'news-portal-live',
      title: 'News Portal & Live Streaming CMS',
      category: 'CodeIgniter & PHP',
      categories: ['php', 'fullstack'],
      year: 'Solo Build · Team of 1',
      image: 'assets/images/project-news-portal.jpg',
      shortDesc:
        'Responsive digital news portal with admin publishing panel, blogs section, and live streaming broadcast support.',
      fullDesc:
        'Solely built a web and mobile responsive news portal enabling editors to publish breaking news, manage blog content, and broadcast live streams through a clean CodeIgniter & MySQL admin backend.',
      metrics: [
        { value: 'Team: 1', label: 'Solo Build' },
        { value: 'Live Stream', label: 'Media Support' },
        { value: 'Responsive', label: 'Web & Mobile' }
      ],
      highlights: [
        'Built complete admin, blogs, and news publishing panel functionality.',
        'Integrated live streaming workflows for real-time news broadcasts.',
        'Crafted responsive layouts optimized across desktop and mobile devices.'
      ],
      stack: ['CodeIgniter', 'PHP', 'MySQL', 'Live Streaming', 'HTML5/CSS3', 'Bootstrap'],
      liveUrl: '#',
      repoUrl: '#',
      note: 'Links can be added in assets/js/data.js for public live demos or repositories.'
    },
    {
      id: 'local-search-engine',
      title: 'Local Search Engine',
      category: 'CodeIgniter & PHP',
      categories: ['php', 'nodejs'],
      year: 'Team of 3 · 3+ Mos',
      image: 'assets/images/project-local-search.jpg',
      shortDesc:
        'Local discovery backend services built with CodeIgniter, PHP, and structured MySQL database management.',
      fullDesc:
        'Contributed to a 3-developer team over 3+ months building reliable PHP backend services and managing the database structure for a fast local search engine platform.',
      metrics: [
        { value: 'Team: 3', label: '3+ Months' },
        { value: 'CodeIgniter', label: 'PHP Services' },
        { value: 'MySQL', label: 'DB Management' }
      ],
      highlights: [
        'Developed modular backend services in PHP and CodeIgniter.',
        'Created, structured, and managed the MySQL database schema for local listings.',
        'Collaborated with teammates to deliver search reliability and clean data retrieval.'
      ],
      stack: ['CodeIgniter', 'PHP', 'MySQL', 'REST Services', 'AJAX', 'JavaScript'],
      liveUrl: '#',
      repoUrl: '#',
      note: 'Links can be added in assets/js/data.js for public live demos or repositories.'
    }
  ],

  /* Full 6-Company Work Experience Timeline (2017 — Present) */
  experience: [
    {
      role: 'Web Developer — PHP, Laravel & CMS Engineering',
      company: 'Byteme Technology Pvt. Ltd. · Network18 (Vendor)',
      period: '2025 — Now',
      points: [
        'Worked on high-traffic media brands: Forbes, Firstpost, and CNBC-TV18.',
        'WordPress-based CMS development using PHP, Laravel, REST APIs, MySQL, Kafka, and Redis.',
        'Handled third-party API integrations, high-scale performance optimization, and caching.',
        'Actively uses AI agents (Claude Code) for accelerated coding and AI-assisted testing.'
      ],
      stack: ['PHP', 'Laravel', 'WordPress CMS', 'REST APIs', 'MySQL', 'Kafka', 'Redis', 'AI Agents']
    },
    {
      role: 'Full-Stack Developer (CakePHP & Laravel)',
      company: 'Vollzo Pvt. Ltd.',
      period: '2022 — 2024',
      points: [
        'Worked on ship management (Marine PMS) product development using CakePHP and Laravel frameworks.',
        'Built and enhanced vessel crew, container, maintenance, and financial transaction workflows.'
      ],
      stack: ['Laravel', 'CakePHP', 'PHP', 'MySQL']
    },
    {
      role: 'Laravel Developer & Team Coordinator',
      company: 'OVENT24 Pvt. Ltd.',
      period: '2021 — 2022',
      points: [
        'Led Laravel product development features and coordinated across team deliverables.',
        'Maintained code quality, sprint clarity, and structured backend architecture.'
      ],
      stack: ['Laravel', 'PHP', 'MySQL', 'Team Coordination']
    },
    {
      role: 'PHP & CodeIgniter Developer',
      company: 'Reflom Solutions Pvt. Ltd.',
      period: '2020 — 2021',
      points: [
        'Worked on Core PHP and CodeIgniter web application development.',
        'Handled team coordination, task tracking, and mentoring fresher developers.'
      ],
      stack: ['Core PHP', 'CodeIgniter', 'MySQL', 'Team Management']
    },
    {
      role: 'PHP & CodeIgniter Developer',
      company: 'Orbit IT Solution',
      period: '2018 — 2019',
      points: [
        'Core PHP and CodeIgniter development with REST APIs, MySQL, jQuery, AJAX, and Bootstrap.',
        'Built responsive client web applications and database-backed admin panels.'
      ],
      stack: ['Core PHP', 'CodeIgniter', 'REST APIs', 'MySQL', 'jQuery', 'AJAX', 'Bootstrap']
    },
    {
      role: 'Junior Software Developer',
      company: 'Netspace Software Solution Pvt. Ltd.',
      period: '2017 — 2018',
      points: [
        'Started my professional career and built strong software development fundamentals in PHP & web engineering.'
      ],
      stack: ['PHP', 'MySQL', 'HTML5', 'CSS', 'JavaScript']
    }
  ],

  /* Education (from resume) */
  education: [
    {
      degree: 'Bachelor of Computer Application (BCA)',
      institution: 'Gyanodaya Institute of Technology (Affiliated to Vikram University)',
      period: '2011 — 2014',
      score: '64.88%'
    },
    {
      degree: 'Higher Secondary Certificate (12th)',
      institution: 'Excellence School, Manasa (Affiliated to M.P. Board, Bhopal)',
      period: '2006 — 2009',
      score: '51%'
    },
    {
      degree: 'High School Certificate (10th)',
      institution: 'Excellence School, Manasa (Affiliated to M.P. Board, Bhopal)',
      period: '2005 — 2006',
      score: '55%'
    }
  ]
};

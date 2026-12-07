// Single source of truth for all portfolio content.
// Any field starting with "[TODO" is visible during local development (`npm run dev`)
// and automatically hidden in production builds (`npm run build`).

export const portfolio = {
  profile: {
    name: 'Sakshi Aswale',
    role: 'Computer Science (AI & ML) Undergraduate',
    tagline: 'Building backend applications, REST APIs and database-driven systems.',
    location: 'Pune, India',
    links: {
      // After adding public/resume.pdf (without phone number), change this to '/resume.pdf'
      resume: 'https://drive.google.com/file/d/1MVsVDWC3YJDvB5Cue85zS1Tr1leDVGGu/view?usp=sharing',
      github: 'https://github.com/Sakshi0008',
      linkedin: 'https://www.linkedin.com/in/sakshi-aswale-70a304288/',
      email: 'sakshi.aswale05@gmail.com',
    },
    githubUsername: 'Sakshi0008',
  },

  about: {
    degree: 'B.Tech in Computer Science (AI & Machine Learning)',
    institution: 'Vishwakarma Institute of Technology, Pune',
    graduationYear: '2027',
    cgpa: '8.7 / 10',
    summary:
      'Computer Science undergraduate graduating in 2027 with a foundation in software engineering, Data Structures and Algorithms, OOP and DBMS. I have developed backend applications, REST APIs and database-driven systems through academic and industry projects.',
    coursework: [
      'Data Structures & Algorithms',
      'OOP',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'Software Development',
    ],
  },

  featuredProjects: [
    {
      id: 'ai-personal-finance-assistant',
      title: 'Personal Finance Management Platform',
      context: 'Industry Project, Passion Infotech',
      categories: ['Backend', 'AI/ML'],
      problem:
        'Individuals and families often lack one place to track spending, stay within budgets and plan savings goals together.',
      whatIBuilt:
        'Developed an application for tracking transactions, budgets, financial goals and spending analytics. Built REST APIs with JWT authentication, role-based access control, input validation and rate limiting. Integrated Gemini AI for spending insights and Socket.IO for real-time updates. The platform also supports shared family budgets and goals, CSV/JSON transaction export and Twilio SMS alerts, with a Python ML service for transaction categorization and expense forecasting.',
      stack: ['TypeScript', 'React', 'Node.js', 'Express', 'MongoDB', 'Gemini AI', 'Socket.IO', 'Prisma', 'FastAPI', 'Random Forest', 'TF-IDF', 'Prophet', 'Twilio'],
      repoUrl: 'https://github.com/Sakshi0008/Personal-Finance-Assistance',

    },
    {
      id: 'malware-classification-detection',
      title: 'Malware Classification and Detection System',
      context: 'Industry Project, Ram Antivirus',
      categories: ['AI/ML', 'Security', 'Backend'],
      problem:
        'Security teams need to detect suspicious files on endpoints and review threat events from different sources in one place.',
      whatIBuilt:
        'Contributed to a system integrating a FastAPI backend, React dashboard and C++ endpoint agent. Connected ML-based malware classification with backend services and threat-event storage. Worked on file monitoring and model inference in the C++ agent, and used Docker Compose to run supporting services locally. The wider system includes honeypots for collecting attack data, with MongoDB and OpenSearch for event storage.',
      stack: ['Python', 'C++', 'FastAPI', 'React', 'Docker', 'XGBoost', 'DBSCAN', 'ONNX', 'MongoDB', 'OpenSearch'],
      repoUrl: 'https://github.com/Sakshi0008/Development-of-a-Malware-Classification-and-Detection-System',

    },
  ],

  otherProjects: [
    {
      id: 'ecommerce-product-search-engine',
      title: 'E-Commerce Product Search Engine',
      categories: ['Backend'],
      problem:
        'Scanning every product record for multi-keyword queries is slow and can produce duplicate matches across terms.',
      whatIBuilt:
        'Built a Flask web application for finding products by keyword. Stored product keywords in a HashMap-based inverted index for direct term lookup, and applied set operations to combine multi-keyword matches and remove duplicates.',
      description:
        'A Flask web application for finding products by keyword. Product keywords are stored in a HashMap-based inverted index, so each search term is looked up directly instead of scanning every product. Set operations combine the matches for multiple keywords and remove duplicates.',
      stack: ['Python', 'Flask', 'Data Structures & Algorithms', 'JSON'],
      repoUrl: 'https://github.com/Sakshi0008/Ecommerce-Website-Using-DSA',

    },
    {
      id: 'couture-ai',
      title: 'CoutureAI',
      categories: ['AI/ML'],
      problem:
        'Turning text outfit ideas (fabric, style, and occasion) into visual fashion designs and managing them in one platform.',
      whatIBuilt:
        'Built a full-stack AI fashion design generator creating outfit images via the Stability AI API or a local Stable Diffusion model. Added JWT login, Cloudinary image storage, a personal dashboard, public or private design controls, and a gallery where users can like designs.',
      description:
        'A full-stack AI fashion design generator. Users describe an outfit and choose fabric, style and occasion, and the app creates an image using the Stability AI API or a local Stable Diffusion model. Includes JWT login, Cloudinary image storage, a personal dashboard, public or private designs and a gallery where users can like designs.',
      stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Cloudinary', 'FastAPI', 'Stable Diffusion'],
      repoUrl: 'https://github.com/Sakshi0008/CoutureAI',

    },
    {
      id: 'cloud-biometric-attendance',
      title: 'Cloud-Based Biometric Attendance System',
      categories: ['Backend'],
      problem:
        'Verifying teacher and student classroom attendance accurately while still supporting quick manual corrections.',
      whatIBuilt:
        'Built a smart attendance system using face recognition and voice verification. Teachers can verify attendance by face or voice, mark students from a classroom photo, use optional live camera monitoring, and correct records manually across Next.js, Express, Python FastAPI, and MongoDB.',
      description:
        'A smart attendance system using face recognition and voice verification. Teachers can verify their own attendance by face or voice, mark students from a classroom photo and correct records manually. Optional live camera monitoring tracks student presence. Built with a Next.js frontend, an Express API, Python FastAPI services and MongoDB.',
      stack: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Python', 'FastAPI', 'OpenCV', 'Resemblyzer', 'Cloudinary'],
      repoUrl: 'https://github.com/Sakshi0008/Cloud-Based-Attendence',

    },
    {
      id: 'ai-voice-sudoku',
      title: 'AI Voice Sudoku',
      categories: ['AI/ML', 'Backend'],
      problem:
        'Making Sudoku accessible through hands-free voice commands and spoken guidance.',
      whatIBuilt:
        'Built a voice-controlled Sudoku game where Gemini AI interprets spoken commands and provides hints with audio feedback. Includes Easy-to-Expert difficulty levels, user accounts, and a points-based leaderboard using Next.js, GraphQL, PostgreSQL, and Redis.',
      description:
        'A voice-controlled Sudoku game designed for accessibility. Gemini AI interprets spoken commands and provides hints, and the game replies with audio feedback. Offers difficulty levels from Easy to Expert, user accounts and a points-based leaderboard, using Next.js, GraphQL, PostgreSQL and Redis.',
      stack: ['Next.js', 'React', 'GraphQL', 'PostgreSQL', 'Redis', 'Python', 'Gemini AI'],
      repoUrl: 'https://github.com/Sakshi0008/AI-voice-sudoku',

    },
    {
      id: 'study-plan-analysis',
      title: 'Personalised Study Plan and Performance Analysis',
      categories: ['AI/ML'],
      problem:
        'Helping students review subject-wise performance and identify weak areas for structured study planning.',
      whatIBuilt:
        'Built a Flask application that looks up a registration number to display subject scores, average marks, strongest/weakest subjects, and charts, then generates a study plan using a clustering model that groups students by marks.',
      description:
        'A Flask application for reviewing student performance. After a registration number is entered, it shows subject scores, average marks, strongest and weakest subjects and charts, then generates a study plan using a clustering model that groups students by their marks.',
      stack: ['Python', 'Flask', 'Pandas', 'Scikit-learn', 'Plotly'],
      repoUrl: 'https://github.com/Sakshi0008/Personalised-Study-Plan-and-Performance-Analysis',

    },
    {
      id: 'patient-records-crud',
      title: 'Patient Records CRUD App',
      categories: ['Backend'],
      problem:
        'Providing a straightforward web workflow for storing and updating structured patient medical entries.',
      whatIBuilt:
        'Built a CRUD web application to add, view, update, and delete patient entries (name, age, gender, diagnosis, and entry date) using Express routes, a Mongoose data model, MongoDB storage, and EJS templates.',
      description:
        'A web application for managing patient records. Users can add, view, update and delete entries containing name, age, gender, diagnosis and entry date. Built with Express routes, a Mongoose data model, MongoDB storage and EJS templates.',
      stack: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'EJS'],
      repoUrl: 'https://github.com/Sakshi0008/CRUD-APP',

    },
    {
      id: 'wanderlust-tour-app',
      title: 'Wanderlust Tour App',
      categories: ['Frontend'],
      problem:
        'Delivering an end-to-end mobile travel discovery and trip-booking interface.',
      whatIBuilt:
        'Built a Flutter travel app interface with welcome, login, and account creation screens, a home page with city search and details, a trending places view, and a booking screen with date selection and confirmation messages.',
      description:
        'A Flutter travel app interface with welcome, login and account creation screens, a home page with city search and city details, a trending places page and a booking screen with date selection and confirmation messages.',
      stack: ['Flutter', 'Dart'],
      repoUrl: 'https://github.com/Sakshi0008/TourApp',

    },
  ],

  skills: [
    { group: 'Languages', items: ['Python', 'Java', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'C'] },
    {
      group: 'Core CS',
      items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
    },
    { group: 'Backend', items: ['Node.js', 'Express.js', 'Flask', 'FastAPI', 'REST APIs', 'JSON'] },
    { group: 'Frontend', items: ['React.js', 'Next.js', 'HTML', 'CSS'] },
    { group: 'Databases', items: ['MySQL', 'PostgreSQL', 'MongoDB'] },
    { group: 'ML/AI', items: ['Scikit-learn', 'NumPy', 'Pandas', 'Gemini AI'] },
    { group: 'Tools', items: ['Git', 'GitHub', 'Linux', 'Docker', 'AWS (Basic)'] },
  ],

  certifications: [
    { title: 'Develop Your Skills with Large Language Models', issuer: 'LinkedIn Learning', link: 'https://www.linkedin.com/learning/certificates/4536b86252f8b98936cde35a90a5037bd18b02a4956860be2a0091e8b7563a9f' },
    { title: 'Advance Your Skills in Natural Language Processing', issuer: 'LinkedIn Learning', link: 'https://www.linkedin.com/learning/certificates/6d47547ed7e6810c0d97ed7a0c16a9a41d9a934feaf1d430bb5a61ad87ed4092' },
    { title: 'Complete Data Science, ML, Deep Learning and NLP Bootcamp', issuer: 'Udemy', link: 'https://www.udemy.com/certificate/UC-9ca88a23-266a-4371-bdea-f4aabe231932/' },
    { title: 'Google Data Analytics', issuer: 'Coursera', link: 'https://www.coursera.org/account/accomplishments/professional-cert/certificate/D91W1ENJRA3K' },
  ],

  publications: [
    {
      id: 'insect-2026',
      venue: 'IEEE International Conference on Intelligent and Sustainable Electronics & Computing Technologies (INSECT) 2026',
      type: 'Co-authored Conference Paper',
      title: 'Quantum Machine Learning and Radiological Materials-Based Anomaly Detection and Threat Assessment System for Defence with Explainable AI',
      link: 'https://drive.google.com/file/d/1QdR7qJzaBuzgs-XBJHbrjvRKRa8n8rMX/view?usp=sharing',
    },
    {
      id: 'icccmla-2025',
      venue: 'ICCCMLA 2025',
      type: 'Co-authored Conference Paper',
      title: 'HavestHub AI : AI-Driven Fertilizer & its Quantity Recommendation and Crop Prediction',
      link: 'https://drive.google.com/file/d/1msffkIjVAuW0hxe1UlwSx96W51o5Y9hT/view?usp=sharing',
    },
    {
      id: 'arsss-2025',
      venue: 'ARSSS Conference 2025',
      type: 'Co-authored Conference Paper',
      title: 'ParkVision : An IoT-Based Smart Vehicle Entry-Exit solution with OCR, Zonal Slot Allocation, UPI Billing',
      link: 'https://drive.google.com/file/d/1TE4nBd0wPT9kPHJl-tI24MEoDk3Sy-hI/view',
    },
    {
      id: 'ugc-care',
      venue: 'UGC Care Journal 2024',
      type: 'Co-authored Journal Paper',
      title: 'Real Time Pose Estimation and Correction for Yoga Using MediaPipe and Neural Network',
      link: 'https://drive.google.com/file/d/1lysrJ0hzKZJbqyY9euN_I3zjChT76V64/view',
    },
  ],

  leadership: [
    {
      id: 'social-activity-coordinator',
      role: 'Social Activity Coordinator',
      organization: 'Vishwakarma Institute of Technology',
      period: 'Mar 2024 – Jul 2025',
      description: 'Led digital literacy drives for rural students.',
      impact: 'Impacted 300+ rural students.',
    },
  ],
};
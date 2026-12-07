// Role-lens configuration grounded strictly in src/data/portfolio.js.
// Keep project IDs and skill names synchronized with portfolio.js.

export const ROLE_LENS_OPTIONS = [
  {
    id: 'software',
    label: 'Software Engineering',
    shortLabel: 'Software Eng',
    focusLine:
      'Prioritizing application architecture, Data Structures & Algorithms, OOP, DBMS, and end-to-end engineering builds.',
    projectIds: [
      'ai-personal-finance-assistant',
      'malware-classification-detection',
      'ecommerce-product-search-engine',
      'ai-voice-sudoku',
      'cloud-biometric-attendance',
      'couture-ai',
      'patient-records-crud',
      'wanderlust-tour-app',
    ],
    relevance: {
      'ai-personal-finance-assistant':
        'Demonstrates full-stack TypeScript, React, Node.js, and Express engineering with JWT auth, RBAC, input validation, rate limiting, and Socket.IO updates.',
      'malware-classification-detection':
        'Combines a C++ endpoint agent, FastAPI backend, React dashboard, and Docker Compose setup across multiple system layers.',
      'ecommerce-product-search-engine':
        'Applies Data Structures & Algorithms via a HashMap-based inverted index and set operations inside a Flask web app to avoid linear scans.',
      'ai-voice-sudoku':
        'Implements stateful game logic, difficulty levels, user accounts, and a leaderboard using Next.js, React, GraphQL, PostgreSQL, and Redis.',
      'cloud-biometric-attendance':
        'Integrates Next.js, Express, Python FastAPI services, and MongoDB while pairing automated checks with manual record correction.',
      'couture-ai':
        'Built with React, TypeScript, Express, and MongoDB supporting JWT login, public/private design controls, a personal dashboard, and gallery likes.',
      'patient-records-crud':
        'Implements structured create, read, update, and delete workflows using Express routes, Mongoose models, MongoDB, and EJS templates.',
      'wanderlust-tour-app':
        'Delivers an end-to-end Flutter and Dart mobile application flow covering auth screens, city search, trending views, and date-based booking.',
    },
    highlightedSkills: [
      'Python',
      'Java',
      'C++',
      'TypeScript',
      'Data Structures & Algorithms',
      'OOP',
      'DBMS',
      'Node.js',
      'React.js',
      'PostgreSQL',
      'MongoDB',
      'Git',
      'Docker',
    ],
  },
  {
    id: 'backend',
    label: 'Backend Engineering',
    shortLabel: 'Backend Eng',
    focusLine:
      'Prioritizing REST/GraphQL APIs, authentication, FastAPI, Flask, Node.js/Express, and relational/NoSQL databases.',
    projectIds: [
      'ai-personal-finance-assistant',
      'malware-classification-detection',
      'cloud-biometric-attendance',
      'ai-voice-sudoku',
      'ecommerce-product-search-engine',
      'couture-ai',
      'patient-records-crud',
    ],
    relevance: {
      'ai-personal-finance-assistant':
        'Implements Node.js and Express REST APIs with JWT auth, RBAC, input validation, rate limiting, Prisma/MongoDB storage, and a Python FastAPI service.',
      'malware-classification-detection':
        'Uses a FastAPI backend connecting C++ agent file events and ML classification with MongoDB and OpenSearch event storage via Docker Compose.',
      'cloud-biometric-attendance':
        'Coordinates an Express API with Python FastAPI verification services, MongoDB record storage, and Cloudinary media handling.',
      'ai-voice-sudoku':
        'Pairs a GraphQL API with PostgreSQL, Redis, and Python services to manage user accounts, game state, and leaderboard scoring.',
      'ecommerce-product-search-engine':
        'Implements a Python and Flask search backend backed by a HashMap inverted index and set operations over JSON product data.',
      'couture-ai':
        'Built with Node.js, Express, and MongoDB for JWT authentication, access controls, Cloudinary storage, and FastAPI image-generation endpoints.',
      'patient-records-crud':
        'Wires Express routes and Mongoose data schemas to MongoDB for structured patient record persistence.',
    },
    highlightedSkills: [
      'Python',
      'JavaScript',
      'TypeScript',
      'DBMS',
      'Node.js',
      'Express.js',
      'Flask',
      'FastAPI',
      'REST APIs',
      'PostgreSQL',
      'MongoDB',
      'Docker',
    ],
  },
  {
    id: 'aiml',
    label: 'AI / ML Engineering',
    shortLabel: 'AI / ML Eng',
    focusLine:
      'Prioritizing ML classification, clustering, forecasting, LLM integrations, computer vision, and voice verification.',
    projectIds: [
      'malware-classification-detection',
      'ai-personal-finance-assistant',
      'couture-ai',
      'study-plan-analysis',
      'ai-voice-sudoku',
      'cloud-biometric-attendance',
    ],
    relevance: {
      'malware-classification-detection':
        'Integrates XGBoost and DBSCAN malware classification with ONNX model inference inside a C++ endpoint agent and FastAPI backend.',
      'ai-personal-finance-assistant':
        'Combines Gemini AI spending insights with a Python FastAPI ML service using Random Forest, TF-IDF, and Prophet for categorization and forecasting.',
      'couture-ai':
        'Generates outfit visuals from text, fabric, style, and occasion inputs via the Stability AI API or a local Stable Diffusion model behind FastAPI.',
      'study-plan-analysis':
        'Applies a Scikit-learn clustering model over student marks in Pandas to group performance and generate study plans.',
      'ai-voice-sudoku':
        'Uses Gemini AI and Python to interpret spoken Sudoku commands, provide contextual hints, and generate spoken audio feedback.',
      'cloud-biometric-attendance':
        'Applies OpenCV face recognition and Resemblyzer voice verification inside Python FastAPI services for classroom identity verification.',
    },
    highlightedSkills: [
      'Python',
      'C++',
      'FastAPI',
      'Scikit-learn',
      'NumPy',
      'Pandas',
      'Gemini AI',
      'MongoDB',
      'Docker',
    ],
  },
  {
    id: 'data',
    label: 'Data Engineering',
    shortLabel: 'Data Eng',
    focusLine:
      'Prioritizing SQL, Python, Pandas tabular analysis, structured indexing, JSON/CSV exports, and multi-store data handling.',
    projectIds: [
      'ai-personal-finance-assistant',
      'study-plan-analysis',
      'ecommerce-product-search-engine',
      'malware-classification-detection',
    ],
    relevance: {
      'ai-personal-finance-assistant':
        'Stores structured transactions in MongoDB via Prisma, supports CSV/JSON transaction exports, and feeds spending analytics and forecasting.',
      'study-plan-analysis':
        'Processes student subject-score records with Pandas, calculates averages and weak-subject breakdowns, applies clustering, and renders Plotly charts.',
      'ecommerce-product-search-engine':
        'Indexes JSON product records into a HashMap-based inverted index and applies set operations to combine and deduplicate multi-keyword lookups.',
      'malware-classification-detection':
        'Stores endpoint file events and honeypot attack logs across MongoDB and OpenSearch for centralized threat inspection.',
    },
    highlightedSkills: [
      'Python',
      'SQL',
      'DBMS',
      'Data Structures & Algorithms',
      'JSON',
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'Pandas',
      'NumPy',
    ],
  },
];

const ROLE_MAP = new Map(ROLE_LENS_OPTIONS.map((role) => [role.id, role]));

export function getRoleLensById(roleId) {
  return roleId ? ROLE_MAP.get(roleId) || null : null;
}

export function getRoleScopedProjects(allProjects, roleId) {
  const role = getRoleLensById(roleId);
  if (!role) return allProjects;

  const byId = new Map(allProjects.map((project) => [project.id, project]));
  return role.projectIds.map((id) => byId.get(id)).filter(Boolean);
}

export function getProjectRoleRelevance(roleId, projectId) {
  const role = getRoleLensById(roleId);
  if (!role) return null;
  return role.relevance[projectId] || null;
}

export function getHighlightedSkillSet(roleId) {
  const role = getRoleLensById(roleId);
  if (!role) return null;
  return new Set(role.highlightedSkills);
}

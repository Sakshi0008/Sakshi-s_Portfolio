import { portfolio } from '../data/portfolio.js';

export const MAX_CHAT_INPUT = 400;

export const SUGGESTED_QUESTIONS = [
  'What are her strongest projects?',
  'What is her tech stack?',
  'Tell me about her research publications',
  'What is her education and CGPA?',
];

export function isTodoValue(value) {
  if (value === null || value === undefined) return true;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed.length === 0 || /^\[TODO/i.test(trimmed);
  }
  return false;
}

/**
 * Deep-strips any [TODO...] strings so the AI never sees or cites unfinished placeholders.
 */
export function sanitizePortfolioForAI(node) {
  if (Array.isArray(node)) {
    return node
      .map(sanitizePortfolioForAI)
      .filter((item) => item !== undefined && item !== null && item !== '');
  }
  if (node && typeof node === 'object') {
    const out = {};
    for (const [key, val] of Object.entries(node)) {
      const cleaned = sanitizePortfolioForAI(val);
      if (
        cleaned !== undefined &&
        cleaned !== null &&
        !(Array.isArray(cleaned) && cleaned.length === 0)
      ) {
        out[key] = cleaned;
      }
    }
    return out;
  }
  if (isTodoValue(node)) {
    return undefined;
  }
  return node;
}

function formatContactHint() {
  const email = !isTodoValue(portfolio.profile?.links?.email)
    ? portfolio.profile.links.email
    : null;
  const linkedin = !isTodoValue(portfolio.profile?.links?.linkedin)
    ? portfolio.profile.links.linkedin
    : null;
  if (email && linkedin) {
    return `You can reach Sakshi directly at ${email} or via LinkedIn.`;
  }
  if (email) {
    return `You can reach Sakshi directly at ${email}.`;
  }
  return 'You can reach out to Sakshi via the Contact section on this page.';
}

const PROJECT_ALIASES = {
  'ai-personal-finance-assistant': [
    'finance',
    'fintrack',
    'passion infotech',
    'budget',
    'expense',
    'prophet',
    'twilio',
    'socket.io',
    'prisma',
    'tf-idf',
    'random forest',
  ],
  'malware-classification-detection': [
    'malware',
    'threatscope',
    'ram antivirus',
    'antivirus',
    'honeypot',
    'xgboost',
    'dbscan',
    'onnx',
    'opensearch',
    'c++',
  ],
  'ecommerce-product-search-engine': [
    'ecommerce',
    'e-commerce',
    'shopsmart',
    'search engine',
    'inverted index',
    'hashmap',
    'hash-map',
    'dsa',
  ],
  'couture-ai': ['couture', 'coutureai', 'fashion', 'outfit', 'stable diffusion', 'stability', 'cloudinary'],
  'cloud-biometric-attendance': [
    'biometric',
    'attendance',
    'attendancepro',
    'face recognition',
    'voice verification',
    'opencv',
    'resemblyzer',
  ],
  'ai-voice-sudoku': ['sudoku', 'voice sudoku', 'voice-controlled', 'graphql', 'redis'],
  'study-plan-analysis': [
    'study plan',
    'personalised study',
    'personalized study',
    'studysmart',
    'performance analysis',
    'clustering',
    'plotly',
  ],
  'patient-records-crud': ['patient', 'healthcare', 'crud', 'mongoose', 'ejs'],
  'wanderlust-tour-app': ['wanderlust', 'tour', 'tourapp', 'travel', 'flutter', 'dart'],
};

function findMatchingProjects(rawQuestion) {
  const q = (rawQuestion || '').toLowerCase();
  const all = [
    ...(portfolio.featuredProjects || []).map((p) => ({ ...p, isFeatured: true })),
    ...(portfolio.otherProjects || []).map((p) => ({ ...p, isFeatured: false })),
  ];

  const scored = all
    .map((project) => {
      let score = 0;
      const titleLower = (project.title || '').toLowerCase();
      const idLower = (project.id || '').toLowerCase();

      if (titleLower && q.includes(titleLower)) score += 10;
      if (idLower && q.includes(idLower)) score += 10;

      // Match meaningful title words (>= 4 chars)
      for (const word of titleLower.split(/[^a-z0-9]+/)) {
        if (word.length >= 4 && q.includes(word)) {
          score += 3;
        }
      }

      // Match project aliases (e.g. dashboard names, domain keywords)
      for (const alias of PROJECT_ALIASES[project.id] || []) {
        if (q.includes(alias)) {
          score += 5;
        }
      }

      // Match unique stack items
      for (const tech of project.stack || []) {
        const t = tech.toLowerCase();
        if (t.length >= 3 && q.includes(t)) {
          score += 2;
        }
      }

      return { project, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored;
}

function formatSingleProject(p) {
  const parts = [];
  const ctx = !isTodoValue(p.context) ? ` (${p.context})` : '';
  parts.push(`${p.title}${ctx}:`);
  if (!isTodoValue(p.problem)) parts.push(`• Problem: ${p.problem}`);
  const built = !isTodoValue(p.whatIBuilt) ? p.whatIBuilt : !isTodoValue(p.description) ? p.description : '';
  if (built) parts.push(`• What she built: ${built}`);
  const stack = (p.stack || []).filter((s) => !isTodoValue(s));
  if (stack.length) parts.push(`• Stack: ${stack.join(', ')}`);
  if (!isTodoValue(p.result)) parts.push(`• Result: ${p.result}`);
  if (!isTodoValue(p.repoUrl)) parts.push(`• Repo: ${p.repoUrl.trim()}`);
  return parts.join('\n');
}

/**
 * Generates grounded fallback FAQ answers strictly from src/data/portfolio.js
 * when the Gemini API is unavailable, unconfigured, or quota-limited.
 */
export function getFallbackFaqAnswer(question) {
  const q = (question || '').toLowerCase();

  // 1. Check project-specific matches across all 9 projects first (unless asking broadly for strongest/all projects)
  const isBroadProjectList =
    q.includes('strongest') ||
    q.includes('all project') ||
    q.includes('list project') ||
    q.includes('what projects');

  if (!isBroadProjectList) {
    const projectMatches = findMatchingProjects(q);
    if (projectMatches.length > 0 && projectMatches[0].score >= 3) {
      const topMatches = projectMatches
        .filter((m) => m.score >= Math.max(3, projectMatches[0].score - 2))
        .slice(0, 2);
      return topMatches.map((m) => formatSingleProject(m.project)).join('\n\n');
    }
  }

  // 2. General projects overview
  if (
    q.includes('project') ||
    q.includes('strongest') ||
    q.includes('built') ||
    q.includes('work') ||
    q.includes('portfolio')
  ) {
    const featured = (portfolio.featuredProjects || []).map((p) => {
      const ctx = !isTodoValue(p.context) ? ` (${p.context})` : '';
      const built = !isTodoValue(p.whatIBuilt) ? ` ${p.whatIBuilt}` : '';
      const stack = Array.isArray(p.stack) && p.stack.length
        ? ` Stack: ${p.stack.filter((s) => !isTodoValue(s)).join(', ')}.`
        : '';
      return `• ${p.title}${ctx}:${built}${stack}`;
    });
    const otherTitles = (portfolio.otherProjects || [])
      .map((p) => p.title)
      .filter((t) => !isTodoValue(t));

    return [
      `Sakshi's featured projects are:`,
      ...featured,
      otherTitles.length
        ? `She has also built: ${otherTitles.join(', ')}.`
        : null,
    ]
      .filter(Boolean)
      .join('\n\n');
  }

  // 3. Tech stack & skills
  if (
    q.includes('stack') ||
    q.includes('skill') ||
    q.includes('tech') ||
    q.includes('language') ||
    q.includes('framework') ||
    q.includes('database') ||
    q.includes('tool')
  ) {
    const lines = (portfolio.skills || []).map((group) => {
      const items = (group.items || []).filter((i) => !isTodoValue(i));
      return items.length ? `• ${group.group}: ${items.join(', ')}` : null;
    });
    return ['Sakshi’s listed technical skills are:', ...lines.filter(Boolean)].join('\n');
  }

  // 4. Publications & Certifications
  if (
    q.includes('pub') ||
    q.includes('paper') ||
    q.includes('research') ||
    q.includes('cert') ||
    q.includes('conference') ||
    q.includes('journal') ||
    q.includes('insect') ||
    q.includes('icccmla') ||
    q.includes('arsss') ||
    q.includes('ugc')
  ) {
    const pubs = (portfolio.publications || []).map((p) => {
      const title = !isTodoValue(p.title) ? p.title : 'Title not listed';
      return `• ${p.venue} (${p.type}): ${title}`;
    });
    const certs = (portfolio.certifications || []).map(
      (c) => `• ${c.title} — ${c.issuer}`
    );
    return [
      'Sakshi has co-authored these publications:',
      ...pubs,
      certs.length ? `\nCertifications:\n${certs.join('\n')}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  }

  // 5. Education, CGPA & About
  if (
    q.includes('edu') ||
    q.includes('cgpa') ||
    q.includes('gpa') ||
    q.includes('college') ||
    q.includes('vit') ||
    q.includes('graduat') ||
    q.includes('degree') ||
    q.includes('coursework') ||
    q.includes('about') ||
    q.includes('who')
  ) {
    const { about, profile } = portfolio;
    const coursework =
      Array.isArray(about.coursework) && about.coursework.length
        ? ` Relevant coursework includes ${about.coursework.join(', ')}.`
        : '';
    const summary = !isTodoValue(about.summary) ? `\n\n${about.summary}` : '';
    return `${profile.name} is a ${about.degree} student at ${about.institution}, graduating in ${about.graduationYear} with a CGPA of ${about.cgpa}.${coursework}${summary}`;
  }

  // 6. Leadership
  if (
    q.includes('leader') ||
    q.includes('social') ||
    q.includes('rural') ||
    q.includes('coordinator')
  ) {
    const items = (portfolio.leadership || []).map((item) => {
      const impact = !isTodoValue(item.impact) ? ` (${item.impact})` : '';
      return `• ${item.role} at ${item.organization} (${item.period}): ${item.description}${impact}`;
    });
    return items.join('\n');
  }

  // 7. Contact
  if (
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('github') ||
    q.includes('linkedin') ||
    q.includes('resume') ||
    q.includes('hire')
  ) {
    const { links } = portfolio.profile;
    const parts = [];
    if (!isTodoValue(links.email)) parts.push(`Email: ${links.email}`);
    if (!isTodoValue(links.github)) parts.push(`GitHub: ${links.github}`);
    if (!isTodoValue(links.linkedin)) parts.push(`LinkedIn: ${links.linkedin}`);
    return parts.length
      ? `You can connect with Sakshi here:\n${parts.map((p) => `• ${p}`).join('\n')}`
      : formatContactHint();
  }

  return `I can only answer questions based on the information in Sakshi's portfolio (education, projects, skills, publications, certifications, leadership, and contact links). I don't have a verified answer for that specific question right now.\n\n${formatContactHint()}`;
}

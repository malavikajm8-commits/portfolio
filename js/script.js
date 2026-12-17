/* =====================================================
   MALAVIKA JM: PORTFOLIO SCRIPT (vanilla JavaScript)

   HOW THIS FILE IS ORGANISED
   1. CONFIG        -> your links and email (edit first!)
   2. DATA          -> skills, achievements, projects, certificates, activities
   3. HELPERS       -> small reusable functions
   4. RENDERERS     -> turn the DATA into HTML cards
   5. FEATURES      -> navigation, theme, typing, form, etc.
   6. START         -> runs everything when the page loads
   ===================================================== */
'use strict';

// Tells the CSS that JavaScript is running (used for reveal animations)
document.documentElement.classList.add('js');


/* =====================================================
   1. CONFIG: EDIT THESE FIRST
   ===================================================== */
const CONFIG = {
  email: 'your.email@example.com',
  github: 'https://github.com/your-username',
  linkedin: 'https://www.linkedin.com/in/your-username',
  // Put your resume PDF in an "assets" folder and write its path here, e.g. 'assets/resume.pdf'
  resume: '',
  // Words that the hero typing animation cycles through
  typingRoles: ['Aspiring Programmer', 'Problem Solver', 'Web Development Beginner', 'Curious Learner', 'Future Software Developer']
};

// A link counts as "not filled in yet" if it is empty or still contains the placeholder text
function isPlaceholder(url) {
  return !url || /your-username|your\.email@example\.com/.test(url);
}


/* =====================================================
   2. DATA: REPLACE WITH YOUR REAL INFORMATION
   ===================================================== */

/* ---- SKILLS ----
   level: 1 = Just starting, 2 = Beginner, 3 = Intermediate, 4 = Confident
   These are SAMPLE levels. Use the "Edit skills" button on the website to change them,
   or edit them here. */
const DEFAULT_SKILLS = [
  { category: 'Programming Languages', icon: '⌨️', skills: [
    { name: 'C', level: 2 }, { name: 'Python', level: 2 }, { name: 'Java', level: 1 }, { name: 'JavaScript', level: 1 }
  ]},
  { category: 'Web Development', icon: '🌐', skills: [
    { name: 'HTML', level: 3 }, { name: 'CSS', level: 2 }, { name: 'JavaScript', level: 1 }
  ]},
  { category: 'Computer Science Fundamentals', icon: '🧠', skills: [
    { name: 'Data Structures and Algorithms', level: 1 }, { name: 'Object-Oriented Programming', level: 1 },
    { name: 'Database Management Systems', level: 1 }, { name: 'Computer Networks', level: 1 }, { name: 'Operating Systems', level: 1 }
  ]},
  { category: 'Tools and Platforms', icon: '🛠️', skills: [
    { name: 'Git and GitHub', level: 1 }, { name: 'VS Code', level: 3 }, { name: 'MySQL', level: 1 }, { name: 'Linux basics', level: 1 }
  ]}
];
const LEVEL_LABELS = ['Just starting', 'Beginner', 'Intermediate', 'Confident'];

/* ---- ACHIEVEMENT CATEGORIES ---- */
const ACH_CATEGORIES = [
  { id: 'academic',   name: 'Academic',             icon: '🎓' },
  { id: 'programming',name: 'Programming',          icon: '💻' },
  { id: 'project',    name: 'Projects',             icon: '🛠️' },
  { id: 'event',      name: 'Technical Events',     icon: '🏆' },
  { id: 'learning',   name: 'Learning',             icon: '📚' },
  { id: 'leadership', name: 'Leadership & Community', icon: '🤝' }
];

/* ---- ACHIEVEMENTS ----
   Every item below is a SAMPLE PLACEHOLDER, not a real achievement.
   Replace the text with your genuine achievements and change  sample: true  to  sample: false
   (or delete the line) so the "Sample" badge disappears.
   image: path to a certificate/proof picture, e.g. 'assets/hackathon-certificate.jpg'
   link:  a web link to the proof, or '' if you don't have one */
const ACHIEVEMENTS = [
  // --- Academic ---
  { category: 'academic', title: 'Academic Excellence: Semester Result',
    description: 'Sample: describe your semester result, grade or rank here. Add only what you have really achieved.',
    date: 'Academic Year 2026–27', image: '', link: '', sample: true },
  { category: 'academic', title: 'Subject Topper / Department Recognition',
    description: 'Sample: mention a subject you topped, an academic award, or a recognition from your department.',
    date: 'Month YYYY', image: '', link: '', sample: true },

  // --- Programming ---
  { category: 'programming', title: 'HackerRank Problem Solving Practice',
    description: 'Sample: write how many problems you solved or which badge you earned. Link your profile below.',
    date: 'Month YYYY', image: '', link: 'https://www.hackerrank.com/', sample: true },
  { category: 'programming', title: 'Beginner Coding Challenge or Competition',
    description: 'Sample: describe a coding contest you took part in, an algorithm challenge you finished, or a program you built.',
    date: 'Month YYYY', image: '', link: '', sample: true },

  // --- Projects ---
  { category: 'project', title: 'Personal Portfolio Website',
    description: 'Sample: built with HTML, CSS and JavaScript to present my learning journey. Update with your own details.',
    date: 'Academic Year 2026–27', image: '', link: '', sample: true },
  { category: 'project', title: 'Student Management System / Database App',
    description: 'Sample: describe a project you completed, such as a Python mini project or a database-driven application.',
    date: 'Month YYYY', image: '', link: '', sample: true },

  // --- Technical events ---
  { category: 'event', title: 'Hackathon Participation',
    description: 'Sample: write the hackathon name, your team, and what you built or learned.',
    date: 'Month YYYY', image: '', link: '', sample: true },
  { category: 'event', title: 'Technical Workshop or Paper Presentation',
    description: 'Sample: mention a workshop you attended, a technical project you presented, or a paper you presented.',
    date: 'Month YYYY', image: '', link: '', sample: true },

  // --- Learning ---
  { category: 'learning', title: 'NPTEL / Online Programming Course',
    description: 'Sample: add the name of a course you completed and any certificate or score you received.',
    date: 'Month YYYY', image: '', link: 'https://nptel.ac.in/', sample: true },
  { category: 'learning', title: 'Learned a New Programming Language',
    description: 'Sample: tell which language you picked up, how you learned it, and what you made with it.',
    date: 'Month YYYY', image: '', link: '', sample: true },

  // --- Leadership & community ---
  { category: 'leadership', title: 'Volunteered at a College Technical Event',
    description: 'Sample: describe your role in organising or supporting an event at your college.',
    date: 'Month YYYY', image: '', link: '', sample: true },
  { category: 'leadership', title: 'Coding Club / Peer-Learning Session',
    description: 'Sample: mention a coding club you joined, or a session where you helped classmates learn.',
    date: 'Month YYYY', image: '', link: '', sample: true }
];

/* ---- PROJECTS ----
   type: 'web' or 'python' (used by the filter buttons)
   github / demo: paste your links, or leave '' until the project is ready
   image: optional preview picture, e.g. 'assets/calculator.png' */
const PROJECTS = [
  { title: 'Personal Portfolio Website', icon: '🌐', type: 'web',
    description: 'A responsive website that presents my skills, projects and learning journey.',
    tech: ['HTML', 'CSS', 'JavaScript'], github: '', demo: '', image: '' },
  { title: 'Simple Calculator', icon: '🧮', type: 'web',
    description: 'A calculator that handles basic arithmetic with a clean on-screen keypad.',
    tech: ['HTML', 'CSS', 'JavaScript'], github: '', demo: '', image: '' },
  { title: 'Student Record Management System', icon: '🎓', type: 'python',
    description: 'A console program to add, search, update and delete student records.',
    tech: ['Python'], github: '', demo: '', image: '' },
  { title: 'To-Do List Application', icon: '✅', type: 'web',
    description: 'Add, complete and delete daily tasks, with tasks saved in the browser.',
    tech: ['HTML', 'CSS', 'JavaScript'], github: '', demo: '', image: '' },
  { title: 'Library Management System', icon: '📚', type: 'python',
    description: 'Manage books, members and issue/return records using a MySQL database.',
    tech: ['Python', 'MySQL'], github: '', demo: '', image: '' },
  { title: 'Number Guessing Game', icon: '🎲', type: 'python',
    description: 'A fun game that gives hints until the player guesses the secret number.',
    tech: ['Python'], github: '', demo: '', image: '' },
  { title: 'Tic-Tac-Toe Game', icon: '❌', type: 'web',
    description: 'A two-player browser game with win and draw detection.',
    tech: ['HTML', 'CSS', 'JavaScript'], github: '', demo: '', image: '' }
];

/* ---- CERTIFICATES ----
   These are PLACEHOLDERS. Replace with certificates you have really earned.
   image: picture of the certificate, e.g. 'assets/python-cert.jpg'; link: verification link or '' */
const CERTIFICATES = [
  { title: 'Programming Certificate',        org: 'Issuing Organization', date: 'Month YYYY', icon: '💻', image: '', link: '' },
  { title: 'Python Certification',           org: 'Issuing Organization', date: 'Month YYYY', icon: '🐍', image: '', link: '' },
  { title: 'Web Development Certification',  org: 'Issuing Organization', date: 'Month YYYY', icon: '🌐', image: '', link: '' },
  { title: 'Database Certification',         org: 'Issuing Organization', date: 'Month YYYY', icon: '🗄️', image: '', link: '' },
  { title: 'Technical Workshop Certificate', org: 'Issuing Organization', date: 'Month YYYY', icon: '🔧', image: '', link: '' },
  { title: 'Online Course Completion',       org: 'Issuing Organization', date: 'Month YYYY', icon: '🎬', image: '', link: '' }
];

/* ---- WORKSHOPS & ACTIVITIES (timeline) ----
   Sample entries: replace with the events you have really joined. */
const ACTIVITIES = [
  { type: 'Workshop',          icon: '🧰', title: 'College Workshop',            date: 'Month YYYY', text: 'Sample: write the topic of a workshop you attended and one thing you learned.' },
  { type: 'Seminar',           icon: '🎤', title: 'Technical Seminar',           date: 'Month YYYY', text: 'Sample: mention the speaker or topic and what stayed with you.' },
  { type: 'Bootcamp',          icon: '⚡', title: 'Coding Bootcamp',             date: 'Month YYYY', text: 'Sample: describe the bootcamp, its duration and the skills you practised.' },
  { type: 'Hackathon',         icon: '🏁', title: 'Hackathon',                   date: 'Month YYYY', text: 'Sample: add the hackathon name, your team and what you built.' },
  { type: 'Department',        icon: '🏫', title: 'Department Activity',         date: 'Month YYYY', text: 'Sample: describe a department event, club activity or competition.' },
  { type: 'Tech fest',         icon: '🎉', title: 'Tech Fest',                   date: 'Month YYYY', text: 'Sample: mention the fest and the events you took part in.' },
  { type: 'Volunteering',      icon: '🙌', title: 'Volunteering',                date: 'Month YYYY', text: 'Sample: describe how you helped, for example at a college technical event.' },
  { type: 'Peer learning',     icon: '👥', title: 'Peer-Learning Session',       date: 'Month YYYY', text: 'Sample: write about a study group or a session where you taught or learned with friends.' }
];


/* =====================================================
   3. HELPERS
   ===================================================== */
const $  = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

// Makes text safe to place inside HTML (important for text the visitor types)
function esc(value) {
  return String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Browser storage can be blocked, so always wrap it in try/catch
function saveData(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ } }
function loadData(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }

// Small pop-up message at the bottom of the screen
let toastTimer;
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 4200);
}

// Builds a link button if a URL exists, otherwise a button that explains what to do
function actionButton(url, label, cssClass, missingMessage) {
  if (url) {
    return `<a class="${cssClass}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
  }
  return `<button type="button" class="${cssClass}" data-missing="${esc(missingMessage)}">${label}</button>`;
}

// Scroll-reveal: fades elements in when they enter the screen
let revealObserver;
function observeReveals() {
  const items = $$('.reveal:not(.visible)');
  if (!('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('visible')); return; }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  }
  items.forEach(el => revealObserver.observe(el));
}


/* =====================================================
   4. RENDERERS: build the cards from the DATA
   ===================================================== */

/* ---------- SKILLS (editable) ---------- */
const SKILLS_KEY = 'malavika-portfolio-skills';
let skillData = loadSkills();

function loadSkills() {
  const saved = loadData(SKILLS_KEY);
  const looksValid = Array.isArray(saved) && saved.every(c => c && Array.isArray(c.skills));
  return looksValid ? saved : JSON.parse(JSON.stringify(DEFAULT_SKILLS)); // deep copy of defaults
}

function renderSkills(instant = false) {
  const grid = $('#skillsGrid');
  grid.innerHTML = skillData.map((cat, ci) => `
    <article class="card skill-card reveal ${instant ? 'visible' : ''}" style="--d:${ci * 70}ms">
      <h3><span class="about-icon" aria-hidden="true">${esc(cat.icon || '⭐')}</span>${esc(cat.category)}</h3>
      <ul class="skill-list">
        ${cat.skills.length ? cat.skills.map((s, si) => skillRowHTML(s, ci, si)).join('') : '<li class="skill-empty">No skills here yet.</li>'}
      </ul>
      <form class="add-skill-form" data-cat="${ci}">
        <input type="text" placeholder="Add a skill" maxlength="40" aria-label="New skill name for ${esc(cat.category)}">
        <button type="submit">Add</button>
      </form>
    </article>`).join('');
  observeReveals();
}

function skillRowHTML(skill, ci, si) {
  const level = Math.min(4, Math.max(1, Number(skill.level) || 1));
  return `
    <li class="skill-row" data-cat="${ci}" data-index="${si}">
      <div class="skill-top"><span class="skill-name">${esc(skill.name)}</span><span class="skill-level">${LEVEL_LABELS[level - 1]}</span></div>
      <div class="skill-bar" role="progressbar" aria-label="${esc(skill.name)} skill level" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${level * 25}"><span style="width:${level * 25}%"></span></div>
      <div class="skill-edit">
        <input type="range" min="1" max="4" step="1" value="${level}" aria-label="Level for ${esc(skill.name)}">
        <button type="button" class="remove-skill" aria-label="Remove ${esc(skill.name)}" title="Remove this skill">&times;</button>
      </div>
    </li>`;
}

function initSkillsEditor() {
  const grid = $('#skillsGrid');
  const editBtn = $('#editSkillsBtn');
  const resetBtn = $('#resetSkillsBtn');

  // Switch edit mode on/off
  editBtn.addEventListener('click', () => {
    const editing = grid.classList.toggle('editing');
    editBtn.setAttribute('aria-pressed', String(editing));
    editBtn.textContent = editing ? '✅ Done editing' : '✏️ Edit skills';
    resetBtn.hidden = !editing;
    if (editing) showToast('Edit mode on: use the sliders, remove skills you have not learned, or add new ones.');
  });

  // Remove a skill (event delegation: one listener for the whole grid)
  grid.addEventListener('click', event => {
    const btn = event.target.closest('.remove-skill');
    if (!btn) return;
    const row = btn.closest('.skill-row');
    const { cat, index } = row.dataset;
    const removed = skillData[cat].skills.splice(Number(index), 1)[0];
    saveData(SKILLS_KEY, skillData);
    renderSkills(true);
    showToast(`Removed "${removed.name}".`);
  });

  // Change a skill's level with the slider (update just that row, no full redraw)
  grid.addEventListener('input', event => {
    if (!event.target.matches('input[type="range"]')) return;
    const row = event.target.closest('.skill-row');
    const level = Number(event.target.value);
    skillData[row.dataset.cat].skills[row.dataset.index].level = level;
    $('.skill-level', row).textContent = LEVEL_LABELS[level - 1];
    $('.skill-bar span', row).style.width = level * 25 + '%';
    $('.skill-bar', row).setAttribute('aria-valuenow', level * 25);
    saveData(SKILLS_KEY, skillData);
  });

  // Add a new skill to a category
  grid.addEventListener('submit', event => {
    if (!event.target.matches('.add-skill-form')) return;
    event.preventDefault();
    const input = $('input', event.target);
    const name = input.value.trim();
    if (!name) { showToast('Type a skill name first.'); return; }
    skillData[event.target.dataset.cat].skills.push({ name, level: 1 });
    saveData(SKILLS_KEY, skillData);
    renderSkills(true);
  });

  // Reset everything back to the defaults
  resetBtn.addEventListener('click', () => {
    if (!window.confirm('Reset all skills to the default list?')) return;
    skillData = JSON.parse(JSON.stringify(DEFAULT_SKILLS));
    saveData(SKILLS_KEY, skillData);
    renderSkills(true);
    showToast('Skills reset to defaults.');
  });
}

/* ---------- ACHIEVEMENTS ---------- */
let activeAchCategory = 'all';

function renderAchievementTiles() {
  const wrap = $('#achCategories');
  const tile = (id, icon, name, count) => `
    <button type="button" class="cat-tile" data-cat="${id}" aria-pressed="${id === activeAchCategory}">
      <span class="tile-icon" aria-hidden="true">${icon}</span>
      <span class="tile-name">${esc(name)}</span>
      <span class="tile-count">${count} ${count === 1 ? 'item' : 'items'}</span>
    </button>`;
  wrap.innerHTML = tile('all', '✨', 'All achievements', ACHIEVEMENTS.length) +
    ACH_CATEGORIES.map(c => tile(c.id, c.icon, c.name, ACHIEVEMENTS.filter(a => a.category === c.id).length)).join('');
}

function renderAchievements() {
  const grid = $('#achGrid');
  const list = ACHIEVEMENTS.map((a, index) => ({ ...a, index }))
    .filter(a => activeAchCategory === 'all' || a.category === activeAchCategory);

  grid.innerHTML = list.map((a, i) => {
    const cat = ACH_CATEGORIES.find(c => c.id === a.category) || { name: a.category, icon: '⭐' };
    const proof = a.image
      ? `<img src="${esc(a.image)}" alt="Proof for ${esc(a.title)}" loading="lazy">`
      : `<span class="proof-inner"><span class="proof-emoji" aria-hidden="true">🖼️</span>Proof / certificate image placeholder<br><small>Click to preview</small></span>`;
    return `
      <article class="card ach-card pop" style="animation-delay:${i * 50}ms">
        <button type="button" class="proof" data-preview="achievement" data-index="${a.index}" aria-label="Preview proof for ${esc(a.title)}">${proof}</button>
        <div class="ach-top">
          <span class="tag-type">${cat.icon} ${esc(cat.name)}</span>
          ${a.sample ? '<span class="badge-sample">Sample</span>' : ''}
        </div>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.description)}</p>
        <div class="ach-meta">
          <time>${esc(a.date)}</time>
          ${a.link ? `<a class="link-btn" href="${esc(a.link)}" target="_blank" rel="noopener noreferrer">View link ↗</a>` : '<span>No link added</span>'}
        </div>
      </article>`;
  }).join('') || '<p class="section-sub">No achievements in this category yet.</p>';
}

function initAchievementFilters() {
  $('#achCategories').addEventListener('click', event => {
    const tile = event.target.closest('.cat-tile');
    if (!tile) return;
    activeAchCategory = tile.dataset.cat;
    renderAchievementTiles();
    renderAchievements();
  });
}

/* ---------- PROJECTS ---------- */
function renderProjects(filter = 'all') {
  const grid = $('#projectsGrid');
  const list = PROJECTS.filter(p => filter === 'all' || p.type === filter);

  grid.innerHTML = list.map((p, i) => `
    <div class="reveal" style="--d:${(i % 3) * 90}ms">
      <article class="card project-card">
        <div class="project-preview">
          ${p.image ? `<img src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}" loading="lazy">`
                    : `<span class="preview-icon" aria-hidden="true">${p.icon}</span><span class="preview-label">preview placeholder</span>`}
        </div>
        <div class="project-body">
          <h3>${esc(p.title)} <span class="badge-sample">Sample idea</span></h3>
          <p>${esc(p.description)}</p>
          <ul class="tech-list" aria-label="Technologies used">${p.tech.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
          <div class="project-actions">
            ${actionButton(p.github, 'GitHub', 'btn btn-outline btn-sm', `Add the GitHub link for "${p.title}" in the PROJECTS list in script.js.`)}
            ${actionButton(p.demo, 'Live Demo', 'btn btn-primary btn-sm', `Add the live demo link for "${p.title}" in script.js once it is hosted.`)}
          </div>
        </div>
      </article>
    </div>`).join('');
  observeReveals();
  initProjectTilt();
}

// Cards tilt slightly towards the mouse (only on devices with a mouse)
function initProjectTilt() {
  if (prefersReducedMotion || !window.matchMedia('(hover: hover)').matches) return;
  $$('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const box = card.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width - 0.5;
      const y = (e.clientY - box.top) / box.height - 0.5;
      card.style.setProperty('--ry', (x * 7).toFixed(2) + 'deg');
      card.style.setProperty('--rx', (-y * 7).toFixed(2) + 'deg');
    });
    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
}

function initProjectFilters() {
  $('#projectFilters').addEventListener('click', event => {
    const btn = event.target.closest('.pill');
    if (!btn) return;
    $$('.pill', $('#projectFilters')).forEach(p => {
      const on = p === btn;
      p.classList.toggle('is-active', on);
      p.setAttribute('aria-pressed', String(on));
    });
    renderProjects(btn.dataset.filter);
  });
}

/* ---------- CERTIFICATES ---------- */
function renderCertificates() {
  $('#certGrid').innerHTML = CERTIFICATES.map((c, i) => `
    <article class="card cert-card reveal" style="--d:${(i % 3) * 90}ms">
      <div class="cert-seal"><span class="seal-icon" aria-hidden="true">${c.icon}</span><span class="seal-text">Certificate of Completion</span></div>
      <h3>${esc(c.title)}</h3>
      <p class="cert-org">${esc(c.org)} <span class="badge-sample">Placeholder</span></p>
      <p class="cert-date">${esc(c.date)}</p>
      <button type="button" class="btn btn-outline btn-sm" data-preview="certificate" data-index="${i}">View Certificate</button>
    </article>`).join('');
  observeReveals();
}

/* ---------- ACTIVITIES TIMELINE ---------- */
function renderActivities() {
  $('#activityTimeline').innerHTML = ACTIVITIES.map(a => `
    <li class="timeline-item reveal">
      <span class="timeline-dot" aria-hidden="true"></span>
      <div class="card timeline-card">
        <span class="timeline-date">${esc(a.date)} <span class="tag-type">${esc(a.type)}</span> <span class="badge-sample">Sample</span></span>
        <h4>${a.icon} ${esc(a.title)}</h4>
        <p>${esc(a.text)}</p>
      </div>
    </li>`).join('');
  observeReveals();
}


/* =====================================================
   5. FEATURES
   ===================================================== */

/* ---------- Links from CONFIG (GitHub, LinkedIn, email, resume) ---------- */
function applyConfigLinks() {
  $$('a[data-link="github"]').forEach(a => { a.href = CONFIG.github; });
  $$('a[data-link="linkedin"]').forEach(a => { a.href = CONFIG.linkedin; });
  $$('a[data-link="linkedin"]:not([aria-label]), a[data-link="github"]:not([aria-label])').forEach(a => {
    a.textContent = CONFIG[a.dataset.link].replace(/^https?:\/\/(www\.)?/, '');
  });
  $$('[data-email]').forEach(a => { a.href = 'mailto:' + CONFIG.email; });
  $$('[data-email-text]').forEach(s => { s.textContent = CONFIG.email; });

  const resumeBtn = $('#resumeBtn');
  if (CONFIG.resume) {
    resumeBtn.href = CONFIG.resume;
    resumeBtn.setAttribute('download', '');
  }
}

/* One click listener that handles: placeholder links, missing buttons, resume button, preview buttons */
function initClickActions() {
  document.addEventListener('click', event => {
    // 1. Buttons whose link has not been added yet
    const missing = event.target.closest('[data-missing]');
    if (missing) { showToast(missing.dataset.missing); return; }

    // 2. GitHub / LinkedIn links that still contain placeholder text
    const social = event.target.closest('a[data-link]');
    if (social && isPlaceholder(social.href)) {
      event.preventDefault();
      showToast('Replace the placeholder ' + social.dataset.link + ' link in CONFIG at the top of js/script.js.');
      return;
    }

    // 3. Email link with placeholder address
    const mail = event.target.closest('a[data-email]');
    if (mail && isPlaceholder(CONFIG.email)) {
      event.preventDefault();
      showToast('Replace the placeholder email in CONFIG at the top of js/script.js.');
      return;
    }

    // 4. Resume button
    const resume = event.target.closest('#resumeBtn');
    if (resume && !CONFIG.resume) {
      event.preventDefault();
      showToast('Add your resume PDF to an "assets" folder and set CONFIG.resume in js/script.js.');
      return;
    }

    // 5. Preview buttons (certificates and achievement proof)
    const preview = event.target.closest('[data-preview]');
    if (preview) {
      const item = preview.dataset.preview === 'certificate' ? CERTIFICATES[preview.dataset.index] : ACHIEVEMENTS[preview.dataset.index];
      if (preview.dataset.preview === 'certificate') {
        openPreview({ title: item.title, meta: `${item.org} · ${item.date}`, image: item.image, link: item.link, label: 'Certificate image placeholder' });
      } else {
        openPreview({ title: item.title, meta: item.date, image: item.image, link: item.link, label: 'Proof / certificate image placeholder' });
      }
    }
  });
}

/* ---------- Preview window (modal) ---------- */
function openPreview({ title, meta, image, link, label }) {
  const modal = $('#previewModal');
  const media = $('#modalMedia');
  const placeholder = () => `<div class="proof-placeholder"><span class="big-emoji" aria-hidden="true">🖼️</span><strong>${esc(label)}</strong><small>Add your image path in js/script.js (the "image" field).</small></div>`;

  media.innerHTML = '';
  if (image) {
    const img = new Image();
    img.alt = title + ': certificate or proof image';
    img.onerror = () => { media.innerHTML = placeholder(); };
    img.src = image;
    media.appendChild(img);
  } else {
    media.innerHTML = placeholder();
  }

  $('#modalTitle').textContent = title;
  $('#modalMeta').textContent = meta;
  $('#modalActions').innerHTML = link
    ? `<a class="btn btn-primary btn-sm" href="${esc(link)}" target="_blank" rel="noopener noreferrer">Open link ↗</a>` : '';

  document.body.classList.add('modal-open');
  if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
}

function initModal() {
  const modal = $('#previewModal');
  const closeModal = () => { if (typeof modal.close === 'function') modal.close(); else modal.removeAttribute('open'); document.body.classList.remove('modal-open'); };
  $('#modalClose').addEventListener('click', closeModal);
  // Clicking the dark area outside the box closes it
  modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  // Pressing Esc closes the dialog natively; keep the page scroll in sync
  modal.addEventListener('close', () => document.body.classList.remove('modal-open'));
}

/* ---------- Navigation: hamburger, smooth scroll, active link ---------- */
function initNavigation() {
  const navbar = $('#navbar');
  const menuBtn = $('#menuToggle');
  const navLinks = $('#navLinks');
  const backToTop = $('#backToTop');

  const setMenu = open => {
    navLinks.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Smooth scrolling for every link that starts with #
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.getAttribute('href') === '#') return;
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    setMenu(false);
    try { history.replaceState(null, '', link.getAttribute('href')); } catch (e) { /* ignore on some file:// setups */ }
  });

  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' }));

  // Runs while scrolling: shadow on navbar, back-to-top button, active nav link
  const sections = $$('main section[id]');
  const links = $$('.nav-links a');
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 20);
    backToTop.classList.toggle('show', y > 600);

    // Find the last section whose top has passed the navbar
    let current = sections[0];
    sections.forEach(section => { if (section.offsetTop - 140 <= y) current = section; });
    // At the very bottom of the page, highlight the last section
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) current = sections[sections.length - 1];

    const key = current.dataset.nav || current.id;
    links.forEach(a => a.classList.toggle('active', a.dataset.nav === key));
    ticking = false;
  }
  window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  window.addEventListener('resize', () => { if (window.innerWidth > 980) setMenu(false); });
  onScroll();
}

/* ---------- Dark / light theme ---------- */
function initTheme() {
  const root = document.documentElement;
  const btn = $('#themeToggle');
  const meta = $('meta[name="theme-color"]');

  function apply(theme) {
    root.setAttribute('data-theme', theme);
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#1C1C1C' : '#F5F1E8');
  }
  const saved = loadData('malavika-portfolio-theme');
  apply(saved === 'light' ? 'light' : 'dark');

  btn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(next);
    saveData('malavika-portfolio-theme', next);
  });
}

/* ---------- Typing animation in the hero ---------- */
function initTyping() {
  const el = $('#typed');
  const roles = CONFIG.typingRoles;
  if (prefersReducedMotion) { el.textContent = roles[0]; return; }

  let roleIndex = 0, charIndex = 0, deleting = false;
  function tick() {
    const word = roles[roleIndex];
    charIndex += deleting ? -1 : 1;
    el.textContent = word.slice(0, charIndex);

    let delay = deleting ? 45 : 90;
    if (!deleting && charIndex === word.length) { deleting = true; delay = 1600; }       // pause at full word
    else if (deleting && charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 400; }
    setTimeout(tick, delay);
  }
  tick();
}

/* ---------- Contact form validation ---------- */
function initContactForm() {
  const form = $('#contactForm');
  const status = $('#formStatus');

  // One rule per field: returns an error message, or '' if the value is fine
  const rules = {
    name:    v => v.trim().length < 2 ? 'Please enter your name (at least 2 characters).' : '',
    email:   v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Please enter a valid email address, like name@example.com.',
    subject: v => v.trim().length < 3 ? 'Please add a short subject (at least 3 characters).' : '',
    message: v => v.trim().length < 10 ? 'Your message should be at least 10 characters long.' : ''
  };

  function checkField(field) {
    const error = rules[field.name](field.value);
    $('#' + field.id + 'Error').textContent = error;
    field.setAttribute('aria-invalid', error ? 'true' : 'false');
    return !error;
  }

  // Check a field when the visitor leaves it; re-check as they fix it
  $$('input, textarea', form).forEach(field => {
    field.addEventListener('blur', () => checkField(field));
    field.addEventListener('input', () => { if (field.getAttribute('aria-invalid') === 'true') checkField(field); });
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = $$('input, textarea', form);
    const results = fields.map(checkField);          // check every field
    status.className = 'form-status';

    if (results.includes(false)) {
      status.textContent = 'Please fix the highlighted fields.';
      status.classList.add('bad');
      fields[results.indexOf(false)].focus();
      return;
    }

    // There is no server, so we do NOT pretend the message was sent.
    // Instead we open the visitor's email app with the message filled in.
    const data = new FormData(form);
    const body = `${data.get('message')}\n\nFrom: ${data.get('name')} (${data.get('email')})`;
    const mailto = `mailto:${CONFIG.email}?subject=${encodeURIComponent(data.get('subject'))}&body=${encodeURIComponent(body)}`;

    if (isPlaceholder(CONFIG.email)) {
      status.textContent = 'Form looks good. Set your real email in CONFIG (js/script.js) so the message can be addressed to you.';
      status.classList.add('ok');
      return;
    }
    status.textContent = 'Looks good. Opening your email app so you can send the message.';
    status.classList.add('ok');
    window.location.href = mailto;
    form.reset();
  });
}


/* =====================================================
   6. START: run everything
   ===================================================== */
function init() {
  applyConfigLinks();
  initTheme();
  initNavigation();
  initTyping();

  renderSkills();
  initSkillsEditor();

  renderAchievementTiles();
  renderAchievements();
  initAchievementFilters();

  renderProjects();
  initProjectFilters();
  renderCertificates();
  renderActivities();

  initModal();
  initClickActions();
  initContactForm();

  $('#year').textContent = new Date().getFullYear();
  observeReveals();
}

// "defer" already waits for the HTML, but this keeps the code safe if the tag moves
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();

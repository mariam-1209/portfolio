/* ══════════════════════════════════════════════
   Mariam Noorani — Portfolio JavaScript
   Clean, modular, zero-dependency interactions.
   ══════════════════════════════════════════════ */

;(function () {
  'use strict';

  // ── Helpers ──
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  // ══════════════════════════════════════════════
  // FOOTER YEAR
  // ══════════════════════════════════════════════
  $$('#year').forEach(el => { el.textContent = new Date().getFullYear(); });

  // ══════════════════════════════════════════════
  // READING PROGRESS BAR
  // ══════════════════════════════════════════════
  const progressBar = $('#reading-progress-bar');

  function updateReadingProgress() {
    if (!progressBar) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    progressBar.style.width = Math.max(0, Math.min(100, ratio * 100)) + '%';
  }

  if (progressBar) {
    window.addEventListener('scroll', updateReadingProgress, { passive: true });
    updateReadingProgress();
  }

  // ══════════════════════════════════════════════
  // THEME TOGGLE
  // ══════════════════════════════════════════════
  const themeToggle = $('.theme-toggle');
  const savedTheme = (() => {
    try { return localStorage.getItem('saw-theme'); } catch { return null; }
  })();

  if (savedTheme === 'light') document.body.classList.add('light-theme');

  if (themeToggle) {
    const updateThemeLabel = () => {
      const isLight = document.body.classList.contains('light-theme');
      themeToggle.textContent = isLight ? '☼' : '◐';
      themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
      themeToggle.title = isLight ? 'Switch to dark theme' : 'Switch to light theme';
      // Update meta theme-color
      const metaTheme = $('meta[name="theme-color"]');
      if (metaTheme) metaTheme.content = isLight ? '#f4f5f0' : '#0b0d0b';
    };

    updateThemeLabel();
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      try {
        localStorage.setItem('saw-theme', document.body.classList.contains('light-theme') ? 'light' : 'dark');
      } catch { /* ignore */ }
      updateThemeLabel();
    });
  }

  // ══════════════════════════════════════════════
  // PROJECTS HUB — SEARCH, FILTER, SORT
  // ══════════════════════════════════════════════
  const searchInput = $('#project-search');
  const projectTiles = $$('#project-grid .project-tile');
  const filterButtons = $$('.filter-chip');
  let activeFilter = 'all';

  function updateProjects() {
    if (!projectTiles.length) return;
    const query = (searchInput?.value || '').trim().toLowerCase();
    let visible = 0;

    projectTiles.forEach(tile => {
      const matchesCategory = activeFilter === 'all' || tile.dataset.category === activeFilter;
      const haystack = (tile.dataset.search + ' ' + tile.textContent).toLowerCase();
      const matchesQuery = !query || haystack.includes(query);
      const show = matchesCategory && matchesQuery;

      tile.hidden = !show;
      if (show) visible++;
    });

    const count = $('#results-count');
    if (count) count.textContent = visible + ' project' + (visible === 1 ? '' : 's');

    const empty = $('#empty-state');
    if (empty) empty.hidden = visible !== 0;
  }

  if (searchInput) {
    searchInput.addEventListener('input', updateProjects);
  }

  filterButtons.forEach(button =>
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter;
      filterButtons.forEach(item => {
        const isActive = item === button;
        item.classList.toggle('active', isActive);
        item.setAttribute('aria-pressed', String(isActive));
      });
      updateProjects();
    })
  );

  const clearFilters = $('#clear-filters');
  if (clearFilters) {
    clearFilters.addEventListener('click', () => {
      activeFilter = 'all';
      if (searchInput) searchInput.value = '';
      filterButtons.forEach((item, index) => {
        item.classList.toggle('active', index === 0);
        item.setAttribute('aria-pressed', String(index === 0));
      });
      updateProjects();
    });
  }

  // Keyboard shortcuts for search
  document.addEventListener('keydown', event => {
    if (event.key === '/' && searchInput && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      event.preventDefault();
      searchInput.focus();
    }
    if (event.key === 'Escape' && searchInput && document.activeElement === searchInput) {
      searchInput.value = '';
      updateProjects();
      searchInput.blur();
    }
  });

  // Sort control
  const sortSelect = $('#project-sort');
  const projectGrid = $('#project-grid');

  if (sortSelect && projectGrid) {
    const originalOrder = [...projectGrid.querySelectorAll('.project-tile')];

    sortSelect.addEventListener('change', () => {
      const mode = sortSelect.value;
      const ordered = [...originalOrder];

      if (mode === 'az') {
        ordered.sort((a, b) => {
          const aTitle = $('h2', a)?.textContent || '';
          const bTitle = $('h2', b)?.textContent || '';
          return aTitle.localeCompare(bTitle);
        });
      } else if (mode === 'category') {
        ordered.sort((a, b) => {
          const catCmp = (a.dataset.category || '').localeCompare(b.dataset.category || '');
          if (catCmp !== 0) return catCmp;
          const aTitle = $('h2', a)?.textContent || '';
          const bTitle = $('h2', b)?.textContent || '';
          return aTitle.localeCompare(bTitle);
        });
      }

      ordered.forEach(tile => projectGrid.appendChild(tile));
    });
  }

  // ══════════════════════════════════════════════
  // PROJECT DETAIL PAGE
  // ══════════════════════════════════════════════
  const projects = {
  "farmiq": {
    "title": "FarmIQ",
    "category": "AI / AGRICULTURE",
    "summary": "A multi-agent app that helps farmers assess plant disease from leaf images and ask follow-up questions by voice.",
    "about": "A multi-agent app that helps farmers assess plant disease from leaf images and ask follow-up questions by voice.",
    "tags": [
      "React",
      "Flask",
      "LangGraph",
      "Supabase"
    ],
    "features": [
      "Voice interaction in Kannada, Hindi, and English",
      "Leaf-image analysis and follow-up guidance",
      "Supabase storage and Google sign-in"
    ],
    "repo": "https://github.com/mariam-1209/farmiq",
    "live": "https://farmiq-mu.vercel.app",
    "screenshots": [
      {
        "src": "assets/project-screenshots/farmiq/landing.webp",
        "alt": "FarmIQ · Landing page",
        "caption": "Landing page"
      },
      {
        "src": "assets/project-screenshots/farmiq/dashboard.webp",
        "alt": "FarmIQ · Dashboard",
        "caption": "Dashboard"
      },
      {
        "src": "assets/project-screenshots/farmiq/result.webp",
        "alt": "FarmIQ · Plant assessment",
        "caption": "Plant assessment"
      },
      {
        "src": "assets/project-screenshots/farmiq/voice1.webp",
        "alt": "FarmIQ · Voice input",
        "caption": "Voice input"
      },
      {
        "src": "assets/project-screenshots/farmiq/voice2.webp",
        "alt": "FarmIQ · Voice interaction",
        "caption": "Voice interaction"
      }
    ]
  },
  "spectrumcare": {
    "title": "SpectrumCare",
    "category": "AI / HEALTH",
    "summary": "A developmental-risk screening prototype with questionnaire-based assessments and milestone activities.",
    "about": "A developmental-risk screening prototype with questionnaire-based assessments and milestone activities.",
    "tags": [
      "Node.js",
      "Flask",
      "SQLite",
      "Prisma",
      "SHAP"
    ],
    "features": [
      "M-CHAT-R questionnaire workflow",
      "Risk predictions with feature explanations",
      "PDF report generation and milestone activities"
    ],
    "repo": "https://github.com/mariam-1209/spectrumcare",
    "live": "https://spectrumcare.onrender.com",
    "screenshots": []
  },
  "rag": {
    "title": "Intelligent Document Q&A",
    "category": "AI / DOCUMENTS",
    "summary": "A retrieval-augmented research assistant for asking questions about uploaded documents and following the sources.",
    "about": "A retrieval-augmented research assistant for asking questions about uploaded documents and following the sources.",
    "tags": [
      "Python",
      "LangChain",
      "FAISS",
      "Streamlit"
    ],
    "features": [
      "Document ingestion and semantic retrieval",
      "Conversational follow-up questions",
      "Source-grounded responses via Groq Llama 3.3"
    ],
    "repo": "https://github.com/mariam-1209/rag-research-assistant",
    "live": "https://rag-research-mariamnoorani.streamlit.app/",
    "screenshots": [
      {
        "src": "assets/project-screenshots/rag/homepage.webp",
        "alt": "Intelligent Document Q&A · Document upload",
        "caption": "Document upload"
      },
      {
        "src": "assets/project-screenshots/rag/example.webp",
        "alt": "Intelligent Document Q&A · Document Q&A",
        "caption": "Document Q&A"
      }
    ]
  },
  "text-to-sql": {
    "title": "Text-to-SQL",
    "category": "AI / DATA",
    "summary": "Ask a question in plain English and get the generated SQL, a result table, and a chart.",
    "about": "Ask a question in plain English and get the generated SQL, a result table, and a chart.",
    "tags": [
      "Python",
      "Streamlit",
      "Gemini",
      "SQLite"
    ],
    "features": [
      "Chinook sample database and CSV uploads",
      "Read-only query workflow",
      "Retry and repair with query attempts shown in the interface"
    ],
    "repo": "https://github.com/mariam-1209/text-to-sql",
    "live": "https://text-to-sql-mariam.streamlit.app",
    "screenshots": [
      {
        "src": "assets/project-screenshots/text-to-sql/screenshot-chinook.webp",
        "alt": "Text-to-SQL · Chinook database query",
        "caption": "Chinook database query"
      },
      {
        "src": "assets/project-screenshots/text-to-sql/screenshot-csv.webp",
        "alt": "Text-to-SQL · Querying CSV uploads",
        "caption": "Querying CSV uploads"
      }
    ]
  },
  "linux-monitor": {
    "title": "Linux Resource Monitor",
    "category": "SYSTEMS / LINUX",
    "summary": "A browser-based Linux dashboard for live resource usage and running processes.",
    "about": "A browser-based Linux dashboard for live resource usage and running processes.",
    "tags": [
      "C",
      "C++17",
      "POSIX",
      "JavaScript"
    ],
    "features": [
      "CPU, memory, swap, disk, and uptime metrics",
      "Process list ordered by memory usage",
      "Local HTTP and JSON interface"
    ],
    "repo": "https://github.com/mariam-1209/LinuxMonitor",
    "screenshots": [
      {
        "src": "assets/project-screenshots/linux-monitor/dashboard.webp",
        "alt": "Linux Resource Monitor · Resource dashboard",
        "caption": "Resource dashboard"
      },
      {
        "src": "assets/project-screenshots/linux-monitor/processes.webp",
        "alt": "Linux Resource Monitor · Process monitor",
        "caption": "Process monitor"
      }
    ]
  },
  "aloha": {
    "title": "Aloha",
    "category": "WEB / SUSTAINABILITY",
    "summary": "A QR-based waste management project described in Mariam’s earlier portfolio.",
    "about": "A QR-based waste management project described in Mariam’s earlier portfolio.",
    "tags": [
      "Django",
      "React"
    ],
    "features": [
      "QR-based waste management workflow"
    ],
    "screenshots": []
  },
  "portfolio": {
    "title": "Earlier Portfolio",
    "category": "PERSONAL / WEB",
    "summary": "Mariam’s earlier single-page portfolio with sections for projects, skills, education, and contact.",
    "about": "Mariam’s earlier single-page portfolio with sections for projects, skills, education, and contact.",
    "tags": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "features": [
      "Single-page project and skills presentation",
      "Education and contact sections"
    ],
    "repo": "https://github.com/mariam-1209/project",
    "screenshots": []
  }
};
  const projectOrder = Object.keys(projects);

  function safeLink(label, url, className) {
    const anchor = document.createElement('a');
    anchor.className = className || 'button button-outline';
    anchor.href = url;
    anchor.textContent = label;
    if (url.startsWith('http')) {
      anchor.target = '_blank';
      anchor.rel = 'noreferrer';
    }
    return anchor;
  }

  function projectPreview(link, project, thumbnail = project.screenshots?.[0]?.src) {
    link.dataset.previewTitle = project.title;
    link.dataset.previewDescription = project.summary;
    link.dataset.previewType = project.category;
    link.dataset.previewSource = project.repo || (project.privateRepo ? 'Private repository' : 'No repository linked');
    if (thumbnail) link.dataset.previewImage = thumbnail;
  }

  function renderProjectDetail() {
    const titleNode = $('#detail-title');
    if (!titleNode) return;

    const id = new URLSearchParams(location.search).get('id') || projectOrder[0];
    const project = projects[id] || projects[projectOrder[0]];

    // Set page title
    document.title = project.title + ' — Mariam Noorani';

    // Breadcrumb
    const crumb = $('#detail-crumb');
    if (crumb) crumb.textContent = project.title;

    // Category, title, summary
    const category = $('#detail-category');
    if (category) category.textContent = project.category;
    titleNode.textContent = project.title;

    const summary = $('#detail-summary');
    if (summary) summary.textContent = project.summary;

    // About text
    const about = $('#detail-about');
    if (about) about.textContent = project.about;

    // Tags
    const tags = $('#detail-tags');
    if (tags) {
      project.tags.forEach(tag => {
        const span = document.createElement('span');
        span.textContent = tag;
        tags.appendChild(span);
      });
    }

    // Features
    const features = $('#detail-features');
    if (features) {
      project.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        features.appendChild(li);
      });
    }

    // Technical details section
    const techSection = $('#detail-tech-section');
    const techContent = $('#detail-tech');
    if (techSection && techContent && project.techDetails) {
      techSection.hidden = false;
      const p = document.createElement('p');
      p.textContent = project.techDetails;
      techContent.appendChild(p);
    }

    const gallery = $('#detail-gallery-section');
    const screenshots = project.screenshots || [];
    if (gallery && screenshots.length) {
      const fullSize = $('.gallery-full-size', gallery);
      const image = $('img', fullSize);
      const caption = $('.gallery-caption', gallery);
      const picker = $('.gallery-picker', gallery);
      let selected = 0;

      function selectScreenshot(index) {
        selected = index;
        const shot = screenshots[index];
        fullSize.href = shot.src;
        fullSize.setAttribute('aria-label', 'Open full-size screenshot: ' + shot.caption);
        image.src = shot.src;
        image.alt = shot.alt;
        caption.textContent = shot.caption;
        Array.from(picker.children).forEach((item, position) => {
          item.setAttribute('aria-pressed', String(position === index));
        });
      }

      screenshots.forEach((shot, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-label', shot.caption);
        const thumb = document.createElement('img');
        thumb.src = shot.src;
        thumb.alt = '';
        thumb.loading = 'lazy';
        button.appendChild(thumb);
        button.addEventListener('click', () => selectScreenshot(index));
        picker.appendChild(button);
      });

      $('.gallery-prev', gallery).addEventListener('click', () => {
        selectScreenshot((selected - 1 + screenshots.length) % screenshots.length);
      });
      $('.gallery-next', gallery).addEventListener('click', () => {
        selectScreenshot((selected + 1) % screenshots.length);
      });
      $('.gallery-controls', gallery).hidden = screenshots.length < 2;
      picker.hidden = screenshots.length < 2;
      selectScreenshot(0);
      gallery.hidden = false;
    }

    // Action buttons
    const actions = $('#detail-actions');
    if (actions) {
      if (project.live) actions.appendChild(safeLink('Live demo', project.live, 'button button-primary'));
      actions.appendChild(safeLink('All projects', 'projects.html', 'button button-primary'));

      if (project.repo) {
        const source = safeLink('View on GitHub', project.repo, 'button button-outline');
        projectPreview(source, project);
        actions.appendChild(source);
      }

      if (project.privateRepo) {
        const privateNote = document.createElement('span');
        privateNote.className = 'private-repo-note';
        privateNote.textContent = '⌑ Source code · Private repository';
        actions.appendChild(privateNote);
      }
    }

    // Next project suggestion
    const nextSection = $('.next-project');
    if (nextSection) {
      const currentIndex = projectOrder.indexOf(id);
      const nextIndex = (currentIndex + 1) % projectOrder.length;
      const nextId = projectOrder[nextIndex];
      const nextProject = projects[nextId];

      if (nextProject) {
        const heading = $('h2', nextSection);
        if (heading) heading.textContent = 'Next: ' + nextProject.title;

        const link = $('a', nextSection);
        if (link) {
          link.href = 'project.html?id=' + nextId;
          link.textContent = 'View project';
          projectPreview(link, nextProject);
        }
      }
    }
  }

  renderProjectDetail();

  $$('.project-tile').forEach(tile => {
    const visual = $('.tile-visual', tile);
    const project = projects[new URL(visual.href).searchParams.get('id')];
    if (!project) return;
    projectPreview(visual, project, $('img', visual)?.getAttribute('src'));
    if (project.repo) {
      const link = safeLink('GitHub', project.repo, 'project-repo');
      link.setAttribute('aria-label', 'GitHub repository for ' + project.title);
      tile.appendChild(link);
    }
  });

  // ══════════════════════════════════════════════
  // COMMAND PALETTE (Quick Navigation)
  // ══════════════════════════════════════════════
  const overlay = $('#command-overlay');
  const commandInput = $('#command-input');
  const commandResults = $('#command-results');

  const quickLinks = [
    { label: 'Home', hint: 'Page', href: 'index.html' },
    { label: 'About me', hint: 'Section', href: 'index.html#about' },
    { label: 'Skills & toolkit', hint: 'Section', href: 'index.html#skills' },
    { label: 'Projects on home page', hint: 'Section', href: 'index.html#featured' },
    { label: 'Education & leadership', hint: 'Section', href: 'index.html#experience' },
    { label: 'Contact', hint: 'Section', href: 'index.html#contact' },
    { label: 'Projects Hub', hint: 'Page', href: 'projects.html' },
    ...projectOrder.map(id => ({ label: projects[id].title, hint: 'Project', href: 'project.html?id=' + id })),
    { label: 'Résumé', hint: 'Page', href: 'resume.html' }
  ];

  let selectedQuickLink = 0;

  function renderQuickLinks() {
    if (!commandResults || !commandInput) return;
    const q = commandInput.value.trim().toLowerCase();
    const filtered = quickLinks.filter(item =>
      (item.label + ' ' + item.hint).toLowerCase().includes(q)
    );

    selectedQuickLink = Math.min(selectedQuickLink, Math.max(0, filtered.length - 1));
    commandResults.innerHTML = '';

    filtered.forEach((item, index) => {
      const button = document.createElement('button');
      button.className = 'command-result' + (index === selectedQuickLink ? ' selected' : '');
      button.type = 'button';

      const label = document.createElement('span');
      label.textContent = item.label;

      const hint = document.createElement('small');
      hint.textContent = item.hint;

      button.append(label, hint);
      button.addEventListener('mouseenter', () => {
        selectedQuickLink = index;
        $$('.command-result', commandResults).forEach((el, i) =>
          el.classList.toggle('selected', i === index)
        );
      });
      button.addEventListener('click', () => {
        closePalette();
        location.href = item.href;
      });
      commandResults.appendChild(button);
    });

    if (!filtered.length) {
      const empty = document.createElement('p');
      empty.className = 'command-hint';
      empty.textContent = 'No matching destination. Try "projects", "skills", or "contact".';
      commandResults.appendChild(empty);
    }
  }

  function openPalette() {
    if (!overlay || !commandInput) return;
    overlay.hidden = false;
    commandInput.value = '';
    selectedQuickLink = 0;
    renderQuickLinks();
    commandInput.focus();
    document.body.style.overflow = 'hidden';
  }

  function closePalette() {
    if (!overlay) return;
    overlay.hidden = true;
    document.body.style.overflow = '';
  }

  const commandTrigger = $('.command-trigger');
  if (commandTrigger) {
    commandTrigger.addEventListener('click', openPalette);
  }

  if (commandInput) {
    commandInput.addEventListener('input', () => {
      selectedQuickLink = 0;
      renderQuickLinks();
    });
  }

  if (overlay) {
    // Click backdrop to close
    overlay.addEventListener('click', event => {
      if (event.target === overlay) closePalette();
    });

    // Keyboard navigation in palette
    if (commandInput) {
      commandInput.addEventListener('keydown', event => {
        const q = commandInput.value.trim().toLowerCase();
        const filtered = quickLinks.filter(item =>
          (item.label + ' ' + item.hint).toLowerCase().includes(q)
        );

        if (event.key === 'ArrowDown') {
          event.preventDefault();
          selectedQuickLink = Math.min(selectedQuickLink + 1, filtered.length - 1);
          renderQuickLinks();
        }
        if (event.key === 'ArrowUp') {
          event.preventDefault();
          selectedQuickLink = Math.max(selectedQuickLink - 1, 0);
          renderQuickLinks();
        }
        if (event.key === 'Enter' && filtered[selectedQuickLink]) {
          closePalette();
          location.href = filtered[selectedQuickLink].href;
        }
        if (event.key === 'Escape') closePalette();
      });
    }
  }

  // Global keyboard shortcut
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openPalette();
    }
    if (event.key === 'Escape') closePalette();
  });

  // ══════════════════════════════════════════════
  // SMOOTH HEADER SCROLL BEHAVIOR
  // ══════════════════════════════════════════════
  const header = $('.site-header');
  let lastScrollY = 0;

  if (header) {
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 100) {
        header.style.borderBottomColor = currentScrollY > lastScrollY
          ? 'transparent'
          : 'var(--line)';
      } else {
        header.style.borderBottomColor = 'var(--line)';
      }

      lastScrollY = currentScrollY;
    }, { passive: true });
  }
})();

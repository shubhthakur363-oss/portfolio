/**
 * Main Application Logic
 * Shubh Thakur - Portfolio Website
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // Check if data is loaded
  const data = window.PORTFOLIO_DATA || {};

  // -------------------------------------------------------------
  // 1. Navigation & Header Scroll State
  // -------------------------------------------------------------
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinksList = document.getElementById('nav-links');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function handleNavbarScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  // Mobile Menu Toggle
  if (mobileToggle && navLinksList) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', !isExpanded);
      mobileToggle.classList.toggle('active');
      navLinksList.classList.toggle('open');
      document.body.classList.toggle('nav-open', !isExpanded);
    });

    // Close menu when clicking any nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.classList.remove('active');
        navLinksList.classList.remove('open');
        document.body.classList.remove('nav-open');
      });
    });
  }

  // Active Section ScrollSpy
  function updateActiveNavLink() {
    const scrollY = window.scrollY;
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');
      const targetNavLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => link.classList.remove('active'));
        if (targetNavLink) targetNavLink.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });
  updateActiveNavLink();

  // -------------------------------------------------------------
  // 2. Render Problem Solving / LeetCode Stats
  // -------------------------------------------------------------
  function renderLeetCodeStats() {
    const psData = data.problemSolving;
    if (!psData) return;

    const totalEl = document.getElementById('stat-total-solved');
    const pyEl = document.getElementById('stat-py-solved');
    const javaEl = document.getElementById('stat-java-solved');
    const pyBar = document.getElementById('bar-py-progress');
    const javaBar = document.getElementById('bar-java-progress');
    const skillsContainer = document.getElementById('dsa-skills-tags');

    if (totalEl) totalEl.textContent = psData.totalDisplay || psData.totalSolved;
    if (pyEl) pyEl.textContent = psData.breakdown.find(b => b.language === 'Python')?.count || 22;
    if (javaEl) javaEl.textContent = psData.breakdown.find(b => b.language === 'Java')?.count || 11;

    // Animate progress bar widths when in view
    if (pyBar) pyBar.style.width = `${psData.breakdown.find(b => b.language === 'Python')?.percentage || 67}%`;
    if (javaBar) javaBar.style.width = `${psData.breakdown.find(b => b.language === 'Java')?.percentage || 33}%`;

    // Render LeetCode Skill Chips
    if (skillsContainer && psData.skillsTags) {
      skillsContainer.innerHTML = psData.skillsTags.map(skill => `
        <span class="dsa-tag">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          ${escapeHtml(skill)}
        </span>
      `).join('');
    }
  }

  // -------------------------------------------------------------
  // 3. Render Skills Category Matrix
  // -------------------------------------------------------------
  function renderSkills() {
    const skillsGrid = document.getElementById('skills-grid');
    if (!skillsGrid || !data.skills) return;

    skillsGrid.innerHTML = data.skills.map((cat, idx) => `
      <div class="skill-category-card glass-card reveal-card" data-category="${cat.id}" style="animation-delay: ${idx * 0.1}s">
        <div class="skill-cat-header">
          <div class="skill-icon-wrap">
            ${getCategorySvg(cat.id)}
          </div>
          <h3 class="skill-cat-title">${escapeHtml(cat.category)}</h3>
        </div>
        <div class="skill-items-list">
          ${cat.items.map(item => `
            <div class="skill-badge-item ${item.highlight ? 'skill-highlight' : ''}">
              <div class="skill-item-info">
                <span class="skill-name">${escapeHtml(item.name)}</span>
                <span class="skill-level">${escapeHtml(item.level)}</span>
              </div>
              ${item.highlight ? '<span class="skill-core-tag">Core Focus</span>' : ''}
            </div>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  // -------------------------------------------------------------
  // 4. Render Currently Learning Cards
  // -------------------------------------------------------------
  function renderLearning() {
    const learningGrid = document.getElementById('learning-grid');
    if (!learningGrid || !data.currentlyLearning) return;

    learningGrid.innerHTML = data.currentlyLearning.map((item, idx) => `
      <div class="learning-card glass-card reveal-card" style="animation-delay: ${idx * 0.08}s">
        <div class="learning-header">
          <span class="learning-badge">
            <span class="pulse-dot"></span> In Progress
          </span>
          <span class="learning-cat-label">${escapeHtml(item.category)}</span>
        </div>
        <h3 class="learning-title">${escapeHtml(item.title)}</h3>
        <p class="learning-focus">${escapeHtml(item.focus)}</p>
      </div>
    `).join('');
  }

  // -------------------------------------------------------------
  // 5. Render Projects Showcase
  // -------------------------------------------------------------
  function renderProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    if (!projectsGrid || !data.projects) return;

    projectsGrid.innerHTML = data.projects.map((proj, idx) => {
      const isLive = proj.isLive;
      return `
        <div class="project-card glass-card ${isLive ? 'project-real' : 'project-placeholder'} reveal-card" style="animation-delay: ${idx * 0.12}s">
          <div class="project-top-row">
            <span class="project-type-pill ${isLive ? 'pill-active' : 'pill-upcoming'}">
              ${isLive ? '<span class="pulse-dot pulse-blue"></span> Active Project' : '<span class="clock-icon">⏳</span> Coming Soon'}
            </span>
            <span class="project-status-text">${escapeHtml(proj.status)}</span>
          </div>

          <div class="project-body">
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
            <p class="project-tagline">${escapeHtml(proj.tagline)}</p>
            <p class="project-desc">${escapeHtml(proj.description)}</p>

            <div class="project-tags">
              ${proj.tags.map(t => `<span class="proj-tag">${escapeHtml(t)}</span>`).join('')}
            </div>
          </div>

          <div class="project-footer">
            ${isLive ? `
              <a href="${escapeHtml(proj.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                View on GitHub
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            ` : `
              <div class="placeholder-notice">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                In Active Planning &amp; Development
              </div>
            `}
          </div>
        </div>
      `;
    }).join('');
  }

  // -------------------------------------------------------------
  // 6. Render Education Timeline
  // -------------------------------------------------------------
  function renderEducation() {
    const eduTimeline = document.getElementById('education-timeline');
    if (!eduTimeline || !data.education) return;

    eduTimeline.innerHTML = data.education.map(edu => `
      <div class="timeline-item reveal-card">
        <div class="timeline-dot-wrapper">
          <div class="timeline-dot"></div>
          <div class="timeline-line"></div>
        </div>
        <div class="timeline-content glass-card">
          <div class="timeline-top">
            <div class="timeline-badge-group">
              <span class="edu-term-badge">${escapeHtml(edu.timeline)}</span>
              <span class="edu-expected-badge">Expected: <span class="placeholder-highlight">${escapeHtml(edu.expectedGraduation)}</span></span>
            </div>
          </div>
          <h3 class="edu-degree">${escapeHtml(edu.degree)}</h3>
          <div class="edu-institution">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
            <span class="placeholder-highlight">${escapeHtml(edu.institution)}</span>
          </div>
          <p class="edu-desc">${escapeHtml(edu.description)}</p>
          <div class="edu-coursework-title">Relevant Core Coursework:</div>
          <div class="coursework-chips">
            ${edu.coursework.map(c => `<span class="course-chip">${escapeHtml(c)}</span>`).join('')}
          </div>
        </div>
      </div>
    `).join('');
  }

  // -------------------------------------------------------------
  // 7. Render Certifications / Achievements Placeholders
  // -------------------------------------------------------------
  function renderCertifications() {
    const certGrid = document.getElementById('cert-grid');
    if (!certGrid || !data.certifications) return;

    certGrid.innerHTML = data.certifications.map((item, idx) => `
      <div class="cert-card glass-card reveal-card" style="animation-delay: ${idx * 0.1}s">
        <div class="cert-header">
          <span class="cert-type-tag">${escapeHtml(item.type)}</span>
          <span class="cert-year">${escapeHtml(item.year)}</span>
        </div>
        <h4 class="cert-title placeholder-highlight">${escapeHtml(item.title)}</h4>
        <div class="cert-issuer">${escapeHtml(item.issuer)}</div>
        <p class="cert-desc">${escapeHtml(item.description)}</p>
      </div>
    `).join('');
  }

  // -------------------------------------------------------------
  // 8. Interactive Hero Code Preview (Java / Python Switcher)
  // -------------------------------------------------------------
  const codeSnippets = {
    java: `public class ShubhThakur {
    public static void main(String[] args) {
        String name = "Shubh Thakur";
        String track = "B.Tech CSE (AI/ML) - 3rd Sem";
        
        String[] coreSkills = {
            "Java & DSA", "Python", 
            "Machine Learning", "OOP", "DBMS"
        };
        
        int leetCodeSolved = 33;
        boolean openForInternships = true;
        
        System.out.println("Building strong software & AI foundations.");
    }
}`,
    python: `class ShubhThakur:
    def __init__(self):
        self.name = "Shubh Thakur"
        self.role = "CSE (AI/ML) Student"
        self.semester = 3
        self.focus_areas = [
            "Artificial Intelligence",
            "Machine Learning (NumPy, Scikit-learn)",
            "Data Structures & Algorithms"
        ]
        self.leetcode_solved = 33
        self.is_learning_continuously = True

    def build_future(self):
        return "Transforming ideas into intelligent solutions."`
  };

  const codeDisplay = document.getElementById('hero-code-content');
  const codeTabJava = document.getElementById('code-tab-java');
  const codeTabPython = document.getElementById('code-tab-python');
  const codeFileLabel = document.getElementById('code-file-label');

  function updateHeroCode(lang) {
    if (!codeDisplay) return;
    codeDisplay.textContent = codeSnippets[lang] || codeSnippets.java;
    if (codeFileLabel) {
      codeFileLabel.textContent = lang === 'java' ? 'ShubhThakur.java' : 'profile.py';
    }
  }

  if (codeTabJava && codeTabPython) {
    codeTabJava.addEventListener('click', () => {
      codeTabJava.classList.add('active');
      codeTabPython.classList.remove('active');
      updateHeroCode('java');
    });

    codeTabPython.addEventListener('click', () => {
      codeTabPython.classList.add('active');
      codeTabJava.classList.remove('active');
      updateHeroCode('python');
    });
  }

  // -------------------------------------------------------------
  // 9. Email Copy & Toast Notification
  // -------------------------------------------------------------
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const toastNotification = document.getElementById('toast');

  function showToast(message) {
    if (!toastNotification) return;
    toastNotification.querySelector('.toast-msg').textContent = message;
    toastNotification.classList.add('show');
    setTimeout(() => {
      toastNotification.classList.remove('show');
    }, 3200);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const emailValue = data.profile?.email || "[Add Email]";
      if (emailValue.includes('[Add Email]')) {
        showToast('Email is currently set to placeholder [Add Email]. You can customize it in js/portfolio-data.js!');
        return;
      }
      navigator.clipboard.writeText(emailValue)
        .then(() => showToast('Email copied to clipboard!'))
        .catch(() => showToast(`Email: ${emailValue}`));
    });
  }

  // -------------------------------------------------------------
  // 10. Interactive Contact Form (Client Side Validation)
  // -------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success-state');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('form-name')?.value.trim();
      const email = document.getElementById('form-email')?.value.trim();
      const message = document.getElementById('form-message')?.value.trim();

      if (!name || !email || !message) {
        showToast('Please fill out all fields.');
        return;
      }

      // Simulate sending with nice response
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner"></span> Sending...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        contactForm.reset();
        if (formSuccess) {
          formSuccess.style.display = 'block';
          setTimeout(() => {
            formSuccess.style.display = 'none';
          }, 6000);
        }
        showToast('Message sent! Thank you for reaching out.');
      }, 1000);
    });
  }

  // -------------------------------------------------------------
  // 11. Intersection Observer for Scroll Animations
  // -------------------------------------------------------------
  function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // If it's a counter, animate numbers
          if (entry.target.classList.contains('stat-box')) {
            animateNumberCounter(entry.target);
          }
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.reveal, .reveal-card, .stat-box').forEach(el => {
      observer.observe(el);
    });
  }

  function animateNumberCounter(el) {
    const numberEl = el.querySelector('.stat-number');
    if (!numberEl || numberEl.dataset.animated === 'true') return;
    numberEl.dataset.animated = 'true';
  }

  // Helper: Category SVGs
  function getCategorySvg(categoryId) {
    switch (categoryId) {
      case 'programming':
        return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`;
      case 'aiml':
        return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a8 8 0 0 0-8 8c0 3.36 2.08 6.23 5 7.42V22h6v-4.58c2.92-1.19 5-4.06 5-7.42a8 8 0 0 0-8-8z"/><path d="M9 10h6"/><path d="M12 7v6"/></svg>`;
      case 'cs-core':
        return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`;
      case 'tools':
        return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`;
      default:
        return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>`;
    }
  }

  function escapeHtml(text) {
    if (!text) return '';
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.toString().replace(/[&<>"']/g, m => map[m]);
  }

  // Initialize UI components
  renderLeetCodeStats();
  renderSkills();
  renderProjects();
  renderEducation();
  renderLearning();
  renderCertifications();
  setupScrollAnimations();
  updateHeroCode('java');
});

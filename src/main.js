import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const basePath = '/abhishek-naik-portfolio';

const experienceData = [
  {
    company: 'Coforge',
    logoFile: 'coforge.svg',
    logoColor: '#F2674E',
    clientLogoFile: 'coles.svg',
    period: 'Jul 2024 – Present',
    project: 'Coles Liquor (Australia), E-commerce',
    technologies: ['Java', 'Selenium', 'TestNG', 'Windows AppDriver', 'Azure DevOps', 'SQL/SSMS', 'Jira', 'Extent Reports'],
    achievements: [
      'Led a team of 4 automation engineers to deliver 250+ automated test cases within a year',
      'Built Azure DevOps CI/CD pipeline from scratch with parameterised YAML, cutting 7 hours per regression cycle',
      'Owned requirements end-to-end: direct Australian client interaction, story breakdown, team delegation',
      'Prepared regression reports in Jira and gave release sign-off for every regression cycle',
      'Received Client Choice Award and Pat on the Back Award for delivery and leadership'
    ],
    icon: 'web'
  },
  {
    company: 'Coforge (Parallel)',
    logoFile: 'coforge.svg',
    logoColor: '#F2674E',
    clientLogoFile: 'coles.svg',
    period: 'Parallel engagement',
    project: 'Coles Supermarket (Australia), E-commerce',
    technologies: ['Playwright', 'UI Testing', 'API Testing'],
    achievements: [
      'Contributed UI and API test scripts to the Playwright automation framework',
      'Automated API test scenarios in Playwright to validate backend services and responses'
    ],
    icon: 'code'
  },
  {
    company: 'Deloitte',
    logoFile: 'deloitte.svg',
    logoColor: '#86BBEC',
    clientLogoFile: 'kroger.svg',
    period: 'Jul 2021 – Jun 2024',
    project: 'Kroger Health and Wellness (USA), Healthcare',
    technologies: ['Tosca', 'Karate', 'SQL', 'Azure Data Factory', 'CI/CD', 'GitHub', 'Power BI'],
    achievements: [
      'Converted manual test cases into Tosca automation with reusable generic and business-level modules',
      'Automated API tests with Karate framework and tested stored procedures with SQL',
      'Validated Azure Data Factory pipelines and set up CI/CD for automated desk-agent use cases',
      'Defined functional testing strategy with product owners and ran smoke/regression cycles with failure analysis',
      'Trained and mentored junior engineers on Tosca and automation practices',
      'Received Spot Award and Applause Award'
    ],
    icon: 'health'
  },
  {
    company: 'CGI',
    logoFile: 'cgi.svg',
    logoColor: '#E31937',
    clientLogoFile: null,
    period: 'Nov 2018 – Jul 2021',
    project: 'eVA Virginia (USA), E-procurement',
    technologies: ['Selenium', 'Java', 'Robot Framework', 'GitHub', 'Confluence'],
    achievements: [
      'Sole test engineer for India team owning test requirements, cases, execution and UAT reporting',
      'Contributed to Selenium framework design and built reusable functions in Selenium Java and Robot Framework',
      'Automated manual test cases and ran functional, regression and retesting cycles',
      'Researched AI-based testing tools for the team',
      'Received Director\'s Appreciation Award'
    ],
    icon: 'procurement'
  }
];

const skillLogos = {
  'Java': 'openjdk.svg',
  'Selenium WebDriver': 'selenium.svg',
  'TestNG': null,
  'Tosca': 'tricentis.svg',
  'Playwright': 'playwright.svg',
  'Windows AppDriver': null,
  'Robot Framework': null,
  'REST Assured': null,
  'Postman': 'postman.svg',
  'Karate': 'karate.svg',
  'REST API Testing': null,
  'JSON Validation': null,
  'Schema Validation': null,
  'Azure DevOps': 'azuredevops.svg',
  'YAML Pipelines': null,
  'Jenkins': 'jenkins.svg',
  'GitHub Actions': 'githubactions.svg',
  'Git': 'git.svg',
  'Docker Basics': null,
  'Page Object Model': null,
  'Data-Driven': null,
  'Keyword-Driven': null,
  'Hybrid Framework': null,
  'BDD (Cucumber)': 'cucumber.svg',
  'Shift-Left Testing': null,
  'SQL': null,
  'SSMS': null,
  'Stored Procedure Testing': null,
  'Azure Data Factory': null,
  'Extent Reports': null,
  'Power BI': 'powerbi.svg',
  'Jira': 'jira.svg',
  'Microsoft Azure (AZ-900)': null,
  'Cross-Browser Testing': null,
  'Agile/Scrum': null,
  'Defect Lifecycle': null,
  'Team Leadership': null,
  'Mentoring': null
};

const skillsData = [
  {
    category: 'Test Automation',
    icon: 'test',
    items: ['Java', 'Selenium WebDriver', 'TestNG', 'Tosca', 'Playwright', 'Windows AppDriver', 'Robot Framework']
  },
  {
    category: 'API Testing',
    icon: 'api',
    items: ['REST Assured', 'Postman', 'Karate', 'REST API Testing', 'JSON Validation', 'Schema Validation']
  },
  {
    category: 'CI/CD & DevOps',
    icon: 'cicd',
    items: ['Azure DevOps', 'YAML Pipelines', 'Jenkins', 'GitHub Actions', 'Git', 'Docker Basics']
  },
  {
    category: 'Frameworks & Patterns',
    icon: 'framework',
    items: ['Page Object Model', 'Data-Driven', 'Keyword-Driven', 'Hybrid Framework', 'BDD (Cucumber)', 'Shift-Left Testing']
  },
  {
    category: 'Database & Reporting',
    icon: 'db',
    items: ['SQL', 'SSMS', 'Stored Procedure Testing', 'Azure Data Factory', 'Extent Reports', 'Power BI', 'Jira']
  },
  {
    category: 'Cloud & Tools',
    icon: 'tools',
    items: ['Microsoft Azure (AZ-900)', 'Cross-Browser Testing', 'Agile/Scrum', 'Defect Lifecycle', 'Team Leadership', 'Mentoring']
  }
];

const awardsData = [
  { title: 'Client Choice Award', company: 'Coforge', description: 'For exceptional delivery and leadership on Coles Australia engagement' },
  { title: 'Pat on the Back Award', company: 'Coforge', description: 'Recognized for outstanding team leadership and project delivery' },
  { title: 'Spot Award', company: 'Deloitte', description: 'Awarded for excellence in Tosca automation and team mentoring' },
  { title: 'Applause Award', company: 'Deloitte', description: 'Recognized for API automation with Karate and CI/CD implementation' },
  { title: "Director's Appreciation", company: 'CGI', description: 'Awarded for sole ownership of eVA Virginia testing and framework contributions' }
];

const certificationsData = [
  { name: 'Microsoft Azure Fundamentals', code: 'AZ-900', icon: 'azure' },
  { name: 'Tricentis Tosca Automation Specialist', code: 'AS1', icon: 'tosca' },
  { name: 'Tricentis Tosca Automation Specialist', code: 'AS2', icon: 'tosca' },
  { name: 'Tricentis Tosca Test Case & Data Structure', code: 'TDS1', icon: 'tosca' },
  { name: 'Tricentis Tosca Deep Dive: Beyond Web', code: 'AE1', icon: 'tosca' }
];

class Portfolio {
  constructor() {
    this.basePath = '';
    this.heroScene = null;
    this.heroCamera = null;
    this.heroRenderer = null;
    this.aboutScene = null;
    this.aboutCamera = null;
    this.aboutRenderer = null;
    this.particles = [];
    this.mouse = { x: 0, y: 0 };
    this.targetMouse = { x: 0, y: 0 };
    this.lenis = null;
    this.isLoaded = false;

    this.init();
  }

  async init() {
    this.basePath = window.location.pathname.includes('/abhishek-naik-portfolio/') ? '/abhishek-naik-portfolio' : '';
    this.initLenis();
    this.initCursorGlow();
    this.initNavigation();
    this.initHero3D();
    this.initAbout3D();
    this.populateTimeline();
    this.populateSkills();
    this.populateAwards();
    this.populateCertifications();
    this.initScrollAnimations();
    this.initContactForm();
    this.initFloatingParticles();
    this.initHeroStatsCounter();
    this.handleResize();
    this.animate();

    window.addEventListener('load', () => {
      this.isLoaded = true;
      this.triggerEntranceAnimations();
    });
  }

  initLenis() {
    this.lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false
    });

    this.lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      this.lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  initCursorGlow() {
    const glow = document.getElementById('cursorGlow');
    document.addEventListener('mousemove', (e) => {
      this.targetMouse.x = e.clientX;
      this.targetMouse.y = e.clientY;
      glow.classList.add('active');
    });

    document.addEventListener('mouseleave', () => {
      glow.classList.remove('active');
    });

    const animateGlow = () => {
      this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.15;
      this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.15;
      glow.style.transform = `translate(${this.mouse.x}px, ${this.mouse.y}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateGlow);
    };
    animateGlow();
  }

  initNavigation() {
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    });

    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      navToggle.classList.toggle('active');
    });

    links.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
          this.lenis.scrollTo(target, { offset: -72 });
          links.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
          navLinks.classList.remove('active');
          navToggle.classList.remove('active');
        }
      });
    });

    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          links.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-50% 0px -50% 0px', threshold: 0 });

    sections.forEach(section => observer.observe(section));
  }

  initHero3D() {
    const container = document.getElementById('hero3d');
    if (!container) return;

    this.heroScene = new THREE.Scene();
    this.heroCamera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    this.heroCamera.position.set(0, 0, 5);

    this.heroRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.heroRenderer.setSize(400, 400);
    this.heroRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(this.heroRenderer.domElement);

    const geometry = new THREE.IcosahedronGeometry(1.2, 8);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0xff6b35,
      metalness: 0.3,
      roughness: 0.4,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2,
      transmission: 0.1,
      thickness: 0.5,
      ior: 1.5
    });

    this.heroMesh = new THREE.Mesh(geometry, material);
    this.heroScene.add(this.heroMesh);

    const wireGeometry = new THREE.IcosahedronGeometry(1.22, 8);
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0xd4a5f7,
      wireframe: true,
      transparent: true,
      opacity: 0.3
    });
    this.wireMesh = new THREE.Mesh(wireGeometry, wireMaterial);
    this.heroScene.add(this.wireMesh);

    const ringGeometry = new THREE.TorusGeometry(2, 0.02, 16, 100);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xff6b35,
      transparent: true,
      opacity: 0.5
    });
    this.rings = [];
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(ringGeometry, ringMaterial.clone());
      ring.rotation.x = Math.PI / 2;
      ring.rotation.z = (i * Math.PI) / 6;
      ring.scale.setScalar(1 + i * 0.3);
      this.heroScene.add(ring);
      this.rings.push(ring);
    }

    const particleCount = 500;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const radius = 1.5 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      sizes[i] = Math.random() * 2 + 0.5;

      const color = new THREE.Color();
      color.setHSL(0.05 + Math.random() * 0.1, 1, 0.5 + Math.random() * 0.3);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 1,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending
    });

    this.particlesMesh = new THREE.Points(particleGeometry, particleMaterial);
    this.heroScene.add(this.particlesMesh);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    this.heroScene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xff6b35, 1, 10);
    pointLight1.position.set(3, 3, 3);
    this.heroScene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xd4a5f7, 1, 10);
    pointLight2.position.set(-3, -2, 2);
    this.heroScene.add(pointLight2);
  }

  initAbout3D() {
    const container = document.getElementById('aboutVisual');
    if (!container) return;

    this.aboutScene = new THREE.Scene();
    this.aboutCamera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    this.aboutCamera.position.set(0, 0, 5);

    this.aboutRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.aboutRenderer.setSize(container.clientWidth, container.clientHeight);
    this.aboutRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(this.aboutRenderer.domElement);

    const nodesGeometry = new THREE.BufferGeometry();
    const nodeCount = 80;
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeSizes = new Float32Array(nodeCount);
    const nodeColors = new Float32Array(nodeCount * 3);

    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = 0.8 + Math.random() * 1.2;
      const height = (Math.random() - 0.5) * 2.5;

      nodePositions[i * 3] = Math.cos(angle) * radius;
      nodePositions[i * 3 + 1] = height;
      nodePositions[i * 3 + 2] = Math.sin(angle) * radius;

      nodeSizes[i] = Math.random() * 3 + 1;

      const color = new THREE.Color();
      color.setHSL(0.05 + Math.random() * 0.15, 1, 0.5 + Math.random() * 0.3);
      nodeColors[i * 3] = color.r;
      nodeColors[i * 3 + 1] = color.g;
      nodeColors[i * 3 + 2] = color.b;
    }

    nodesGeometry.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    nodesGeometry.setAttribute('size', new THREE.BufferAttribute(nodeSizes, 1));
    nodesGeometry.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));

    const nodesMaterial = new THREE.PointsMaterial({
      size: 1,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending
    });

    this.nodesMesh = new THREE.Points(nodesGeometry, nodesMaterial);
    this.aboutScene.add(this.nodesMesh);

    const lineGeometry = new THREE.BufferGeometry();
    const linePositions = [];
    const maxDistance = 1.5;

    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dx = nodePositions[i * 3] - nodePositions[j * 3];
        const dy = nodePositions[i * 3 + 1] - nodePositions[j * 3 + 1];
        const dz = nodePositions[i * 3 + 2] - nodePositions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < maxDistance) {
          linePositions.push(nodePositions[i * 3], nodePositions[i * 3 + 1], nodePositions[i * 3 + 2]);
          linePositions.push(nodePositions[j * 3], nodePositions[j * 3 + 1], nodePositions[j * 3 + 2]);
        }
      }
    }

    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xff6b35,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending
    });

    this.linesMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
    this.aboutScene.add(this.linesMesh);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    this.aboutScene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xff6b35, 0.8, 10);
    pointLight.position.set(2, 2, 3);
    this.aboutScene.add(pointLight);
  }

  populateTimeline() {
    const timeline = document.getElementById('timeline');
    if (!timeline) return;

    const icons = {
      web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
      code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
      health: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
      procurement: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M 1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>'
    };

    timeline.innerHTML = experienceData.map((exp, index) => `
      <div class="timeline-item reveal reveal-left" style="transition-delay: ${index * 0.1}s">
        <div class="timeline-marker">
          ${icons[exp.icon] || icons.web}
        </div>
        <div class="timeline-content">
          <div class="timeline-header">
            <div class="timeline-company">
              <div class="company-logo">
                <img src="${this.basePath}/logos/${exp.logoFile}" alt="${exp.company} logo" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                <div class="logo-fallback" style="color: ${exp.logoColor}; border-color: ${exp.logoColor}; display: none;">${exp.company.charAt(0)}</div>
              </div>
              ${exp.clientLogoFile ? `
                <div class="client-logo">
                  <img src="${basePath}/logos/${exp.clientLogoFile}" alt="${exp.clientLogoFile.replace('.svg', '')} logo" loading="lazy" onerror="this.style.display='none';">
                </div>
              ` : ''}
              <div class="company-info">
                <h4>${exp.company}</h4>
                <span>${exp.project}</span>
              </div>
            </div>
            <span class="timeline-period">${exp.period}</span>
          </div>
          <div class="timeline-details">
            ${exp.technologies.map(tech => `<span class="timeline-tag">${tech}</span>`).join('')}
          </div>
          <ul class="timeline-achievements">
            ${exp.achievements.map(a => `<li>${a}</li>`).join('')}
          </ul>
        </div>
      </div>
    `).join('');
  }

  populateSkills() {
    const grid = document.getElementById('skillsGrid');
    if (!grid) return;

    grid.innerHTML = skillsData.map((skill, index) => `
      <div class="skill-category reveal reveal-up" style="transition-delay: ${index * 0.08}s">
        <div class="skill-category-header">
          <div class="skill-category-icon ${skill.icon}">${this.getSkillIcon(skill.icon)}</div>
          <div class="skill-category-info">
            <h3>${skill.category}</h3>
            <span>${skill.items.length} technologies</span>
          </div>
        </div>
        <div class="skill-items">
          ${skill.items.map(item => {
            const logoFile = skillLogos[item];
            if (logoFile) {
              return `<span class="skill-item skill-item-with-logo">
                <img src="${basePath}/logos/${logoFile}" alt="${item}" loading="lazy" class="skill-logo" onerror="this.style.display='none';">
                ${item}
              </span>`;
            }
            return `<span class="skill-item">${item}</span>`;
          }).join('')}
        </div>
      </div>
    `).join('');
  }

  getSkillIcon(type) {
    const icons = {
      test: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
      api: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><rect x="2" y="2" width="20" height="20" rx="2"/><path d="M12 8v8M8 12h8"/></svg>',
      cicd: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
      framework: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
      db: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
      tools: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>'
    };
    return icons[type] || icons.test;
  }

  populateAwards() {
    const carousel = document.getElementById('awardsCarousel');
    if (!carousel) return;

    carousel.innerHTML = `
      <div class="awards-header">
        <h3>Awards & Recognition</h3>
        <span class="award-count">${awardsData.length} Awards</span>
      </div>
      ${awardsData.map((award, index) => `
        <div class="award-card reveal reveal-left" style="transition-delay: ${index * 0.1}s">
          <div class="award-header">
            <div class="award-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            <div class="award-info">
              <h4>${award.title}</h4>
              <span>${award.company}</span>
            </div>
          </div>
          <p>${award.description}</p>
        </div>
      `).join('')}
    `;
  }

  populateCertifications() {
    const grid = document.getElementById('certificationsGrid');
    if (!grid) return;

    grid.innerHTML = certificationsData.map((cert, index) => `
      <div class="cert-card reveal reveal-scale" style="transition-delay: ${index * 0.08}s">
        <div class="cert-icon">
          ${this.getCertIcon(cert.icon)}
        </div>
        <h4>${cert.name}</h4>
        <span>${cert.code}</span>
      </div>
    `).join('');
  }

  getCertIcon(type) {
    const icons = {
      azure: '<svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28"><path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.5L19.5 9 12 13.5 4.5 9 12 4.5zM4.5 13.5l7.5 3.75L12 21l-7.5-3.75zM19.5 9l-7.5 3.75L12 16.5l7.5-3.75z"/></svg>',
      tosca: '<svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>'
    };
    return icons[type] || icons.azure;
  }

  initScrollAnimations() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        onEnter: () => el.classList.add('visible'),
        once: true
      });
    });

    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
      ScrollTrigger.create({
        trigger: item,
        start: 'top 80%',
        onEnter: () => item.classList.add('visible'),
        once: true
      });
    });

    const skillCategories = document.querySelectorAll('.skill-category');
    skillCategories.forEach((cat, index) => {
      ScrollTrigger.create({
        trigger: cat,
        start: 'top 85%',
        onEnter: () => {
          setTimeout(() => cat.classList.add('visible'), index * 80);
        },
        once: true
      });
    });

    document.querySelectorAll('.section-tag').forEach(tag => {
      const before = window.getComputedStyle(tag, '::before');
      gsap.fromTo(tag, {
        '--before-width': '0px'
      }, {
        '--before-width': '36px',
        scrollTrigger: {
          trigger: tag.closest('.section'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1
        },
        ease: 'none'
      });
    });
  }

  initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;

      btn.innerHTML = '<span>Sending...</span><div class="spinner"></div>';
      btn.disabled = true;

      await new Promise(resolve => setTimeout(resolve, 1500));

      btn.innerHTML = '<span>Sent!</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>';
      btn.style.background = 'linear-gradient(135deg, #00d4aa, #00a3e0)';

      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        btn.disabled = false;
        form.reset();
      }, 3000);
    });
  }

  initFloatingParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'floating-particles';
    hero.appendChild(particlesContainer);

    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${Math.random() * 8}s`;
      particle.style.animationDuration = `${8 + Math.random() * 4}s`;
      particlesContainer.appendChild(particle);
    }
  }

  initHeroStatsCounter() {
    const stats = document.querySelectorAll('.stat-number[data-target]');
    let counted = false;

    ScrollTrigger.create({
      trigger: '.hero-stats',
      start: 'top 80%',
      onEnter: () => {
        if (counted) return;
        counted = true;

        stats.forEach(stat => {
          const target = parseInt(stat.dataset.target);
          const duration = 2000;
          const startTime = performance.now();

          const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            stat.textContent = current.toLocaleString();

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
        });
      },
      once: true
    });
  }

  triggerEntranceAnimations() {
    gsap.timeline()
      .from('.hero-badge', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' })
      .from('.title-line', { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1 }, '-=0.4')
      .from('.hero-subtitle', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
      .from('.stat', { y: 30, opacity: 0, duration: 0.6, ease: 'power3.out', stagger: 0.08 }, '-=0.3')
      .from('.hero-actions .btn', { y: 30, opacity: 0, duration: 0.6, ease: 'power3.out', stagger: 0.1 }, '-=0.3')
      .from('.hero-scroll', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.2');
  }

  handleResize() {
    window.addEventListener('resize', () => {
      if (this.aboutRenderer && this.aboutRenderer.domElement.parentElement) {
        const container = this.aboutRenderer.domElement.parentElement;
        this.aboutRenderer.setSize(container.clientWidth, container.clientHeight);
        this.aboutCamera.aspect = container.clientWidth / container.clientHeight;
        this.aboutCamera.updateProjectionMatrix();
      }
    });
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const time = performance.now() * 0.001;

    if (this.heroMesh) {
      this.heroMesh.rotation.x += 0.002;
      this.heroMesh.rotation.y += 0.003;
      this.heroMesh.rotation.z += 0.001;
    }

    if (this.wireMesh) {
      this.wireMesh.rotation.x -= 0.001;
      this.wireMesh.rotation.y -= 0.002;
      this.wireMesh.rotation.z -= 0.0015;
    }

    this.rings.forEach((ring, index) => {
      ring.rotation.z += 0.001 * (index + 1);
      ring.rotation.y += 0.0005 * (index + 1);
    });

    if (this.particlesMesh) {
      this.particlesMesh.rotation.y += 0.0003;
      this.particlesMesh.rotation.x += 0.0002;

      const positions = this.particlesMesh.geometry.attributes.position.array;
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] += Math.sin(time * 2 + i) * 0.0005;
      }
      this.particlesMesh.geometry.attributes.position.needsUpdate = true;
    }

    if (this.nodesMesh) {
      this.nodesMesh.rotation.y += 0.0005;
      this.nodesMesh.rotation.x = Math.sin(time * 0.5) * 0.1;
    }

    if (this.linesMesh) {
      this.linesMesh.rotation.y += 0.0003;
    }

    if (this.heroRenderer) {
      this.heroRenderer.render(this.heroScene, this.heroCamera);
    }

    if (this.aboutRenderer) {
      this.aboutRenderer.render(this.aboutScene, this.aboutCamera);
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new Portfolio();
});

const style = document.createElement('style');
style.textContent = `
  .spinner {
    width: 18px;
    height: 18px;
    border: 2px solid transparent;
    border-top-color: currentColor;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  .nav-toggle.active span:nth-child(1) {
    transform: rotate(45deg) translate(5px, 5px);
  }
  .nav-toggle.active span:nth-child(2) {
    opacity: 0;
  }
  .nav-toggle.active span:nth-child(3) {
    transform: rotate(-45deg) translate(5px, -5px);
  }
`;
document.head.appendChild(style);
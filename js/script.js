/* ==========================================================================
   PHOENIX INNOVATIVE COMPUTER EDUCATION CENTER
   Unified JavaScript — Courses, Internships, Services, Validation & Forms
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_PRIMARY = '919942202718';
  const WHATSAPP_COURSE_ENQUIRY = '919942202718';
  const OFFICIAL_EMAIL = 'mkgphoenix@gmail.com';

  // ==================== PROFESSIONAL COURSES DATA ====================
  const ANIMATION_COURSES = [
    {
      title: 'Graphic Designing',
      icon: 'bi-palette-fill',
      image: 'assets/images/gallery-graphic.jpg',
      description: 'Master visual communication, print layouts, typography, and brand identity creation.',
      software: ['Adobe Photoshop', 'Adobe Illustrator', 'CorelDRAW'],
      topics: ['Poster, Banner, Logo and Brochure Design', 'Typography & Colour Correction', 'Creative Layout Design']
    },
    {
      title: 'Wedding Album Designing',
      icon: 'bi-journal-album',
      image: 'assets/images/course-wedding-album.svg',
      description: 'Create refined wedding and event photo albums with studio-grade retouching.',
      software: ['Adobe Photoshop', 'Adobe Illustrator'],
      topics: ['Creative Wedding Layouts', 'Masking Techniques', 'Colour Correction', 'Professional Album Design']
    },
    {
      title: 'Basic Video Editing',
      icon: 'bi-film',
      image: 'assets/images/course-video-basic.svg',
      description: 'Learn foundational timeline editing, clean cuts, audio balancing, and exporting.',
      software: ['Adobe Photoshop', 'Adobe Premiere Pro'],
      topics: ['Basic Editing and Cuts', 'Transitions', 'Titles, Audio and Exporting']
    },
    {
      title: 'Advanced Video Editing',
      icon: 'bi-camera-reels-fill',
      image: 'assets/images/course-video-adv.svg',
      description: 'Combine multi-layer editing with transitions, effects, and visual compositing.',
      software: ['Adobe Photoshop', 'Adobe Premiere Pro', 'Adobe After Effects'],
      topics: ['Transitions and Effects', 'Compositing', 'Motion Graphics']
    },
    {
      title: 'Advertisement Creation',
      icon: 'bi-megaphone-fill',
      image: 'assets/images/course-ad-creation.svg',
      description: 'Produce commercial, product, and social media advertisement videos for brands.',
      software: ['Adobe After Effects', 'Adobe Premiere Pro', 'Photoshop'],
      topics: ['Corporate Advertisements', 'Social Media Ads', 'Product Advertisements', 'Branding Videos']
    },
    {
      title: 'Short Film Making',
      icon: 'bi-camera-video-fill',
      image: 'assets/images/course-short-film.svg',
      description: 'Experience end-to-end filmmaking from script and lighting to shooting and editing.',
      software: [],
      topics: ['Camera Handling', 'Lighting Setup', 'Script Writing', 'Direction', 'Shooting Practice', 'Editing and Short Film Production']
    },
    {
      title: 'Visual Effects (VFX)',
      icon: 'bi-stars',
      image: 'assets/images/course-vfx.svg',
      description: 'Build cinematic visual effects, compositing workflows, and professional colour grading.',
      software: ['Adobe Photoshop', 'Adobe Premiere Pro', 'Adobe After Effects', 'DaVinci Resolve'],
      topics: ['Visual Effects & Compositing', 'Motion Graphics', 'Colour Grading']
    },
    {
      title: '3D Animation',
      icon: 'bi-badge-3d-fill',
      image: 'assets/images/gallery-animation.svg',
      description: 'Learn 3D modelling, animation, lighting, rendering, and post-production.',
      software: ['Autodesk Maya', 'Adobe After Effects', 'Adobe Premiere Pro', 'Adobe Photoshop'],
      topics: ['3D Modelling & Animation', 'Lighting & Rendering', 'Motion Design']
    }
  ];

  const SOFTWARE_COURSES = [
    {
      title: 'C / C++',
      icon: 'bi-terminal-fill',
      image: 'assets/images/course-cpp.svg',
      description: 'Build strong programming logic, memory handling, and object-oriented foundations.',
      software: [],
      topics: ['Programming Fundamentals', 'Control Structures', 'Functions and Pointers', 'Object-Oriented Programming', 'File Handling']
    },
    {
      title: 'Python',
      icon: 'bi-filetype-py',
      image: 'assets/images/course-python.svg',
      description: 'Learn clean, versatile Python programming from fundamentals to OOP and modules.',
      software: [],
      topics: ['Python Basics', 'Data Structures', 'OOP and Modules', 'File Handling']
    },
    {
      title: 'Java / C#',
      icon: 'bi-cup-hot-fill',
      image: 'assets/images/course-java.svg',
      description: 'Master structured object-oriented application development and multithreading.',
      software: [],
      topics: ['Core Java Basics', 'OOP Concepts', 'Collections', 'Exception Handling', 'File I/O', 'Multithreading']
    },
    {
      title: 'UI/UX Design',
      icon: 'bi-bezier2',
      image: 'assets/images/course-uiux.svg',
      description: 'Design user-centered digital interfaces, wireframes, and interactive prototypes.',
      software: [],
      topics: ['UI Design Principles', 'Figma / Adobe XD', 'Prototyping', 'User Research']
    },
    {
      title: 'Data Science',
      icon: 'bi-bar-chart-line-fill',
      image: 'assets/images/course-data-science.svg',
      description: 'Analyze datasets, uncover insights, and learn foundational machine learning.',
      software: [],
      topics: ['Python for Data Science', 'Data Analysis', 'Machine Learning Basics', 'Data Visualization']
    },
    {
      title: 'AI / ML',
      icon: 'bi-cpu-fill',
      image: 'assets/images/course-aiml.svg',
      description: 'Explore machine learning algorithms, model training, evaluation, and deep learning basics.',
      software: [],
      topics: ['Python for AI/ML', 'Machine Learning Algorithms', 'Deep Learning Basics', 'Model Training and Evaluation']
    },
    {
      title: 'Full Stack Development',
      icon: 'bi-layers-fill',
      image: 'assets/images/course-fullstack.svg',
      description: 'Build complete web applications spanning frontend, backend, and database integration.',
      software: [],
      topics: ['Frontend and Backend', 'Database Integration', 'Real-time Projects']
    },
    {
      title: 'Web Designing',
      icon: 'bi-window-desktop',
      image: 'assets/images/gallery-web.jpg',
      description: 'Create responsive, modern websites using clean layouts and frontend/backend skills.',
      software: [],
      topics: ['HTML', 'CSS', 'JavaScript', 'Responsive Design', 'Frontend and Backend Fundamentals']
    },
    {
      title: 'Accounting (Tally)',
      icon: 'bi-calculator-fill',
      image: 'assets/images/course-accounting-tally.svg',
      description: 'Learn practical accounting fundamentals, financial transactions, bookkeeping, ledger management, inventory management and business accounting using Tally software.',
      software: ['Tally'],
      topics: [
        '1. Fundamentals of Accounting',
        '2. Journal Entries',
        '3. Ledger Management',
        '4. Debit and Credit',
        '5. Trial Balance',
        '6. Profit and Loss Account',
        '7. Balance Sheet',
        '8. GST Basics',
        '9. Inventory Management',
        '10. Tally Software Practical Training'
      ]
    }
  ];

  const ALL_COURSES = [...ANIMATION_COURSES, ...SOFTWARE_COURSES];

  // ==================== 11 INTERNSHIP DOMAINS ====================
  const INTERNSHIPS = [
    {
      number: '01',
      title: 'Web Development Internship',
      domainValue: 'Web Development Internship',
      toolLabel: 'Technologies',
      tools: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5'],
      overview: 'Hands-on exposure to building responsive and interactive websites.',
      objectives: [
        'Semantic HTML structure',
        'CSS styling and responsive layouts',
        'Bootstrap grid systems',
        'JavaScript DOM manipulation',
        'Website development fundamentals'
      ],
      exposure: 'Build responsive business websites and multi-section landing pages.',
      eligibility: 'College students from CS, IT and related streams.'
    },
    {
      number: '02',
      title: 'Full Stack Development Internship',
      domainValue: 'Full Stack Development Internship',
      toolLabel: 'Technologies',
      tools: ['HTML', 'CSS', 'JavaScript', 'Backend APIs', 'Database Integration'],
      overview: 'Practical exposure to frontend and backend application development.',
      objectives: [
        'Frontend and backend integration',
        'CRUD operations',
        'Database connectivity',
        'API fundamentals',
        'Form handling'
      ],
      exposure: 'Develop structured full-stack mini-projects.',
      eligibility: 'B.E., B.Tech, BCA, B.Sc CS/IT and MCA students.'
    },
    {
      number: '03',
      title: 'Python Development Internship',
      domainValue: 'Python Development Internship',
      toolLabel: 'Technologies',
      tools: ['Python', 'OOP', 'Modules', 'File Handling'],
      overview: 'Apply Python programming concepts to practical application development.',
      objectives: [
        'Python programming fundamentals',
        'Data structures',
        'Modular programming',
        'File processing',
        'Problem-solving'
      ],
      exposure: 'Develop practical Python utilities and application modules.',
      eligibility: 'Engineering, Science and Computer-related students.'
    },
    {
      number: '04',
      title: 'Java Development Internship',
      domainValue: 'Java Development Internship',
      toolLabel: 'Technologies',
      tools: ['Core Java', 'OOP', 'Collections', 'Exception Handling'],
      overview: 'Gain practical exposure to object-oriented Java application development.',
      objectives: [
        'Java fundamentals',
        'Classes and objects',
        'Collections',
        'Exception handling',
        'File I/O'
      ],
      exposure: 'Implement modular Java application components.',
      eligibility: 'UG/PG students from CS, IT, BCA and MCA.'
    },
    {
      number: '05',
      title: 'AI & Machine Learning Internship',
      domainValue: 'AI & Machine Learning Internship',
      toolLabel: 'Technologies',
      tools: ['Python', 'Machine Learning Algorithms', 'Model Evaluation'],
      overview: 'Explore artificial intelligence and machine learning concepts through practical activities.',
      objectives: [
        'Data preprocessing',
        'Supervised and unsupervised learning fundamentals',
        'Algorithm selection',
        'Model training',
        'Accuracy evaluation'
      ],
      exposure: 'Build introductory machine learning prediction projects.',
      eligibility: 'College students with basic programming familiarity.'
    },
    {
      number: '06',
      title: 'Data Science Internship',
      domainValue: 'Data Science Internship',
      toolLabel: 'Technologies',
      tools: ['Python', 'Data Analysis', 'Data Visualization'],
      overview: 'Learn how to extract useful insights from structured datasets.',
      objectives: [
        'Data cleaning',
        'Data preprocessing',
        'Exploratory Data Analysis',
        'Data visualization',
        'Analytical thinking'
      ],
      exposure: 'Create data analysis reports and visualizations using sample datasets.',
      eligibility: 'Engineering, Mathematics, Statistics and CS/IT students.'
    },
    {
      number: '07',
      title: 'UI/UX Design Internship',
      domainValue: 'UI/UX Design Internship',
      toolLabel: 'Tools',
      tools: ['Figma', 'Adobe XD', 'Wireframing', 'Prototyping'],
      overview: 'Understand user-centred design and modern interface development.',
      objectives: [
        'UI design principles',
        'Visual hierarchy',
        'Wireframing',
        'User experience',
        'Interactive prototyping'
      ],
      exposure: 'Design web and mobile application prototypes.',
      eligibility: 'College students from any stream with an interest in design.'
    },
    {
      number: '08',
      title: 'Graphic Designing Internship',
      domainValue: 'Graphic Designing Internship',
      toolLabel: 'Tools',
      tools: ['Adobe Photoshop', 'Adobe Illustrator', 'CorelDRAW'],
      overview: 'Gain creative design experience in digital and print media.',
      objectives: [
        'Typography',
        'Colour combinations',
        'Vector graphics',
        'Layout design',
        'Branding fundamentals'
      ],
      exposure: 'Create posters, logos, banners and promotional designs.',
      eligibility: 'College students from any stream.'
    },
    {
      number: '09',
      title: 'Video Editing Internship',
      domainValue: 'Video Editing Internship',
      toolLabel: 'Tools',
      tools: ['Adobe Premiere Pro', 'Adobe After Effects', 'Adobe Photoshop'],
      overview: 'Learn professional video editing workflows and creative production.',
      objectives: [
        'Video cutting and editing',
        'Transitions',
        'Motion titles',
        'Audio synchronization',
        'Exporting'
      ],
      exposure: 'Edit promotional videos, event highlights and social media reels.',
      eligibility: 'College students from any stream.'
    },
    {
      number: '10',
      title: '3D Animation Internship',
      domainValue: '3D Animation Internship',
      toolLabel: 'Tools',
      tools: ['Autodesk Maya', 'Adobe After Effects', 'Adobe Premiere Pro', 'Adobe Photoshop'],
      overview: 'Introduction to 3D modelling, animation and rendering.',
      objectives: [
        '3D modelling fundamentals',
        'Scene creation',
        'Lighting',
        'Keyframe animation',
        'Rendering basics'
      ],
      exposure: 'Create 3D modelling and animation exercises.',
      eligibility: 'Students interested in animation and digital media.'
    },
    {
      number: '11',
      title: 'CAD Designing Internship',
      domainValue: 'CAD Designing Internship',
      toolLabel: 'Tools',
      tools: ['AutoCAD', 'CREO / CATIA', 'Revit / STAAD.PRO'],
      overview: 'Practical exposure to engineering drafting and 2D/3D CAD design.',
      objectives: [
        'Technical drawing fundamentals',
        '2D drafting',
        '3D modelling',
        'Engineering design concepts',
        'Drawing documentation'
      ],
      exposure: 'Create engineering drawings, CAD models and architectural or structural design sheets.',
      eligibility: 'Diploma and B.E./B.Tech students from Mechanical, Civil, EEE and Mechatronics streams.'
    }
  ];

  // ==================== SERVICES & CAREERS ====================
  const SERVICES = [
    {
      title: 'Visual Advertisement',
      icon: 'bi-megaphone-fill',
      image: 'assets/images/service-visual-ad.svg',
      badge: 'Short & Long-Form Video',
      description: 'Commercial video ads, motion graphics, and digital promotions crafted for strong brand visibility.',
      videoSectionTitle: 'OUR VIDEO ADVERTISING SERVICES',
      videoServices: [
        { label: 'A. Instagram Reels Creation', icon: 'bi-instagram', detail: 'Creative and engaging short-form Instagram Reels for businesses, brands, promotions and social media marketing.' },
        { label: 'B. YouTube Video Creation', icon: 'bi-youtube', detail: 'Professional YouTube videos for business promotions, advertisements, product showcases and brand awareness.' },
        { label: 'C. YouTube Shorts', icon: 'bi-phone-fill', detail: 'Short promotional videos optimised for YouTube Shorts.' },
        { label: 'D. Social Media Video Ads', icon: 'bi-badge-ad-fill', detail: 'Promotional video advertisements for social media platforms.' },
        { label: 'E. Product and Business Promotional Videos', icon: 'bi-bag-check-fill', detail: 'Creative videos to showcase products, services and businesses.' },
        { label: 'F. Motion Graphics', icon: 'bi-stars', detail: 'Animated graphics, text animations and visual effects for promotional content.' }
      ],
      whatsappMessage: 'Hello Phoenix Innovative! I would like to enquire about your Visual Advertisement service (Instagram Reels, YouTube Videos, Shorts & Promotional Videos). Please share the details. Thank you!'
    },
    {
      title: 'Corporate Designing',
      icon: 'bi-palette-fill',
      image: 'assets/images/gallery-graphic.jpg',
      badge: 'Brand & Print Suite',
      description: 'Professional corporate graphic design solutions for businesses, brands and organizations, including logo design, poster design and brochure design.',
      wrapperTitle: 'CORPORATE GRAPHIC DESIGN SERVICES',
      subServices: [
        {
          label: 'LOGO DESIGN',
          icon: 'bi-gem',
          detail: 'Distinctive brand logos and visual identities designed to make businesses and organizations memorable.'
        },
        {
          label: 'POSTER DESIGN',
          icon: 'bi-file-earmark-richtext-fill',
          detail: 'Eye-catching promotional, event and marketing posters with creative layouts and clear visual hierarchy.'
        },
        {
          label: 'BROCHURE DESIGN',
          icon: 'bi-book-half',
          detail: 'Professional brochures, business catalogues and promotional materials with attractive, organized layouts.'
        }
      ],
      whatsappMessage: 'Hello Phoenix Innovative! I would like to enquire about your Corporate Designing service (Logo Design, Poster Design, or Brochure Design). Please share the details. Thank you!'
    },
    {
      title: 'Website Design',
      icon: 'bi-window-sidebar',
      image: 'assets/images/gallery-web.jpg',
      badge: 'Responsive Web UI',
      description: 'Clean, modern, mobile-responsive website interfaces tailored to represent businesses.',
      whatsappMessage: 'Hello Phoenix Innovative! I would like to enquire about your Website Design service. Please share the details. Thank you!'
    },
    {
      title: 'Wedding Album Designing',
      icon: 'bi-images',
      image: 'assets/images/course-wedding-album.svg',
      badge: 'Creative Print & Albums',
      description: 'Beautifully designed wedding and event photo albums with professional photo retouching, creative layouts and premium presentation.',
      whatsappMessage: 'Hello Phoenix Innovative! I would like to enquire about your Wedding Album Designing service. Please share the details. Thank you!'
    },
    {
      title: 'Video Editing',
      icon: 'bi-film',
      image: 'assets/images/course-video-adv.svg',
      badge: 'Post-Production',
      description: 'Professional video editing for promotional videos, business advertisements, weddings, events and social media content, including transitions, effects, audio editing and polished final output.',
      whatsappMessage: 'Hello Phoenix Innovative! I would like to enquire about your Video Editing service. Please share the details. Thank you!'
    }
  ];

  const CAREERS = [
    { title: 'Graphic Designer', icon: 'bi-palette-fill' },
    { title: 'Video Editor', icon: 'bi-film' },
    { title: 'Motion Graphics Artist', icon: 'bi-stars' },
    { title: '3D Animator', icon: 'bi-badge-3d-fill' },
    { title: 'VFX Artist', icon: 'bi-magic' },
    { title: 'Web Developer', icon: 'bi-code-slash' },
    { title: 'Software Developer', icon: 'bi-terminal-fill' },
    { title: 'UI/UX Designer', icon: 'bi-bezier2' },
    { title: 'Data Analyst', icon: 'bi-bar-chart-fill' },
    { title: 'Digital Marketer', icon: 'bi-megaphone-fill' },
    { title: 'Tally Executive', icon: 'bi-calculator-fill' },
    { title: 'Content Creator', icon: 'bi-camera-video-fill' }
  ];

  // ==================== RENDER COURSES (FLAT LIST, VIEW DETAILS + WHATSAPP) ====================
  function getCourseSlug(title) {
    return title
      .toLowerCase()
      .replace(/c\s*\/\s*c\+\+/g, 'c-cpp')
      .replace(/java\s*\/\s*c#/g, 'java-csharp')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  function renderCourseCard(course, index) {
    const slug = getCourseSlug(course.title);
    const detailUrl = `course-detail.html?course=${encodeURIComponent(slug)}`;
    const waText = `Hello, I would like to enquire about the ${course.title} course at Phoenix Innovative Computer Education Center.`;
    const waUrl = `https://wa.me/919942202718?text=${encodeURIComponent(waText)}`;
    const softwareHtml = course.software && course.software.length
      ? `<div class="mb-2"><span class="small fw-semibold text-navy d-block mb-1">Software:</span><div class="d-flex flex-wrap gap-1">${course.software.map(s => `<span class="software-pill">${s}</span>`).join('')}</div></div>`
      : '';
    const topicsHtml = course.topics.map(t => `<li><i class="bi bi-check2-circle"></i><span>${t}</span></li>`).join('');

    return `
      <div class="col-md-6 col-lg-4 col-xl-3 course-item reveal-up" data-title="${course.title.toLowerCase()}" style="--delay: ${(index % 4) * 0.05}s;">
        <div class="course-card">
          <a href="${detailUrl}" class="course-card-banner d-block text-decoration-none">
            <img src="${course.image}" alt="${course.title} Course" loading="lazy">
            <div class="course-banner-overlay">
              <span class="badge bg-navy border border-warning border-opacity-50 text-gold-light">Professional Course</span>
              <span class="course-icon-badge"><i class="bi ${course.icon}"></i></span>
            </div>
          </a>
          <div class="course-card-body">
            <h4 class="h5 fw-bold text-navy mb-2">
              <a href="${detailUrl}" class="text-navy text-decoration-none">${course.title}</a>
            </h4>
            <p class="small text-muted mb-2">${course.description}</p>
            ${softwareHtml}
            <p class="small fw-semibold text-navy mb-1">Topics:</p>
            <ul class="course-topics-list flex-grow-1">${topicsHtml}</ul>
            <div class="d-flex gap-2">
              <a href="${detailUrl}" class="btn btn-outline-navy btn-sm rounded-pill flex-fill py-2">
                View Details
              </a>
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-phoenix btn-sm rounded-pill flex-fill py-2">
                <i class="bi bi-whatsapp me-1"></i>Enquire Now
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  const coursesGrid = document.getElementById('coursesGrid');
  if (coursesGrid) {
    coursesGrid.innerHTML = ALL_COURSES.map((c, i) => renderCourseCard(c, i)).join('');
  }

  // ==================== COURSE DETAIL PAGE RENDERER ====================
  const courseDetailHero = document.getElementById('courseDetailHero');
  if (courseDetailHero) {
    const requestedSlug = (new URLSearchParams(window.location.search).get('course') || '').trim().toLowerCase();
    const matchedCourse = ALL_COURSES.find(c => getCourseSlug(c.title) === requestedSlug || c.title.toLowerCase() === requestedSlug);
    const notFoundBox = document.getElementById('courseNotFoundBox');
    const detailContent = document.getElementById('courseDetailContent');

    if (!matchedCourse) {
      courseDetailHero.classList.add('d-none');
      detailContent?.classList.add('d-none');
      notFoundBox?.classList.remove('d-none');
    } else {
      document.title = `${matchedCourse.title} | Phoenix Innovative Computer Education Center`;
      document.getElementById('detailTitle').textContent = matchedCourse.title;
      document.getElementById('detailDescription').textContent = matchedCourse.description;
      document.getElementById('detailCtaTitle').textContent = matchedCourse.title;

      const detailImg = document.getElementById('detailImage');
      if (detailImg) {
        detailImg.src = matchedCourse.image;
        detailImg.alt = `${matchedCourse.title} at Phoenix Innovative`;
      }

      const toolsText = matchedCourse.software && matchedCourse.software.length
        ? ` using ${matchedCourse.software.join(', ')}`
        : '';
      document.getElementById('detailIntro').textContent =
        `The ${matchedCourse.title} program at Phoenix Innovative Computer Education Center (Rajapalayam) is designed to help students build strong practical skills${toolsText}. Through guided lab sessions, real-world exercises, and 1-on-1 mentoring, learners gain hands-on confidence in every core concept.`;

      const cleanTopics = matchedCourse.topics.map(t => t.replace(/^\d+\.\s*/, ''));
      document.getElementById('detailTopicsList').innerHTML = matchedCourse.topics
        .map(t => `<li><i class="bi bi-check2-circle"></i><span>${t}</span></li>`)
        .join('');

      document.getElementById('detailLearnList').innerHTML = cleanTopics
        .slice(0, 5)
        .map(t => `<li><i class="bi bi-check2-circle"></i><span>Practical mastery of ${t} through hands-on exercises.</span></li>`)
        .join('');

      const swWrap = document.getElementById('detailSoftwareWrap');
      const swList = document.getElementById('detailSoftwareList');
      if (matchedCourse.software && matchedCourse.software.length) {
        swList.innerHTML = matchedCourse.software
          .map(s => `<span class="tech-pill px-3 py-2">${s}</span>`)
          .join('');
      } else {
        swWrap?.classList.add('d-none');
      }

      document.getElementById('detailSkillsList').innerHTML = [
        `Hands-on proficiency in ${matchedCourse.title} workflows`,
        'Ability to complete practical assignments and mini-projects independently',
        'Structured problem-solving and portfolio-ready output'
      ].map(s => `<li><i class="bi bi-check2-circle"></i><span>${s}</span></li>`).join('');

      const waMsg = `Hello, I would like to enquire about the ${matchedCourse.title} course at Phoenix Innovative Computer Education Center.`;
      const waHref = `https://wa.me/919942202718?text=${encodeURIComponent(waMsg)}`;
      document.getElementById('detailEnquireBtn').href = waHref;
      document.getElementById('detailEnquireBtnBottom').href = waHref;
    }
  }

  const searchInput = document.getElementById('courseSearchInput');
  const noCoursesMsg = document.getElementById('noCoursesMessage');
  const resetFilterBtn = document.getElementById('resetCourseFilterBtn');

  function applyCourseSearch() {
    const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
    let visibleCount = 0;

    document.querySelectorAll('.course-item').forEach(el => {
      const title = el.dataset.title || '';
      const visible = !q || title.includes(q);
      el.classList.toggle('d-none', !visible);
      if (visible) {
        el.classList.add('is-visible');
        visibleCount++;
      }
    });

    if (noCoursesMsg) noCoursesMsg.classList.toggle('d-none', visibleCount > 0);
  }

  searchInput?.addEventListener('input', applyCourseSearch);
  resetFilterBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    applyCourseSearch();
  });

  // ==================== RENDER SERVICES (EXACTLY 5 MAIN CARDS, COURSE-CARD STRUCTURE) ====================
  const servicesGrid = document.getElementById('servicesGrid');
  if (servicesGrid) {
    servicesGrid.innerHTML = SERVICES.map((svc, idx) => {
      const videoServicesHtml = svc.videoServices && svc.videoServices.length
        ? `<div class="corporate-subservices-wrapper mb-3">
            <div class="small fw-bold text-navy text-uppercase tracking-wide">${svc.videoSectionTitle}</div>
            <div class="video-services-grid">
              ${svc.videoServices.map(v => `
                <div class="video-service-item">
                  <span class="video-service-icon"><i class="bi ${v.icon}"></i></span>
                  <div>
                    <div class="fw-bold text-navy small">${v.label}</div>
                    <div class="text-muted small">${v.detail}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>`
        : '';

      const subServicesHtml = svc.subServices && svc.subServices.length
        ? `<div class="corporate-subservices-wrapper mb-3">
            <div class="small fw-bold text-navy text-uppercase">${svc.wrapperTitle}</div>
            ${svc.subServices.map(sub => `
              <div class="corporate-subservice-box">
                <span class="corporate-subservice-icon"><i class="bi ${sub.icon}"></i></span>
                <div>
                  <div class="fw-bold text-navy small">${sub.label}</div>
                  <div class="text-muted small">${sub.detail}</div>
                </div>
              </div>
            `).join('')}
          </div>`
        : '';

      const waUrl = `https://wa.me/919942202718?text=${encodeURIComponent(svc.whatsappMessage)}`;

      return `
        <div class="reveal-up" style="--delay: ${(idx % 2) * 0.08}s;">
          <div class="service-card d-flex flex-column">
            <div class="course-card-banner">
              <img src="${svc.image}" alt="${svc.title} Service" loading="lazy">
              <div class="course-banner-overlay">
                <span class="badge bg-navy border border-warning border-opacity-50 text-gold-light">${svc.badge}</span>
                <span class="course-icon-badge"><i class="bi ${svc.icon}"></i></span>
              </div>
            </div>
            <div class="service-card-body">
              <h3 class="h4 fw-bold text-navy mb-2">${svc.title}</h3>
              <p class="text-muted small mb-3">${svc.description}</p>
              ${videoServicesHtml}
              ${subServicesHtml}
              <div class="pt-1">
                <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm rounded-pill px-4 py-2">
                  <i class="bi bi-whatsapp me-1"></i>Enquire Now
                </a>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // ==================== RENDER CAREERS ====================
  const careersGrid = document.getElementById('careersGrid');
  if (careersGrid) {
    careersGrid.innerHTML = CAREERS.map((role, idx) => `
      <div class="col-6 col-md-4 col-lg-3 reveal-up" style="--delay: ${(idx % 4) * 0.05}s;">
        <div class="career-card">
          <span class="career-icon"><i class="bi ${role.icon}"></i></span>
          <span class="fw-semibold text-navy small">${role.title}</span>
        </div>
      </div>
    `).join('');
  }

  // ==================== RENDER 11 INTERNSHIP CARDS ====================
  const domainIcons = {
    '01': 'bi-code-slash',
    '02': 'bi-layers-fill',
    '03': 'bi-filetype-py',
    '04': 'bi-cup-hot-fill',
    '05': 'bi-cpu-fill',
    '06': 'bi-bar-chart-line-fill',
    '07': 'bi-bezier2',
    '08': 'bi-palette-fill',
    '09': 'bi-film',
    '10': 'bi-badge-3d-fill',
    '11': 'bi-rulers'
  };

  const internshipsGrid = document.getElementById('internshipsGrid');
  if (internshipsGrid) {
    internshipsGrid.innerHTML = INTERNSHIPS.map((item, idx) => {
      const objHtml = item.objectives.map(o => `<li><i class="bi bi-check2-circle"></i><span>${o}</span></li>`).join('');
      const iconClass = domainIcons[item.number] || 'bi-mortarboard-fill';
      return `
        <div class="col-md-6 col-lg-4 reveal-up" style="--delay: ${(idx % 3) * 0.05}s;">
          <div class="internship-card">
            <div class="d-flex justify-content-between align-items-center mb-3">
              <span class="internship-domain-icon"><i class="bi ${iconClass}"></i></span>
              <span class="badge bg-navy text-gold-light rounded-pill px-3 py-2">Domain ${item.number}</span>
            </div>
            <h3 class="h5 fw-bold text-navy mb-2">${item.title}</h3>
            <p class="small fw-semibold text-navy mb-1">${item.toolLabel}:</p>
            <div class="d-flex flex-wrap gap-1 mb-3">
              ${item.tools.map(t => `<span class="tech-pill">${t}</span>`).join('')}
            </div>
            <p class="small text-muted mb-2"><strong>Overview:</strong> ${item.overview}</p>
            <p class="small fw-semibold text-navy mb-1">Learning Objectives:</p>
            <ul class="course-topics-list mb-2">${objHtml}</ul>
            <p class="small text-muted mb-2"><strong>Project Exposure:</strong> ${item.exposure}</p>
            <p class="small text-navy mb-3 flex-grow-1"><strong>Eligibility:</strong> ${item.eligibility}</p>
            <button type="button" class="btn btn-phoenix btn-sm rounded-pill w-100 py-2 internship-apply-trigger" data-domain="${item.domainValue}">
              <i class="bi bi-send-check me-1"></i>Apply for Internship
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  document.addEventListener('click', e => {
    const btn = e.target.closest('.internship-apply-trigger');
    if (!btn) return;
    const domainSelect = document.getElementById('internDomain');
    if (domainSelect) {
      domainSelect.value = btn.dataset.domain || '';
      domainSelect.classList.remove('is-invalid');
    }
    const formSection = document.getElementById('internship-apply');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => document.getElementById('internFullName')?.focus({ preventScroll: true }), 450);
    }
  });

  // ==================== VALIDATION HELPERS ====================
  function validateRequiredText(el, minLen = 2) {
    const ok = Boolean(el && el.value.trim().length >= minLen);
    el.classList.toggle('is-invalid', !ok);
    el.classList.toggle('is-valid', ok);
    return ok;
  }

  function validateIndianMobile(el) {
    const digits = el.value.replace(/\D/g, '');
    const normalized = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
    const ok = /^[6-9]\d{9}$/.test(normalized);
    el.classList.toggle('is-invalid', !ok);
    el.classList.toggle('is-valid', ok);
    return ok;
  }

  function validateEmail(el) {
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim());
    el.classList.toggle('is-invalid', !ok);
    el.classList.toggle('is-valid', ok);
    return ok;
  }

  function validateSelect(el) {
    const ok = Boolean(el && el.value);
    el.classList.toggle('is-invalid', !ok);
    el.classList.toggle('is-valid', ok);
    return ok;
  }

  // ==================== COURSE ENQUIRY FORM ====================
  const courseSelect = document.getElementById('courseSelect');
  if (courseSelect) {
    const groups = [
      { label: 'Professional Courses', items: ALL_COURSES.map(c => c.title) },
      { label: 'Professional Services', items: SERVICES.map(s => `${s.title} (Service)`) }
    ];
    groups.forEach(group => {
      const og = document.createElement('optgroup');
      og.label = group.label;
      group.items.forEach(item => {
        const opt = document.createElement('option');
        opt.value = item;
        opt.textContent = item;
        og.appendChild(opt);
      });
      courseSelect.appendChild(og);
    });

    const requestedCourse = new URLSearchParams(window.location.search).get('course');
    if (requestedCourse) courseSelect.value = requestedCourse;
  }

  const courseForm = document.getElementById('courseEnquiryForm');
  if (courseForm) {
    const nameEl = document.getElementById('courseStudentName');
    const mobileEl = document.getElementById('courseStudentMobile');
    const emailEl = document.getElementById('courseStudentEmail');
    const msgEl = document.getElementById('courseStudentMessage');
    const emailBtn = document.getElementById('courseEmailBtn');
    const feedbackEl = document.getElementById('courseFormFeedback');
    const feedbackTextEl = document.getElementById('courseFormFeedbackText');

    const validateCourseForm = () => {
      const v1 = validateRequiredText(nameEl, 2);
      const v2 = validateIndianMobile(mobileEl);
      const v3 = validateEmail(emailEl);
      const v4 = validateSelect(courseSelect);
      const v5 = validateRequiredText(msgEl, 4);
      return v1 && v2 && v3 && v4 && v5;
    };

    [nameEl, mobileEl, emailEl, courseSelect, msgEl].forEach(el => {
      el?.addEventListener('input', () => el.classList.remove('is-invalid'));
      el?.addEventListener('change', () => el.classList.remove('is-invalid'));
    });

    courseForm.addEventListener('submit', e => {
      e.preventDefault();
      if (!validateCourseForm()) return;

      const message = [
        'Hello Phoenix Innovative Computer Education Center!',
        'I would like to enquire about a course / service.',
        `Full Name: ${nameEl.value.trim()}`,
        `Mobile Number: ${mobileEl.value.trim()}`,
        `Email Address: ${emailEl.value.trim()}`,
        `Interested Course: ${courseSelect.value}`,
        `Message: ${msgEl.value.trim()}`,
        'Please share the details.',
        'Thank you!'
      ].join('\n');

      const whatsappNumber = "919942202718";
      const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(whatsappURL, '_blank', 'noopener,noreferrer');
      if (feedbackEl && feedbackTextEl) {
        feedbackTextEl.textContent = 'WhatsApp has been opened with your pre-filled Course Enquiry. Please press Send in WhatsApp to deliver your message.';
        feedbackEl.classList.remove('d-none');
      }
    });

    emailBtn?.addEventListener('click', () => {
      if (!validateCourseForm()) return;

      const subject = `Course Enquiry – ${courseSelect.value} | Phoenix Innovative`;
      const body = [
        'Hello Phoenix Innovative Computer Education Center,',
        '',
        'A new course enquiry has been submitted:',
        `Full Name: ${nameEl.value.trim()}`,
        `Mobile Number: ${mobileEl.value.trim()}`,
        `Email Address: ${emailEl.value.trim()}`,
        `Interested Course: ${courseSelect.value}`,
        `Message: ${msgEl.value.trim()}`,
        '',
        'Thank you.'
      ].join('\n');

      window.location.href = `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      if (feedbackEl && feedbackTextEl) {
        feedbackTextEl.textContent = 'Your default email application has been opened with your Course Enquiry details.';
        feedbackEl.classList.remove('d-none');
      }
    });
  }

  // ==================== COLLEGE INTERNSHIP APPLICATION FORM ====================
  const internshipForm = document.getElementById('internshipApplicationForm');
  if (internshipForm) {
    const fullNameEl = document.getElementById('internFullName');
    const collegeEl = document.getElementById('internCollege');
    const deptEl = document.getElementById('internDepartment');
    const yearEl = document.getElementById('internYear');
    const mobileEl = document.getElementById('internMobile');
    const emailEl = document.getElementById('internEmail');
    const domainEl = document.getElementById('internDomain');
    const modeEl = document.getElementById('internMode');
    const durationEl = document.getElementById('internDuration');
    const customDurationWrap = document.getElementById('customDurationWrapper');
    const customDurationEl = document.getElementById('internCustomDuration');
    const startDateEl = document.getElementById('internStartDate');
    const msgEl = document.getElementById('internMessage');

    const applyWhatsAppBtn = document.getElementById('applyWhatsAppBtn');
    const applyEmailBtn = document.getElementById('applyEmailBtn');
    const internFeedbackEl = document.getElementById('internFormFeedback');
    const internFeedbackTextEl = document.getElementById('internFormFeedbackText');

    // Toggle conditional custom duration field
    durationEl?.addEventListener('change', () => {
      const isOther = durationEl.value === 'Other / As per Academic Requirements';
      customDurationWrap?.classList.toggle('d-none', !isOther);
      if (customDurationEl) {
        customDurationEl.required = isOther;
        if (!isOther) {
          customDurationEl.value = '';
          customDurationEl.classList.remove('is-invalid', 'is-valid');
        }
      }
    });

    const validateInternForm = () => {
      const v1 = validateRequiredText(fullNameEl, 2);
      const v2 = validateRequiredText(collegeEl, 2);
      const v3 = validateRequiredText(deptEl, 2);
      const v4 = validateSelect(yearEl);
      const v5 = validateIndianMobile(mobileEl);
      const v6 = validateEmail(emailEl);
      const v7 = validateSelect(domainEl);
      const v8 = validateSelect(modeEl);
      const v9 = validateSelect(durationEl);
      const isOtherDur = durationEl.value === 'Other / As per Academic Requirements';
      const v10 = !isOtherDur || validateRequiredText(customDurationEl, 2);
      const v11 = validateRequiredText(msgEl, 4);
      return v1 && v2 && v3 && v4 && v5 && v6 && v7 && v8 && v9 && v10 && v11;
    };

    function buildInternshipMessage() {
      const durationText = durationEl.value === 'Other / As per Academic Requirements'
        ? `Other (${customDurationEl.value.trim()})`
        : durationEl.value;
      const startDateText = startDateEl && startDateEl.value ? startDateEl.value : 'Not specified';

      return [
        'Hello Phoenix Innovative Computer Education Center!',
        'I am interested in applying for the College Student Internship Program.',
        '',
        `Full Name: ${fullNameEl.value.trim()}`,
        `College Name: ${collegeEl.value.trim()}`,
        `Department: ${deptEl.value.trim()}`,
        `Year of Study: ${yearEl.value}`,
        `Mobile Number: ${mobileEl.value.trim()}`,
        `Email Address: ${emailEl.value.trim()}`,
        `Internship Domain: ${domainEl.value}`,
        `Preferred Mode: ${modeEl.value}`,
        `Preferred Duration: ${durationText}`,
        `Preferred Start Date: ${startDateText}`,
        `Message: ${msgEl.value.trim()}`,
        '',
        'Please share the domain availability and registration details.',
        'Thank you!'
      ].join('\n');
    }

    [fullNameEl, collegeEl, deptEl, yearEl, mobileEl, emailEl, domainEl, modeEl, durationEl, customDurationEl, msgEl].forEach(el => {
      el?.addEventListener('input', () => el.classList.remove('is-invalid'));
      el?.addEventListener('change', () => el.classList.remove('is-invalid'));
    });

    applyWhatsAppBtn?.addEventListener('click', () => {
      if (!validateInternForm()) return;
      const message = buildInternshipMessage();
      const whatsappNumber = "919942202718";
      const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(whatsappURL, '_blank', 'noopener,noreferrer');

      if (internFeedbackEl && internFeedbackTextEl) {
        internFeedbackTextEl.textContent = 'WhatsApp has been opened with your pre-filled College Internship Application. Please press Send in WhatsApp to complete your application (applications are not received until you send the message).';
        internFeedbackEl.classList.remove('d-none');
      }
    });

    applyEmailBtn?.addEventListener('click', () => {
      if (!validateInternForm()) return;
      const message = buildInternshipMessage();
      const subject = `College Internship Application – ${domainEl.value} | Phoenix Innovative`;
      window.location.href = `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

      if (internFeedbackEl && internFeedbackTextEl) {
        internFeedbackTextEl.textContent = 'Your default email application has been opened with your College Internship Application details addressed to mkgphoenix@gmail.com.';
        internFeedbackEl.classList.remove('d-none');
      }
    });
  }

  // ==================== GALLERY LIGHTBOX ====================
  const galleryModalEl = document.getElementById('galleryModal');
  const galleryModal = galleryModalEl ? new bootstrap.Modal(galleryModalEl) : null;
  document.querySelectorAll('.gallery-card').forEach(card => {
    const open = () => {
      if (!galleryModal) return;
      document.getElementById('galleryModalImg').src = card.dataset.img;
      document.getElementById('galleryModalLabel').textContent = card.dataset.title;
      document.getElementById('galleryModalCategory').textContent = card.dataset.category;
      galleryModal.show();
    };
    card.addEventListener('click', open);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  // ==================== NAVBAR, BACK TO TOP & REVEAL ====================
  const navbar = document.getElementById('mainNavbar');
  const backToTopBtn = document.getElementById('backToTopBtn');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar?.classList.toggle('scrolled', y > 40);
    backToTopBtn?.classList.toggle('d-none', y < 420);
  }, { passive: true });

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const navCollapse = document.getElementById('navbarContent');
  if (navCollapse) {
    document.querySelectorAll('#navbarContent .nav-link, #navbarContent .btn').forEach(el => {
      el.addEventListener('click', () => {
        if (window.innerWidth < 992 && navCollapse.classList.contains('show')) {
          bootstrap.Collapse.getInstance(navCollapse)?.hide();
        }
      });
    });
  }

  const revealEls = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );
    revealEls.forEach(el => obs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }
});

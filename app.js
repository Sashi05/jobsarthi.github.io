/* JobSaarthi Complete SPA Engine - Zero-Error GitHub Ready */

const DEFAULT_DATA = {
  jobs: [
    {
      id: "job-1",
      title: "RRB NTPC Station Master & Goods Guard 2026",
      category: "Govt",
      department: "Railway Recruitment Board (RRB)",
      qualification: "Graduate",
      vacancies: "11,558 Posts",
      salary: "₹35,400 – ₹1,12,400 (Level 6)",
      location: "All India",
      deadline: "2026-12-30",
      isNew: true,
      applyUrl: "https://indianrailways.gov.in",
      description: "Central Government recruitment for Station Master, Traffic Assistant, and Commercial Apprentice across all Railway zones."
    },
    {
      id: "job-2",
      title: "SSC Combined Graduate Level (CGL) Examination",
      category: "Govt",
      department: "Staff Selection Commission (SSC)",
      qualification: "Graduate",
      vacancies: "17,727 Posts",
      salary: "₹44,900 – ₹1,42,400",
      location: "All India",
      deadline: "2026-12-28",
      isNew: true,
      applyUrl: "https://ssc.gov.in",
      description: "Recruitment for Group B and Group C posts in Central Ministries, Income Tax, CBI, and MEA."
    },
    {
      id: "job-3",
      title: "Bihar Police Sub-Inspector (SI) Recruitment",
      category: "Govt",
      department: "BPSSC Bihar",
      qualification: "Graduate",
      vacancies: "1,275 Posts",
      salary: "₹35,400 – ₹1,12,400",
      location: "Bihar",
      deadline: "2027-01-10",
      isNew: true,
      applyUrl: "https://bpssc.bih.nic.in",
      description: "State police recruitment for Sub-Inspector posts in Bihar Home Department."
    },
    {
      id: "job-4",
      title: "Junior Data Analyst (SQL & Python)",
      category: "Private",
      department: "FinTech Analytics India Pvt Ltd",
      qualification: "Graduate",
      vacancies: "45 Openings",
      salary: "₹6.5 LPA – ₹9.0 LPA",
      location: "Remote",
      deadline: "2027-01-15",
      isNew: true,
      applyUrl: "https://www.ncs.gov.in",
      description: "Analyze customer cohorts, build SQL dashboards, and automate reporting pipelines. Freshers with portfolio projects welcome."
    },
    {
      id: "job-5",
      title: "Full-Stack Web Developer (React & Node)",
      category: "Private",
      department: "CloudScale Systems",
      qualification: "B.Tech/IT",
      vacancies: "18 Openings",
      salary: "₹8.0 LPA – ₹14.0 LPA",
      location: "All India",
      deadline: "2027-01-20",
      isNew: false,
      applyUrl: "https://www.ncs.gov.in",
      description: "Build scalable web applications and REST APIs for enterprise SaaS products."
    },
    {
      id: "job-6",
      title: "Civil & Electrical Site Engineer (Dubai Metro Expansion)",
      category: "International",
      department: "Emirates Infrastructure Group",
      qualification: "B.Tech/IT",
      vacancies: "120 Openings",
      salary: "AED 9,500 / Month + Visa & Housing",
      location: "Abroad",
      deadline: "2027-01-25",
      isNew: true,
      applyUrl: "https://emigrate.gov.in",
      description: "Verified overseas recruitment via MEA eMigrate registered agency. Zero candidate recruitment fee."
    }
  ],
  examUpdates: [
    {
      id: "ex-1",
      title: "SSC CGL Tier-I Official Admit Card & Exam City Slip",
      type: "Admit Card",
      org: "Staff Selection Commission",
      date: "Released Dec 2026",
      isNew: true,
      url: "https://ssc.gov.in"
    },
    {
      id: "ex-2",
      title: "RRB ALP & Technician CBT-1 Hall Ticket Download",
      type: "Admit Card",
      org: "Railway Recruitment Board",
      date: "Released Dec 2026",
      isNew: true,
      url: "https://indianrailways.gov.in"
    },
    {
      id: "ex-3",
      title: "IBPS PO Mains Score Card & Merit List",
      type: "Result",
      org: "IBPS Banking",
      date: "Declared Dec 2026",
      isNew: true,
      url: "https://ibps.in"
    },
    {
      id: "ex-4",
      title: "BPSC 70th CCE Prelims Provisional Answer Key",
      type: "Answer Key",
      org: "Bihar Public Service Commission",
      date: "Updated Dec 2026",
      isNew: true,
      url: "https://bpsc.bih.nic.in"
    }
  ],
  materials: [
    {
      id: "mat-1",
      title: "RRB Station Master General Chemistry Complete Notes",
      subject: "Chemistry",
      level: "Competitive Exams",
      access: "Free",
      pages: "48 Pages PDF",
      summary: "Atomic structure, periodic table trends, acids/bases, metallurgy, and everyday chemistry MCQs for Railway exams."
    },
    {
      id: "mat-2",
      title: "SQL & Relational Database Master Cheatsheet",
      subject: "Computer Science",
      level: "Graduation / IT",
      access: "Free",
      pages: "32 Pages PDF",
      summary: "Joins, Window Functions, CTEs, Indexing, and real Data Analyst interview queries."
    },
    {
      id: "mat-3",
      title: "Modern Physics & Electromagnetism Formula Handbook",
      subject: "Physics",
      level: "Class 12 / JEE / Technical",
      access: "Premium",
      pages: "64 Pages PDF",
      summary: "Complete derivations, circuit laws, optics diagrams, and numerical problem bank."
    },
    {
      id: "mat-4",
      title: "Quantitative Aptitude & Speed Maths Shortcuts",
      subject: "Mathematics",
      level: "SSC / Banking",
      access: "Free",
      pages: "55 Pages PDF",
      summary: "Percentage, ratio, time & work, trigonometry, and data interpretation tricks."
    }
  ],
  mockTests: [
    {
      id: "test-1",
      title: "RRB Station Master & NTPC General Science + GK Mini Mock",
      category: "Railway",
      durationMinutes: 5,
      marksPerQuestion: 2,
      negativeMark: 0.5,
      access: "Free",
      questions: [
        {
          q: "Which gas is primarily responsible for the Bhopal Gas Tragedy (1984)?",
          options: ["Methyl Isocyanate", "Carbon Monoxide", "Phosgene", "Sulphur Dioxide"],
          answer: 0,
          explanation: "Methyl Isocyanate (MIC) leaked from the Union Carbide pesticide plant in Bhopal on December 2-3, 1984."
        },
        {
          q: "What is the SI unit of Electrical Resistivity?",
          options: ["Ohm", "Ohm-meter", "Siemens", "Volt/Ampere"],
          answer: 1,
          explanation: "Resistivity ρ = R·A/L, so its SI unit is Ohm-meter (Ω·m)."
        },
        {
          q: "In SQL, which clause is used to filter aggregated groups?",
          options: ["WHERE", "ORDER BY", "HAVING", "GROUP BY"],
          answer: 2,
          explanation: "HAVING filters records after GROUP BY aggregation, whereas WHERE filters individual rows before grouping."
        },
        {
          q: "Which constitutional amendment lowered the voting age in India from 21 to 18?",
          options: ["42nd Amendment", "44th Amendment", "61st Amendment", "73rd Amendment"],
          answer: 2,
          explanation: "The 61st Constitutional Amendment Act, 1988 reduced the voting age from 21 to 18 years."
        },
        {
          q: "Which metal remains in liquid state at room temperature?",
          options: ["Sodium", "Mercury", "Magnesium", "Aluminium"],
          answer: 1,
          explanation: "Mercury (Hg) is the only metallic element that is liquid at standard room temperature and pressure."
        }
      ]
    },
    {
      id: "test-2",
      title: "Data Analyst SQL & Quantitative Aptitude Readiness Test",
      category: "IT & Private",
      durationMinutes: 6,
      marksPerQuestion: 2,
      negativeMark: 0,
      access: "Free",
      questions: [
        {
          q: "Which SQL JOIN returns all rows from the left table and matched rows from the right table?",
          options: ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "SELF JOIN"],
          answer: 1,
          explanation: "LEFT JOIN preserves all records from the left table and fills unmatched right-side columns with NULL."
        },
        {
          q: "If a product price increases by 25%, by what percent must consumption decrease to keep expenditure unchanged?",
          options: ["20%", "25%", "16.67%", "15%"],
          answer: 0,
          explanation: "Reduction % = [25 / (100 + 25)] × 100 = (25/125) × 100 = 20%."
        },
        {
          q: "Which Python library is primarily used for tabular DataFrame manipulation?",
          options: ["Requests", "Pandas", "Flask", "Pygame"],
          answer: 1,
          explanation: "Pandas provides DataFrame and Series structures for cleaning and analyzing structured data."
        }
      ]
    }
  ],
  roadmaps: [
    {
      id: "rm-1",
      title: "Data Analyst Complete Career Roadmap (2026)",
      level: "Beginner to Job-Ready",
      duration: "16 Weeks",
      steps: [
        "Advanced Excel, Pivot Tables & Data Cleaning",
        "SQL Fundamentals, Joins, CTEs & Window Functions",
        "Python for Data Analysis (Pandas, NumPy, Matplotlib)",
        "Power BI / Tableau Interactive Dashboarding",
        "Statistics, A/B Testing & 3 End-to-End Portfolio Projects"
      ]
    },
    {
      id: "rm-2",
      title: "Full-Stack Web Development Roadmap",
      level: "Beginner to Intermediate",
      duration: "20 Weeks",
      steps: [
        "Semantic HTML5, Responsive CSS3 & Flexbox/Grid",
        "Modern JavaScript (ES6+, Async/Await, DOM APIs)",
        "Git, GitHub Workflows & Static Deployment",
        "React.js Component Architecture & State Management",
        "Node.js, Express, REST APIs & SQL/NoSQL Databases"
      ]
    },
    {
      id: "rm-3",
      title: "RRB Station Master & SSC CGL Integrated Plan",
      level: "Competitive Exam Track",
      duration: "24 Weeks",
      steps: [
        "Quantitative Aptitude Arithmetic & Geometry Foundation",
        "General Science (NCERT Class 9–10 Physics, Chemistry, Bio)",
        "General Awareness, Indian Polity & Current Affairs",
        "Logical Reasoning & Data Sufficiency Drills",
        "50 Full-Length CBT Mock Tests & Weak-Area Analysis"
      ]
    }
  ],
  images: [
    {
      id: "img-1",
      title: "Fourier Series & Epicycles Visual Concept",
      category: "Mathematics",
      resolution: "1920 × 1080 SVG",
      license: "CC-BY Educational",
      svg: `<svg viewBox="0 0 320 140" width="100%" height="130"><circle cx="90" cy="70" r="42" fill="none" stroke="#1d4ed8" stroke-width="2"/><circle cx="132" cy="70" r="18" fill="none" stroke="#0f766e" stroke-width="2"/><line x1="90" y1="70" x2="132" y2="70" stroke="#1e293b" stroke-width="2"/><path d="M150 70 Q 190 20, 230 70 T 310 70" fill="none" stroke="#dc2626" stroke-width="2.5"/></svg>`
    },
    {
      id: "img-2",
      title: "Electrochemical Galvanic Cell Diagram",
      category: "Chemistry",
      resolution: "1920 × 1080 SVG",
      license: "CC-BY Educational",
      svg: `<svg viewBox="0 0 320 140" width="100%" height="130"><rect x="45" y="45" width="70" height="75" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><rect x="205" y="45" width="70" height="75" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><path d="M95 55 L95 25 L225 25 L225 55" fill="none" stroke="#0f766e" stroke-width="5"/><line x1="70" y1="20" x2="250" y2="20" stroke="#111" stroke-width="2"/><text x="58" y="90" font-size="12" fill="#1e3a8a">Zn Anode</text><text x="215" y="90" font-size="12" fill="#92400e">Cu Cathode</text></svg>`
    },
    {
      id: "img-3",
      title: "SQL Join Types Visual Reference",
      category: "Computer Science",
      resolution: "1920 × 1080 SVG",
      license: "CC-BY Educational",
      svg: `<svg viewBox="0 0 320 140" width="100%" height="130"><circle cx="135" cy="70" r="45" fill="rgba(29,78,216,0.28)" stroke="#1d4ed8" stroke-width="2"/><circle cx="185" cy="70" r="45" fill="rgba(15,118,110,0.28)" stroke="#0f766e" stroke-width="2"/><text x="105" y="74" font-size="11" font-weight="bold">LEFT</text><text x="148" y="74" font-size="11" font-weight="bold">INNER</text><text x="195" y="74" font-size="11" font-weight="bold">RIGHT</text></svg>`
    }
  ],
  blogs: [
    {
      id: "blog-1",
      title: "How to Crack RRB Station Master 2026 in Your First Attempt",
      category: "Exam Strategy",
      author: "JobSaarthi Editorial",
      date: "Dec 12, 2026",
      readTime: "6 min read",
      content: "Focus on NCERT Class 10 General Science, daily 30-minute CBT sectional quizzes, and high-accuracy revision of Indian Polity and Railway current affairs."
    },
    {
      id: "blog-2",
      title: "Top 7 SQL & Python Projects That Get Freshers Hired in 2026",
      category: "Career Guidance",
      author: "Tech Career Desk",
      date: "Dec 10, 2026",
      readTime: "8 min read",
      content: "Recruiters value end-to-end data cleaning, cohort retention analysis, and clean GitHub documentation far more than passive certificates."
    },
    {
      id: "blog-3",
      title: "How to Verify International Job Offers & Avoid Visa Scams",
      category: "Global Careers",
      author: "Safety Compliance Team",
      date: "Dec 08, 2026",
      readTime: "5 min read",
      content: "Always verify Recruiting Agent (RA) license numbers on the official MEA eMigrate portal before sharing passport copies or attending overseas interviews."
    }
  ]
};

// State Initialization with localStorage fallback
let appState = {
  jobs: JSON.parse(localStorage.getItem("js_jobs")) || DEFAULT_DATA.jobs,
  examUpdates: JSON.parse(localStorage.getItem("js_exams")) || DEFAULT_DATA.examUpdates,
  materials: DEFAULT_DATA.materials,
  mockTests: DEFAULT_DATA.mockTests,
  roadmaps: DEFAULT_DATA.roadmaps,
  images: DEFAULT_DATA.images,
  blogs: DEFAULT_DATA.blogs,
  user: JSON.parse(localStorage.getItem("js_user")) || null,
  savedJobs: JSON.parse(localStorage.getItem("js_saved_jobs")) || [],
  testHistory: JSON.parse(localStorage.getItem("js_test_history")) || [],
  completedSteps: JSON.parse(localStorage.getItem("js_roadmap_steps")) || {}
};

function saveState() {
  localStorage.setItem("js_jobs", JSON.stringify(appState.jobs));
  localStorage.setItem("js_exams", JSON.stringify(appState.examUpdates));
  localStorage.setItem("js_user", JSON.stringify(appState.user));
  localStorage.setItem("js_saved_jobs", JSON.stringify(appState.savedJobs));
  localStorage.setItem("js_test_history", JSON.stringify(appState.testHistory));
  localStorage.setItem("js_roadmap_steps", JSON.stringify(appState.completedSteps));
}

// Navigation Controller
function navigateTo(viewName) {
  document.querySelectorAll(".view-section").forEach(sec => sec.classList.remove("active"));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.nav === viewName);
  });

  document.getElementById("mainNav").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (viewName === "dashboard") renderDashboard();
}

// Render Homepage Boards
function renderHomeBoards() {
  const jobsList = document.getElementById("homeJobsList");
  const admitList = document.getElementById("homeAdmitList");
  const resultList = document.getElementById("homeResultList");

  jobsList.innerHTML = appState.jobs.slice(0, 6).map(job => `
    <li>
      <a href="#" onclick="openJobDetail('${job.id}'); return false;">${job.title}</a>
      ${job.isNew ? '<span class="badge-new">NEW</span>' : ''}
    </li>
  `).join("");

  admitList.innerHTML = appState.examUpdates
    .filter(e => e.type === "Admit Card")
    .map(ex => `
      <li>
        <a href="${ex.url}" target="_blank" rel="noopener">${ex.title}</a>
        ${ex.isNew ? '<span class="badge-new">LIVE</span>' : ''}
      </li>
    `).join("");

  resultList.innerHTML = appState.examUpdates
    .filter(e => e.type === "Result" || e.type === "Answer Key")
    .map(ex => `
      <li>
        <a href="${ex.url}" target="_blank" rel="noopener">${ex.title}</a>
        ${ex.isNew ? '<span class="badge-new">NEW</span>' : ''}
      </li>
    `).join("");

  const preview = document.getElementById("homeTestsPreview");
  preview.innerHTML = appState.mockTests.map(test => `
    <div class="item-card">
      <div>
        <div class="card-tags">
          <span class="tag tag-govt">${test.category}</span>
          <span class="tag tag-free">${test.access}</span>
        </div>
        <h3 style="margin-top:10px;">${test.title}</h3>
        <p class="meta-list" style="margin-top:6px;">
          <span>⏱️ Duration: ${test.durationMinutes} Mins | 📝 ${test.questions.length} MCQs</span>
        </p>
      </div>
      <button class="btn btn-primary" onclick="navigateTo('mock-tests'); startMockTest('${test.id}');">Start Mock Test</button>
    </div>
  `).join("");
}

// Render Jobs Portal
function renderJobs() {
  const search = document.getElementById("jobSearchInput").value.toLowerCase();
  const cat = document.getElementById("jobCategoryFilter").value;
  const qual = document.getElementById("jobQualFilter").value;
  const loc = document.getElementById("jobLocFilter").value;

  const filtered = appState.jobs.filter(j => {
    const matchText = j.title.toLowerCase().includes(search) || j.department.toLowerCase().includes(search);
    const matchCat = cat === "ALL" || j.category === cat;
    const matchQual = qual === "ALL" || j.qualification.includes(qual);
    const matchLoc = loc === "ALL" || j.location.includes(loc);
    return matchText && matchCat && matchQual && matchLoc;
  });

  const container = document.getElementById("jobsListContainer");
  if (!filtered.length) {
    container.innerHTML = `<p>No matching jobs found. Try clearing your filters.</p>`;
    return;
  }

  container.innerHTML = filtered.map(job => {
    const isSaved = appState.savedJobs.includes(job.id);
    const tagClass = job.category === "Govt" ? "tag-govt" : job.category === "Private" ? "tag-private" : "tag-intl";
    return `
      <div class="item-card">
        <div>
          <div class="card-tags">
            <span class="tag ${tagClass}">${job.category} Job</span>
            <span class="tag tag-free">${job.location}</span>
          </div>
          <h3 style="margin:10px 0 6px;">${job.title}</h3>
          <div class="meta-list">
            <span>🏛️ <strong>Org:</strong> ${job.department}</span>
            <span>🎓 <strong>Qualification:</strong> ${job.qualification}</span>
            <span>👥 <strong>Vacancies:</strong> ${job.vacancies}</span>
            <span>📅 <strong>Last Date:</strong> ${job.deadline}</span>
          </div>
        </div>
        <div class="card-actions">
          <button class="btn btn-primary" onclick="openJobDetail('${job.id}')">View Details & Apply</button>
          <button class="btn btn-outline" onclick="toggleSaveJob('${job.id}')">${isSaved ? "★ Saved" : "☆ Save"}</button>
        </div>
      </div>
    `;
  }).join("");
}

function openJobDetail(jobId) {
  const job = appState.jobs.find(j => j.id === jobId);
  if (!job) return;
  const modal = document.getElementById("detailModal");
  document.getElementById("detailModalContent").innerHTML = `
    <span class="tag tag-govt">${job.category} Recruitment</span>
    <h2 style="margin:10px 0;">${job.title}</h2>
    <p style="color:#475569; margin-bottom:16px;">${job.description}</p>
    <div class="meta-list" style="background:#f8fafc; padding:14px; border-radius:8px; margin-bottom:18px;">
      <span><strong>Department / Company:</strong> ${job.department}</span>
      <span><strong>Total Vacancies:</strong> ${job.vacancies}</span>
      <span><strong>Eligibility:</strong> ${job.qualification}</span>
      <span><strong>Pay Scale / Package:</strong> ${job.salary}</span>
      <span><strong>Job Location:</strong> ${job.location}</span>
      <span><strong>Application Deadline:</strong> ${job.deadline}</span>
    </div>
    <div class="card-actions">
      <a href="${job.applyUrl}" target="_blank" rel="noopener" class="btn btn-primary">Apply on Official Website ↗</a>
      <button class="btn btn-outline" onclick="toggleSaveJob('${job.id}'); closeModal('detailModal');">Bookmark Job</button>
    </div>
  `;
  modal.style.display = "grid";
}

function toggleSaveJob(jobId) {
  if (appState.savedJobs.includes(jobId)) {
    appState.savedJobs = appState.savedJobs.filter(id => id !== jobId);
  } else {
    appState.savedJobs.push(jobId);
  }
  saveState();
  renderJobs();
  if (document.getElementById("view-dashboard").classList.contains("active")) renderDashboard();
}

// Render Exam Updates (Admit Cards, Results, Keys)
function renderExamUpdates(filterType = "all") {
  const container = document.getElementById("examUpdatesContainer");
  const list = filterType === "all"
    ? appState.examUpdates
    : appState.examUpdates.filter(e => e.type === filterType);

  container.innerHTML = list.map(ex => `
    <div class="item-card">
      <div>
        <div class="card-tags">
          <span class="tag tag-govt">${ex.type}</span>
          <span class="tag tag-free">${ex.date}</span>
        </div>
        <h3 style="margin:10px 0 6px;">${ex.title}</h3>
        <p class="meta-list">Conducting Authority: <strong>${ex.org}</strong></p>
      </div>
      <a href="${ex.url}" target="_blank" rel="noopener" class="btn btn-primary">Open Official Portal ↗</a>
    </div>
  `).join("");
}

// Render Study Materials
function renderMaterials() {
  const sub = document.getElementById("materialSubjectFilter").value;
  const acc = document.getElementById("materialAccessFilter").value;
  const list = appState.materials.filter(m =>
    (sub === "ALL" || m.subject === sub) && (acc === "ALL" || m.access === acc)
  );

  document.getElementById("materialsContainer").innerHTML = list.map(m => `
    <div class="item-card">
      <div>
        <div class="card-tags">
          <span class="tag tag-govt">${m.subject}</span>
          <span class="tag ${m.access === 'Free' ? 'tag-free' : 'tag-premium'}">${m.access}</span>
        </div>
        <h3 style="margin:10px 0 6px;">${m.title}</h3>
        <p style="font-size:0.88rem; color:#475569;">${m.summary}</p>
        <p class="meta-list" style="margin-top:8px;">📄 ${m.pages} • 🎯 ${m.level}</p>
      </div>
      <button class="btn btn-primary" onclick="downloadMaterialNote('${m.id}')">Download Study PDF</button>
    </div>
  `).join("");
}

function downloadMaterialNote(id) {
  const mat = appState.materials.find(m => m.id === id);
  if (!mat) return;
  if (mat.access === "Premium" && (!appState.user || appState.user.plan !== "Premium")) {
    alert("This is a Premium Study Note. Upgrade to Premium in your Student Dashboard for instant access!");
    return;
  }
  const blob = new Blob([`JOBSAARTHI STUDY NOTE\n\nTitle: ${mat.title}\nSubject: ${mat.subject}\nLevel: ${mat.level}\n\nSummary:\n${mat.summary}`], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${mat.title.replace(/\s+/g, "_")}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

// CBT MOCK TEST ENGINE
let activeTestState = null;
let timerInterval = null;

function renderMockTestsList() {
  document.getElementById("mockTestsContainer").innerHTML = appState.mockTests.map(t => `
    <div class="item-card">
      <div>
        <div class="card-tags">
          <span class="tag tag-govt">${t.category}</span>
          <span class="tag tag-free">${t.access}</span>
        </div>
        <h3 style="margin:10px 0 6px;">${t.title}</h3>
        <div class="meta-list">
          <span>📝 Questions: ${t.questions.length} MCQs</span>
          <span>⏱️ Duration: ${t.durationMinutes} Minutes</span>
          <span>✅ Marking: +${t.marksPerQuestion} / -${t.negativeMark}</span>
        </div>
      </div>
      <button class="btn btn-primary" onclick="startMockTest('${t.id}')">Launch CBT Test</button>
    </div>
  `).join("");
}

function startMockTest(testId) {
  const test = appState.mockTests.find(t => t.id === testId);
  if (!test) return;

  activeTestState = {
    test,
    currentIndex: 0,
    answers: new Array(test.questions.length).fill(null),
    marked: new Array(test.questions.length).fill(false),
    secondsLeft: test.durationMinutes * 60
  };

  document.getElementById("testListWrapper").style.display = "none";
  document.getElementById("testResultSummary").style.display = "none";
  document.getElementById("activeTestRunner").style.display = "block";
  document.getElementById("runnerTestTitle").textContent = test.title;

  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    activeTestState.secondsLeft--;
    const mins = Math.floor(activeTestState.secondsLeft / 60);
    const secs = activeTestState.secondsLeft % 60;
    document.getElementById("runnerTimer").textContent = `⏱️ ${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    if (activeTestState.secondsLeft <= 0) submitMockTest();
  }, 1000);

  renderCurrentQuestion();
}

function renderCurrentQuestion() {
  const { test, currentIndex, answers, marked } = activeTestState;
  const qObj = test.questions[currentIndex];

  document.getElementById("runnerQuestionCounter").textContent = `Question ${currentIndex + 1} of ${test.questions.length}`;
  document.getElementById("runnerQuestionText").textContent = `Q${currentIndex + 1}. ${qObj.q}`;

  document.getElementById("runnerOptionsList").innerHTML = qObj.options.map((opt, idx) => `
    <div class="option-item ${answers[currentIndex] === idx ? "selected" : ""}" onclick="selectOption(${idx})">
      <strong>(${String.fromCharCode(65 + idx)})</strong> <span>${opt}</span>
    </div>
  `).join("");

  document.getElementById("questionPalette").innerHTML = test.questions.map((_, idx) => {
    let cls = "palette-num";
    if (idx === currentIndex) cls += " current";
    if (marked[idx]) cls += " review";
    else if (answers[idx] !== null) cls += " answered";
    return `<button class="${cls}" onclick="jumpToQuestion(${idx})">${idx + 1}</button>`;
  }).join("");
}

function selectOption(optIdx) {
  activeTestState.answers[activeTestState.currentIndex] = optIdx;
  renderCurrentQuestion();
}

function jumpToQuestion(idx) {
  activeTestState.currentIndex = idx;
  renderCurrentQuestion();
}

function submitMockTest() {
  clearInterval(timerInterval);
  const { test, answers } = activeTestState;
  let correct = 0, wrong = 0, skipped = 0;

  test.questions.forEach((q, idx) => {
    if (answers[idx] === null) skipped++;
    else if (answers[idx] === q.answer) correct++;
    else wrong++;
  });

  const score = (correct * test.marksPerQuestion) - (wrong * test.negativeMark);
  const maxScore = test.questions.length * test.marksPerQuestion;

  appState.testHistory.unshift({
    testTitle: test.title,
    score: `${score} / ${maxScore}`,
    accuracy: `${Math.round((correct / test.questions.length) * 100)}%`,
    date: new Date().toLocaleDateString()
  });
  saveState();

  document.getElementById("activeTestRunner").style.display = "none";
  const resBox = document.getElementById("testResultSummary");
  resBox.style.display = "block";
  resBox.innerHTML = `
    <h2>🎯 Examination Scorecard: ${test.title}</h2>
    <div class="stats-grid" style="margin-top:16px;">
      <div class="stat-card"><h3>${score} / ${maxScore}</h3><p>Final Score</p></div>
      <div class="stat-card"><h3>${correct} ✅ / ${wrong} ❌</h3><p>Correct vs Incorrect</p></div>
      <div class="stat-card"><h3>${Math.round((correct / test.questions.length) * 100)}%</h3><p>Accuracy</p></div>
    </div>
    <h3 style="margin:18px 0 10px;">Detailed Solutions & Explanations</h3>
    ${test.questions.map((q, idx) => `
      <div style="padding:12px; border:1px solid #e2e8f0; border-radius:8px; margin-bottom:10px;">
        <strong>Q${idx + 1}: ${q.q}</strong><br/>
        <span style="color:#059669;">Correct Answer: ${q.options[q.answer]}</span> | 
        <span>Your Answer: ${answers[idx] !== null ? q.options[answers[idx]] : "Skipped"}</span>
        <p style="font-size:0.86rem; color:#475569; margin-top:4px;">💡 ${q.explanation}</p>
      </div>
    `).join("")}
    <button class="btn btn-primary" onclick="resetTestView()">← Back to All Mock Tests</button>
  `;
}

function resetTestView() {
  document.getElementById("testResultSummary").style.display = "none";
  document.getElementById("testListWrapper").style.display = "block";
}

// Render Course Roadmaps
function renderRoadmaps() {
  document.getElementById("roadmapsContainer").innerHTML = appState.roadmaps.map(rm => {
    const doneCount = rm.steps.filter((_, i) => appState.completedSteps[`${rm.id}-${i}`]).length;
    const pct = Math.round((doneCount / rm.steps.length) * 100);
    return `
      <div class="item-card">
        <div>
          <div class="card-tags">
            <span class="tag tag-govt">${rm.level}</span>
            <span class="tag tag-free">⏳ ${rm.duration}</span>
          </div>
          <h3 style="margin:10px 0 6px;">${rm.title}</h3>
          <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
          <small style="color:#64748b;">Progress: ${pct}% (${doneCount}/${rm.steps.length} milestones completed)</small>
          <div style="margin-top:12px;">
            ${rm.steps.map((step, idx) => {
              const key = `${rm.id}-${idx}`;
              const checked = !!appState.completedSteps[key];
              return `
                <label class="roadmap-step">
                  <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleRoadmapStep('${key}')" />
                  <span style="${checked ? 'text-decoration:line-through; color:#64748b;' : ''}">${step}</span>
                </label>
              `;
            }).join("")}
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function toggleRoadmapStep(key) {
  appState.completedSteps[key] = !appState.completedSteps[key];
  saveState();
  renderRoadmaps();
}

// Render Image Library
function renderImages() {
  document.getElementById("imagesContainer").innerHTML = appState.images.map(img => `
    <div class="item-card">
      <div>
        <div class="diagram-preview">${img.svg}</div>
        <div class="card-tags" style="margin-top:12px;">
          <span class="tag tag-govt">${img.category}</span>
          <span class="tag tag-free">${img.license}</span>
        </div>
        <h3 style="margin:8px 0 4px;">${img.title}</h3>
        <small style="color:#64748b;">Resolution: ${img.resolution}</small>
      </div>
      <button class="btn btn-outline" onclick="downloadSvgImage('${img.id}')">Download SVG Diagram</button>
    </div>
  `).join("");
}

function downloadSvgImage(id) {
  const img = appState.images.find(i => i.id === id);
  if (!img) return;
  const blob = new Blob([img.svg], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${img.title.replace(/\s+/g, "_")}.svg`;
  a.click();
  URL.revokeObjectURL(url);
}

// Render Blogs
function renderBlogs() {
  document.getElementById("blogsContainer").innerHTML = appState.blogs.map(b => `
    <div class="item-card">
      <div>
        <div class="card-tags">
          <span class="tag tag-govt">${b.category}</span>
          <span class="tag tag-free">${b.readTime}</span>
        </div>
        <h3 style="margin:10px 0 6px;">${b.title}</h3>
        <p style="font-size:0.88rem; color:#475569;">${b.content}</p>
        <p class="meta-list" style="margin-top:10px;">✍️ ${b.author} • 📅 ${b.date}</p>
      </div>
    </div>
  `).join("");
}

// Render User Dashboard
function renderDashboard() {
  if (!appState.user) {
    document.getElementById("authModal").style.display = "grid";
    return;
  }
  document.getElementById("dashUserName").textContent = `Welcome, ${appState.user.name}`;
  document.getElementById("dashUserMeta").textContent = `${appState.user.email} • Track: ${appState.user.interest}`;
  document.getElementById("dashPlanBadge").textContent = `${appState.user.plan || "Free"} Member`;

  document.getElementById("statSavedJobs").textContent = appState.savedJobs.length;
  document.getElementById("statTestsTaken").textContent = appState.testHistory.length;
  const doneSteps = Object.values(appState.completedSteps).filter(Boolean).length;
  document.getElementById("statRoadmapSteps").textContent = doneSteps;

  const savedContainer = document.getElementById("dashSavedJobsList");
  const savedObjs = appState.jobs.filter(j => appState.savedJobs.includes(j.id));
  savedContainer.innerHTML = savedObjs.length
    ? savedObjs.map(j => `<div style="padding:8px 0; border-bottom:1px solid #e2e8f0;"><strong>${j.title}</strong><br/><small>${j.department} • Deadline: ${j.deadline}</small></div>`).join("")
    : `<p style="color:#64748b; margin-top:8px;">No bookmarked jobs yet. Save vacancies from the Jobs tab.</p>`;

  const histContainer = document.getElementById("dashTestHistoryList");
  histContainer.innerHTML = appState.testHistory.length
    ? appState.testHistory.map(h => `<div style="padding:8px 0; border-bottom:1px solid #e2e8f0;"><strong>${h.testTitle}</strong><br/><small>Score: ${h.score} | Accuracy: ${h.accuracy} (${h.date})</small></div>`).join("")
    : `<p style="color:#64748b; margin-top:8px;">No mock tests taken yet. Start a test to track your accuracy.</p>`;
}

function updateAuthUI() {
  const loginBtn = document.getElementById("loginModalBtn");
  const dashBtn = document.getElementById("dashboardNavBtn");
  if (appState.user) {
    loginBtn.style.display = "none";
    dashBtn.style.display = "inline-flex";
    dashBtn.textContent = `👤 ${appState.user.name.split(" ")[0]}`;
  } else {
    loginBtn.style.display = "inline-flex";
    dashBtn.style.display = "none";
  }
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}

// Event Listeners Setup
document.addEventListener("DOMContentLoaded", () => {
  renderHomeBoards();
  renderJobs();
  renderExamUpdates();
  renderMaterials();
  renderMockTestsList();
  renderRoadmaps();
  renderImages();
  renderBlogs();
  updateAuthUI();

  // Navigation Clicks
  document.querySelectorAll("[data-nav]").forEach(el => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const target = el.dataset.nav;
      navigateTo(target);
      if (el.dataset.filter) {
        document.getElementById("jobCategoryFilter").value = el.dataset.filter;
        renderJobs();
      }
    });
  });

  // Mobile Menu
  document.getElementById("mobileToggle").addEventListener("click", () => {
    document.getElementById("mainNav").classList.toggle("open");
  });

  // Global Search
  document.getElementById("globalSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = document.getElementById("globalSearchInput").value.trim();
    const mod = document.getElementById("globalSearchModule").value;
    if (mod === "materials") {
      navigateTo("materials");
    } else if (mod === "tests") {
      navigateTo("mock-tests");
    } else if (mod === "roadmaps") {
      navigateTo("roadmaps");
    } else if (mod === "blogs") {
      navigateTo("blogs");
    } else {
      document.getElementById("jobSearchInput").value = q;
      navigateTo("jobs");
      renderJobs();
    }
  });

  // Job Filters
  ["jobSearchInput", "jobCategoryFilter", "jobQualFilter", "jobLocFilter"].forEach(id => {
    document.getElementById(id).addEventListener("input", renderJobs);
  });

  // Exam Tabs
  document.querySelectorAll("[data-exam-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-exam-tab]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderExamUpdates(btn.dataset.examTab);
    });
  });

  // Material Filters
  ["materialSubjectFilter", "materialAccessFilter"].forEach(id => {
    document.getElementById(id).addEventListener("change", renderMaterials);
  });

  // Mock Test Navigation
  document.getElementById("prevQuestionBtn").addEventListener("click", () => {
    if (activeTestState.currentIndex > 0) jumpToQuestion(activeTestState.currentIndex - 1);
  });
  document.getElementById("nextQuestionBtn").addEventListener("click", () => {
    if (activeTestState.currentIndex < activeTestState.test.questions.length - 1) {
      jumpToQuestion(activeTestState.currentIndex + 1);
    }
  });
  document.getElementById("markReviewBtn").addEventListener("click", () => {
    activeTestState.marked[activeTestState.currentIndex] = !activeTestState.marked[activeTestState.currentIndex];
    renderCurrentQuestion();
  });
  document.getElementById("submitTestBtn").addEventListener("click", submitMockTest);

  // Auth & Dashboard
  document.getElementById("loginModalBtn").addEventListener("click", () => {
    document.getElementById("authModal").style.display = "grid";
  });
  document.getElementById("dashboardNavBtn").addEventListener("click", () => navigateTo("dashboard"));

  document.getElementById("authForm").addEventListener("submit", (e) => {
    e.preventDefault();
    appState.user = {
      name: document.getElementById("authName").value.trim(),
      email: document.getElementById("authEmail").value.trim(),
      interest: document.getElementById("authInterest").value,
      plan: "Free"
    };
    saveState();
    updateAuthUI();
    closeModal("authModal");
    navigateTo("dashboard");
  });

  document.getElementById("upgradePremiumBtn").addEventListener("click", () => {
    if (!appState.user) return;
    appState.user.plan = "Premium";
    saveState();
    renderDashboard();
    alert("Upgraded to JobSaarthi Premium! All Premium Study Notes and Mock Tests are now unlocked.");
  });

  document.getElementById("logoutBtn").addEventListener("click", () => {
    appState.user = null;
    saveState();
    updateAuthUI();
    navigateTo("home");
  });

  // Admin Panel Navigation & Forms
  document.getElementById("openAdminBtn").addEventListener("click", () => navigateTo("admin"));

  document.getElementById("adminAddJobForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const newJob = {
      id: "job-" + Date.now(),
      title: document.getElementById("newJobTitle").value.trim(),
      category: document.getElementById("newJobCategory").value,
      department: document.getElementById("newJobDept").value.trim(),
      qualification: document.getElementById("newJobQual").value.trim(),
      vacancies: document.getElementById("newJobVacancies").value.trim(),
      salary: "As per official notification",
      location: document.getElementById("newJobLocation").value.trim(),
      deadline: document.getElementById("newJobDeadline").value,
      isNew: true,
      applyUrl: document.getElementById("newJobLink").value.trim(),
      description: "Published via JobSaarthi Central Admin CMS."
    };
    appState.jobs.unshift(newJob);
    saveState();
    renderHomeBoards();
    renderJobs();
    e.target.reset();
    alert("Job vacancy published live to Homepage & Jobs Portal!");
  });

  document.getElementById("adminAddExamForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const newExam = {
      id: "ex-" + Date.now(),
      title: document.getElementById("newExamTitle").value.trim(),
      type: document.getElementById("newExamType").value,
      org: document.getElementById("newExamOrg").value.trim(),
      date: "Just Released",
      isNew: true,
      url: document.getElementById("newExamLink").value.trim()
    };
    appState.examUpdates.unshift(newExam);
    saveState();
    renderHomeBoards();
    renderExamUpdates();
    e.target.reset();
    alert("Examination update published live!");
  });

  // Close Modals
  document.getElementById("closeDetailModal").addEventListener("click", () => closeModal("detailModal"));
  document.getElementById("closeAuthModal").addEventListener("click", () => closeModal("authModal"));
});
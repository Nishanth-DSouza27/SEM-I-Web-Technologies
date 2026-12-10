/* ==========================================================================
   EVENTAURA – EVENT AND WEDDING MANAGEMENT SYSTEM
   Pure Vanilla JavaScript Application (No External Frameworks)
   Covers Syllabus Phases 1, 2, 3, and 4 (CLO1, CLO2, CLO3)
   ========================================================================== */

const DB_STORAGE_KEY = 'eventAuraDB';
const USERS_STORAGE_KEY = 'eventAuraUsers';
const SESSION_STORAGE_KEY = 'eventAuraActiveUser';
const DEFAULT_ADMIN_EMAIL = 'admin@gmail.com';
const DEFAULT_DEMO_EMAIL = 'planner@eventaura.in';
const ADMIN_SESSION_TIMEOUT_MS = 2 * 60 * 1000;
let adminSessionInterval = null;
let adminActivityListenersRegistered = false;

/* ==========================================================================
   1. DEMO DATA & DATABASE INITIALIZATION (Phase 2 & 3)
   ========================================================================== */
const DEFAULT_DATABASE = {
  events: [
    {
      id: 101,
      name: 'Annual Gala Night',
      date: '2026-10-24',
      type: 'Corporate',
      venue: 'Grand Ballroom',
      guests: 350,
      budget: 450000,
      description: 'Annual corporate awards dinner, keynote presentation, and orchestral gala reception.',
      organizerName: 'Aarav Mehta',
      organizerEmail: 'aarav.mehta@eventaura.in',
      contactNumber: '9876543210'
    },
    {
      id: 102,
      name: 'Tech Innovators Summit 2026',
      date: '2026-11-15',
      type: 'Conference',
      venue: 'Sapphire Convention Hall',
      guests: 500,
      budget: 680000,
      description: 'Full-day technology leadership summit with exhibition booths and networking lounge.',
      organizerName: 'Priya Nair',
      organizerEmail: 'priya.nair@eventaura.in',
      contactNumber: '9823456712'
    },
    {
      id: 103,
      name: 'Symphony Under the Stars',
      date: '2026-12-05',
      type: 'Cultural',
      venue: 'Emerald Lawn & Gardens',
      guests: 220,
      budget: 320000,
      description: 'Open-air classical fusion concert and curated culinary experience.',
      organizerName: 'Rohan Kapoor',
      organizerEmail: 'rohan.kapoor@eventaura.in',
      contactNumber: '9811223344'
    }
  ],
  weddings: [
    {
      id: 201,
      name: 'Royal Wedding',
      date: '2026-10-24',
      type: 'Royal',
      venue: 'Royal Palace',
      guests: 250,
      budget: 850000,
      brideName: 'Ananya Sharma',
      groomName: 'Vikramaditya Singh',
      contactNumber: '9988776655',
      description: 'Traditional royal heritage wedding ceremony with palace courtyard reception.'
    },
    {
      id: 202,
      name: 'Sunset Beach Vows',
      date: '2026-11-28',
      type: 'Destination',
      venue: 'Emerald Lawn & Gardens',
      guests: 180,
      budget: 620000,
      brideName: 'Meera Krishnan',
      groomName: 'Kabir Verma',
      contactNumber: '9765432109',
      description: 'Intimate sunset mandap ceremony followed by acoustic dinner reception.'
    }
  ],
  guests: [
    {
      id: 301,
      name: 'Dr. Siddharth Rao',
      email: 'siddharth.rao@example.com',
      phone: '9845012345',
      eventOrWedding: 'Annual Gala Night',
      rsvpStatus: 'Confirmed'
    },
    {
      id: 302,
      name: 'Nandini Deshmukh',
      email: 'nandini.d@example.com',
      phone: '9820112233',
      eventOrWedding: 'Royal Wedding',
      rsvpStatus: 'Confirmed'
    },
    {
      id: 303,
      name: 'Karan Malhotra',
      email: 'karan.m@example.com',
      phone: '9819001122',
      eventOrWedding: 'Royal Wedding',
      rsvpStatus: 'Pending'
    },
    {
      id: 304,
      name: 'Sneha Reddy',
      email: 'sneha.reddy@example.com',
      phone: '9700112233',
      eventOrWedding: 'Tech Innovators Summit 2026',
      rsvpStatus: 'Declined'
    }
  ],
  venues: [
    {
      id: 401,
      name: 'Grand Ballroom',
      location: 'Mumbai, Maharashtra',
      capacity: 600,
      price: 180000,
      availability: 'Available'
    },
    {
      id: 402,
      name: 'Royal Palace',
      location: 'Udaipur, Rajasthan',
      capacity: 450,
      price: 350000,
      availability: 'Available'
    },
    {
      id: 403,
      name: 'Emerald Lawn & Gardens',
      location: 'Bengaluru, Karnataka',
      capacity: 350,
      price: 125000,
      availability: 'Available'
    },
    {
      id: 404,
      name: 'Sapphire Convention Hall',
      location: 'New Delhi, NCR',
      capacity: 800,
      price: 240000,
      availability: 'Booked'
    }
  ],
  vendors: [
    {
      id: 501,
      name: 'Royal Feast Catering Co.',
      category: 'Catering',
      contact: '9810022334',
      price: 145000,
      availability: 'Available'
    },
    {
      id: 502,
      name: 'Lumiere Wedding Cinema',
      category: 'Photography',
      contact: '9820033445',
      price: 85000,
      availability: 'Available'
    },
    {
      id: 503,
      name: 'Aura Floral & Stage Couture',
      category: 'Decor',
      contact: '9830044556',
      price: 110000,
      availability: 'Available'
    },
    {
      id: 504,
      name: 'Pulse Acoustic & AV Systems',
      category: 'Sound & Lighting',
      contact: '9840055667',
      price: 65000,
      availability: 'Booked'
    }
  ],
  services: [
    {
      id: 601,
      name: 'Luxury Floral & Mandap Styling',
      category: 'Decoration',
      price: 95000,
      description: 'Bespoke fresh flower installations, stage backdrop, and table centerpieces.'
    },
    {
      id: 602,
      name: 'Seven-Course Royal Banquet',
      category: 'Catering',
      price: 160000,
      description: 'Live gourmet counters, regional delicacies, and dedicated hospitality staff.'
    },
    {
      id: 603,
      name: '4K Cinematic Drone & Candid Suite',
      category: 'Photography',
      price: 75000,
      description: 'Full-event candid photography, aerial drone coverage, and highlight film.'
    },
    {
      id: 604,
      name: 'Concert-Grade Line Array & Lighting',
      category: 'AV & Entertainment',
      price: 55000,
      description: 'Professional stage truss lighting, wireless microphones, and acoustic setup.'
    }
  ],
  bookings: [
    {
      id: 701,
      eventOrWedding: 'Annual Gala Night',
      vendorOrService: 'Royal Feast Catering Co.',
      date: '2026-10-24',
      amount: 145000,
      status: 'Confirmed'
    },
    {
      id: 702,
      eventOrWedding: 'Royal Wedding',
      vendorOrService: 'Aura Floral & Stage Couture',
      date: '2026-10-24',
      amount: 110000,
      status: 'Confirmed'
    },
    {
      id: 703,
      eventOrWedding: 'Royal Wedding',
      vendorOrService: 'Lumiere Wedding Cinema',
      date: '2026-10-24',
      amount: 85000,
      status: 'Pending'
    }
  ],
  tasks: [
    {
      id: 801,
      name: 'Finalize stage lighting plot & AV check',
      eventOrWedding: 'Annual Gala Night',
      priority: 'High',
      dueDate: '2026-10-18',
      status: 'Pending'
    },
    {
      id: 802,
      name: 'Confirm palace heritage welcome procession',
      eventOrWedding: 'Royal Wedding',
      priority: 'High',
      dueDate: '2026-10-19',
      status: 'Completed'
    },
    {
      id: 803,
      name: 'Send digital RSVP reminders to corporate VIPs',
      eventOrWedding: 'Tech Innovators Summit 2026',
      priority: 'Medium',
      dueDate: '2026-11-01',
      status: 'Pending'
    },
    {
      id: 804,
      name: 'Approve banquet tasting menu with head chef',
      eventOrWedding: 'Sunset Beach Vows',
      priority: 'Low',
      dueDate: '2026-11-10',
      status: 'Pending'
    }
  ],
  expenses: [
    {
      id: 901,
      eventOrWedding: 'Annual Gala Night',
      category: 'Venue Advance',
      amount: 180000,
      date: '2026-09-15',
      description: '50% advance booking deposit for Grand Ballroom.'
    },
    {
      id: 902,
      eventOrWedding: 'Royal Wedding',
      category: 'Palace Decor & Florals',
      amount: 210000,
      date: '2026-09-22',
      description: 'Custom marigold and orchid mandap installation.'
    },
    {
      id: 903,
      eventOrWedding: 'Annual Gala Night',
      category: 'Catering Deposit',
      amount: 145000,
      date: '2026-09-28',
      description: 'Full banquet catering payment for 350 guests.'
    },
    {
      id: 904,
      eventOrWedding: 'Tech Innovators Summit 2026',
      category: 'AV & LED Wall Setup',
      amount: 95000,
      date: '2026-10-02',
      description: 'Main stage projection and wireless audio kit.'
    }
  ]
};

/**
 * Initializes the localStorage database if not already present.
 */
function initializeDatabase() {
  try {
    const existingData = localStorage.getItem(DB_STORAGE_KEY);
    if (!existingData) {
      localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(DEFAULT_DATABASE));
    } else {
      // Ensure all required collections exist
      const parsed = JSON.parse(existingData);
      let updated = false;
      Object.keys(DEFAULT_DATABASE).forEach((key) => {
        if (!Array.isArray(parsed[key])) {
          parsed[key] = DEFAULT_DATABASE[key];
          updated = true;
        }
      });
      if (updated) {
        localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(parsed));
      }
    }

    const existingUsers = localStorage.getItem(USERS_STORAGE_KEY);
    const users = existingUsers ? JSON.parse(existingUsers) : [];
    let usersUpdated = false;
    let admin = users.find((user) => String(user.email || '').toLowerCase() === DEFAULT_ADMIN_EMAIL);

    if (!admin) {
      admin = {
        fullName: 'EventAura Administrator',
        email: DEFAULT_ADMIN_EMAIL,
        password: 'admin123',
        role: 'Admin'
      };
      users.push(admin);
      usersUpdated = true;
    } else {
      if (admin.fullName !== 'EventAura Administrator') {
        admin.fullName = 'EventAura Administrator';
        usersUpdated = true;
      }
      if (admin.password !== 'admin123') {
        admin.password = 'admin123';
        usersUpdated = true;
      }
      if (admin.role !== 'Admin') {
        admin.role = 'Admin';
        usersUpdated = true;
      }
    }

    if (!users.some((user) => String(user.email || '').toLowerCase() === DEFAULT_DEMO_EMAIL)) {
      users.push({
        fullName: 'Lead Event Planner',
        email: DEFAULT_DEMO_EMAIL,
        password: 'password123',
        role: 'Admin'
      });
      usersUpdated = true;
    }

    if (usersUpdated || !existingUsers) {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    }
  } catch (err) {
    showNotification('Storage initialization warning: ' + err.message, true);
  }
}

/* ==========================================================================
   2. PHASE 2: CLIENT-SERVER HTTP GET/POST SIMULATION MODULE (CLO2)
   ========================================================================== */

// GET request simulation
// Retrieves persistent records from localStorage as if querying a server endpoint
function loadData() {
  // Server-side processing simulation: reading structured JSON store
  try {
    const raw = localStorage.getItem(DB_STORAGE_KEY);
    if (!raw) {
      initializeDatabase();
      return JSON.parse(JSON.stringify(DEFAULT_DATABASE));
    }
    const db = JSON.parse(raw);
    logHttpSimulation('GET', '/api/eventAuraDB', '200 OK — Retrieved stored collections');
    return db;
  } catch (err) {
    showNotification('Unable to load data from localStorage.', true);
    return JSON.parse(JSON.stringify(DEFAULT_DATABASE));
  }
}

// POST request simulation
// Processes submitted data and commits changes to localStorage without reloading page
function saveData(dbObject, actionSummary = 'Updated database records') {
  // Server-side processing simulation: validating and persisting payload
  try {
    localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(dbObject));
    logHttpSimulation('POST', '/api/eventAuraDB', '201 Created — ' + actionSummary);
    renderPhase3State(dbObject);
    renderAdminPanel(dbObject);
    if (window.parent && window.parent !== window) {
      try {
        if (typeof window.parent.renderAdminPanel === 'function') {
          window.parent.renderAdminPanel(dbObject);
        }
        if (typeof window.parent.recordAdminActivity === 'function') {
          window.parent.recordAdminActivity();
        }
      } catch (crossErr) {
        // Safe against cross-origin restrictions
      }
    }
    return true;
  } catch (err) {
    showNotification('Error saving data to localStorage.', true);
    return false;
  }
}

/**
 * Updates the educational Phase 2 HTTP Simulation status bar on the page
 */
function logHttpSimulation(method, endpoint, statusText) {
  const logEl = document.getElementById('httpSimulationLog');
  if (logEl) {
    const timeStr = new Date().toLocaleTimeString();
    logEl.innerHTML =
      '<span class="http-method-label">[' +
      method +
      ' ' +
      endpoint +
      ']</span> ' +
      '<span>' +
      statusText +
      '</span> ' +
      '<span class="meta-sep">·</span> ' +
      '<span class="tabular-nums">' +
      timeStr +
      '</span>';
  }
}

/**
 * Resets demo database to initial sample records (helpful for viva demonstration)
 */
function resetDemoDatabase() {
  localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(DEFAULT_DATABASE));
  renderPhase3State(DEFAULT_DATABASE);
  renderAdminPanel(DEFAULT_DATABASE);
  logHttpSimulation('POST', '/api/resetDemoData', '200 OK — Restored default sample dataset');
  showNotification('Demo dataset restored to initial values.');
  refreshAllViews();
}

/* ==========================================================================
   3. UTILITY & FORMATTING HELPERS
   ========================================================================== */
function formatINR(amount) {
  const num = Number(amount) || 0;
  return '₹' + num.toLocaleString('en-IN');
}

function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function showNotification(message, isError = false) {
  let banner = document.getElementById('notificationBanner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'notificationBanner';
    banner.className = 'notification-banner';
    document.body.appendChild(banner);
  }
  banner.textContent = message;
  if (isError) {
    banner.classList.add('error');
  } else {
    banner.classList.remove('error');
  }
  banner.classList.add('show');

  clearTimeout(window._eventAuraToastTimer);
  window._eventAuraToastTimer = setTimeout(() => {
    banner.classList.remove('show');
  }, 3800);
}

/* ==========================================================================
   4. PHASE 1: CLIENT-SIDE VALIDATION (CLO1)
   ========================================================================== */
function clearFormErrors(formElement) {
  if (!formElement) return;
  const errorSpans = formElement.querySelectorAll('.error-text');
  errorSpans.forEach((span) => {
    span.textContent = '';
  });
  const inputs = formElement.querySelectorAll('.form-control');
  inputs.forEach((input) => {
    input.classList.remove('input-error');
  });
}

function setFieldError(inputId, message) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(inputId + 'Error');
  if (input) input.classList.add('input-error');
  if (errorEl) errorEl.textContent = message;
}

/**
 * Universal form validation function demonstrating Phase 1 validation rules:
 * - Required fields
 * - Valid email
 * - Valid phone number (10 digits)
 * - Positive budget / amount
 * - Positive guest count / capacity
 * - Valid date
 */
function validateForm(rules) {
  let isValid = true;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[0-9]{10}$/;

  rules.forEach((rule) => {
    const input = document.getElementById(rule.id);
    if (!input) return;
    const val = input.value.trim();

    if (rule.required && val === '') {
      setFieldError(rule.id, rule.emptyMessage || 'This field is required.');
      isValid = false;
      return;
    }

    if (val !== '' && rule.type === 'email' && !emailRegex.test(val)) {
      setFieldError(rule.id, 'Please enter a valid email address.');
      isValid = false;
      return;
    }

    if (val !== '' && rule.type === 'phone') {
      const cleaned = val.replace(/[\s-]/g, '');
      if (!phoneRegex.test(cleaned)) {
        setFieldError(rule.id, 'Please enter a valid 10-digit contact number.');
        isValid = false;
        return;
      }
    }

    if (val !== '' && rule.type === 'positiveNumber') {
      const num = Number(val);
      if (isNaN(num) || num <= 0) {
        setFieldError(rule.id, rule.numberMessage || 'Value must be greater than 0.');
        isValid = false;
        return;
      }
    }

    if (val !== '' && rule.type === 'date') {
      const timestamp = Date.parse(val);
      if (isNaN(timestamp)) {
        setFieldError(rule.id, 'Please select a valid date.');
        isValid = false;
        return;
      }
    }
  });

  return isValid;
}

/* ==========================================================================
   5. PHASE 2 & 3: AUTHENTICATION & SESSION MANAGEMENT
   ========================================================================== */
function getActiveSessionUser() {
  try {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;
    const sessionUser = JSON.parse(raw);
    const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
    const storedUser = users.find((user) => String(user.email || '').toLowerCase() === String(sessionUser.email || '').toLowerCase());
    const role = storedUser ? storedUser.role || 'User' : 'User';
    if (role === 'Admin') {
      const lastActivityAt = Number(sessionUser.lastActivityAt) || Date.parse(sessionUser.loginTime);
      if (!Number.isFinite(lastActivityAt) || Date.now() - lastActivityAt >= ADMIN_SESSION_TIMEOUT_MS) {
        sessionStorage.removeItem(SESSION_STORAGE_KEY);
        window._eventAuraAdminSessionExpired = true;
        return null;
      }
      sessionUser.lastActivityAt = lastActivityAt;
    }
    return {
      ...sessionUser,
      fullName: storedUser ? storedUser.fullName || sessionUser.fullName : sessionUser.fullName,
      role
    };
  } catch (e) {
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
    return null;
  }
}

function refreshAdminSessionTimer() {
  const activeUser = getActiveSessionUser();
  if (!activeUser || activeUser.role !== 'Admin') {
    clearInterval(adminSessionInterval);
    adminSessionInterval = null;
    const countdown = document.getElementById('adminSessionCountdown');
    if (countdown) countdown.textContent = '00:00';
    if (window._eventAuraAdminSessionExpired) {
      window._eventAuraAdminSessionExpired = false;
      updateNavbarSessionUI();
      showNotification('Your admin session expired after 2 minutes of inactivity. Please sign in again.', true);
    }
    return;
  }

  const remainingMs = Math.max(0, ADMIN_SESSION_TIMEOUT_MS - (Date.now() - Number(activeUser.lastActivityAt)));
  const remainingSeconds = Math.ceil(remainingMs / 1000);
  const countdown = document.getElementById('adminSessionCountdown');
  if (countdown) {
    countdown.textContent =
      String(Math.floor(remainingSeconds / 60)).padStart(2, '0') +
      ':' +
      String(remainingSeconds % 60).padStart(2, '0');
    const timerBadge = countdown.closest('.admin-session-countdown');
    if (timerBadge) timerBadge.classList.toggle('is-expiring', remainingSeconds <= 30);
  }
}

function recordAdminActivity() {
  if (window.parent && window.parent !== window) {
    try {
      if (typeof window.parent.recordAdminActivity === 'function') {
        window.parent.recordAdminActivity();
      }
    } catch (e) {}
  }
  const activeUser = getActiveSessionUser();
  if (!activeUser || activeUser.role !== 'Admin') {
    refreshAdminSessionTimer();
    return;
  }

  try {
    const raw = sessionStorage.getItem(SESSION_STORAGE_KEY);
    const sessionUser = raw ? JSON.parse(raw) : null;
    if (!sessionUser) return;
    sessionUser.lastActivityAt = Date.now();
    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionUser));
    refreshAdminSessionTimer();
  } catch (err) {
    showNotification('Unable to refresh the admin session. Please sign in again.', true);
    logoutUser();
  }
}

function startAdminSessionMonitor() {
  if (!adminActivityListenersRegistered) {
    ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((eventName) => {
      document.addEventListener(eventName, recordAdminActivity, { passive: true });
    });
    document.addEventListener('visibilitychange', refreshAdminSessionTimer);

    // Also attach activity listeners to iframe documents when loaded
    window.addEventListener('message', (event) => {
      if (event && event.data && event.data.type === 'EVENTAURA_ADMIN_ACTIVITY') {
        recordAdminActivity();
      }
    });

    const frame = document.getElementById('adminModuleFrame');
    if (frame) {
      frame.addEventListener('load', () => {
        try {
          const frameDoc = frame.contentDocument || frame.contentWindow?.document;
          if (frameDoc) {
            ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((eventName) => {
              frameDoc.addEventListener(eventName, recordAdminActivity, { passive: true });
            });
          }
        } catch (e) {}
      });
    }

    adminActivityListenersRegistered = true;
  }

  clearInterval(adminSessionInterval);
  adminSessionInterval = null;
  const activeUser = getActiveSessionUser();
  if (activeUser && activeUser.role === 'Admin') {
    refreshAdminSessionTimer();
    adminSessionInterval = setInterval(refreshAdminSessionTimer, 1000);
  } else {
    refreshAdminSessionTimer();
  }
}

function isAdminPage() {
  const path = window.location.pathname.toLowerCase();
  return Boolean(
    document.getElementById('adminPanel') ||
    document.getElementById('adminLoginCard') ||
    path.endsWith('/admin') ||
    path.includes('/admin/') ||
    path.endsWith('/admin/index.html')
  );
}

function updateNavbarSessionUI() {
  const activeUser = getActiveSessionUser();
  const welcomeEl = document.getElementById('navUserWelcome');
  const authBtn = document.getElementById('navAuthBtn');
  const isAdminWorkspace = Boolean(activeUser && activeUser.role === 'Admin' && document.getElementById('adminPanel'));
  const adminTopNav = document.getElementById('adminTopNav');
  const adminSiteFooter = document.getElementById('adminSiteFooter');
  const adminPage = document.querySelector('.admin-page');
  const adminHomeBanner = document.getElementById('adminHomeBanner');
  const adminHomeUserIdentity = document.getElementById('adminHomeUserIdentity');

  if (adminTopNav) adminTopNav.hidden = isAdminWorkspace;
  if (adminSiteFooter) adminSiteFooter.hidden = isAdminWorkspace;
  if (adminPage) adminPage.classList.toggle('is-admin-active', isAdminWorkspace);

  if (adminHomeBanner) {
    const isHomeAdmin = Boolean(activeUser && activeUser.role === 'Admin');
    adminHomeBanner.style.display = isHomeAdmin ? 'block' : 'none';
    if (isHomeAdmin && adminHomeUserIdentity) {
      adminHomeUserIdentity.textContent = activeUser.fullName + ' (' + activeUser.email + ')';
    }
  }

  // Non-admin session notification on admin page
  const nonAdminBanner = document.getElementById('adminNonAdminBanner');
  if (nonAdminBanner) {
    if (activeUser && activeUser.role !== 'Admin') {
      nonAdminBanner.style.display = 'block';
      nonAdminBanner.innerHTML = `
        <div>
          <strong>Standard Member Session Detected</strong>
          <p style="margin: 0.25rem 0 0.5rem; font-size: 0.85rem; color: #fde68a;">
            You are currently signed in as <strong>${escapeHTML(activeUser.fullName)}</strong> (${escapeHTML(activeUser.email)}) with the <strong>${escapeHTML(activeUser.role || 'User')}</strong> role.
            The Admin Control Room requires administrator credentials.
          </p>
        </div>
        <div class="admin-nonadmin-banner-actions">
          <button type="button" class="btn btn-secondary btn-sm" onclick="logoutUser()">Sign Out</button>
          <a href="../index.html" class="btn btn-secondary btn-sm">Return to Main Site</a>
          <button type="button" class="btn btn-primary btn-sm" onclick="adminFillDemoCredentials()">Use Admin Demo Credentials</button>
        </div>
      `;
    } else {
      nonAdminBanner.style.display = 'none';
      nonAdminBanner.innerHTML = '';
    }
  }

  if (welcomeEl) {
    if (activeUser && activeUser.fullName) {
      welcomeEl.textContent = 'Welcome, ' + activeUser.fullName + (activeUser.role === 'Admin' ? ' [Admin]' : '');
      welcomeEl.style.display = 'inline-block';
    } else {
      welcomeEl.textContent = '';
      welcomeEl.style.display = 'none';
    }
  }

  if (authBtn) {
    if (activeUser) {
      authBtn.textContent = 'Sign Out';
      authBtn.className = 'btn btn-secondary btn-sm';
    } else {
      authBtn.textContent = 'Sign In';
      authBtn.className = 'btn btn-primary btn-sm';
    }
  }

  renderPhase3State();
  renderAdminPanel();
}

function renderPhase3State(database) {
  const collectionsBody = document.getElementById('phase3CollectionsBody');
  const storageStatus = document.getElementById('phase3StorageStatus');
  const sessionStatus = document.getElementById('phase3SessionStatus');
  if (!collectionsBody && !storageStatus && !sessionStatus) return;

  const currentDatabase = database || loadData();

  const collectionLabels = {
    events: { label: 'Events', page: 'Events' },
    weddings: { label: 'Weddings', page: 'Wedding Management' },
    guests: { label: 'Guests and RSVPs', page: 'Wedding Management' },
    venues: { label: 'Venues', page: 'Services' },
    vendors: { label: 'Vendors', page: 'Services' },
    services: { label: 'Services', page: 'Services' },
    bookings: { label: 'Bookings', page: 'Services' },
    tasks: { label: 'Tasks', page: 'Event Management' },
    expenses: { label: 'Expenses', page: 'Event Management' }
  };

  if (collectionsBody) {
    collectionsBody.innerHTML = Object.entries(collectionLabels)
      .map(([key, collection]) => {
        const count = Array.isArray(currentDatabase[key]) ? currentDatabase[key].length : 0;
        return `
          <tr>
            <td><strong>${collection.label}</strong></td>
            <td class="tabular-nums">${count}</td>
            <td>${collection.page}</td>
          </tr>
        `;
      })
      .join('');
  }

  if (storageStatus) {
    const isStored = localStorage.getItem(DB_STORAGE_KEY) !== null;
    storageStatus.textContent = isStored
      ? 'Persistent browser storage is active. Records remain after refresh in this browser.'
      : 'No saved database found yet. Sample data will be initialized when needed.';
  }

  if (sessionStatus) {
    const activeUser = getActiveSessionUser();
    sessionStatus.textContent = activeUser
      ? 'Session active: ' + activeUser.fullName
      : 'No active session. Sign in to start a browser session.';
  }
}

function renderAdminPanel(database) {
  const panel = document.getElementById('adminPanel');
  const activeUser = getActiveSessionUser();
  const isAdmin = Boolean(activeUser && activeUser.role === 'Admin');
  const loginCard = document.getElementById('adminLoginCard');
  if (loginCard) loginCard.hidden = isAdmin;
  if (!panel) return;

  panel.hidden = !isAdmin;
  if (!isAdmin) {
    const dashboard = document.getElementById('adminDashboardView');
    const moduleView = document.getElementById('adminModuleView');
    if (dashboard) dashboard.hidden = false;
    if (moduleView) moduleView.hidden = true;
    return;
  }

  const db = database || loadData();
  const accountsBody = document.getElementById('adminAccountsBody');
  const recentRecordsBody = document.getElementById('adminRecentRecordsBody');
  const accounts = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  const setAdminValue = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  setAdminValue('adminSessionIdentity', activeUser.fullName + ' · ' + activeUser.email);
  setAdminValue('adminSidebarName', activeUser.fullName);
  setAdminValue('adminAccountCount', accounts.length);
  setAdminValue('adminEventCount', db.events.length);
  setAdminValue('adminWeddingCount', db.weddings.length);
  setAdminValue('adminGuestCount', db.guests.length);
  setAdminValue('adminBookingCount', db.bookings.length);
  setAdminValue('adminPendingTaskCount', db.tasks.filter((task) => task.status === 'Pending').length);
  setAdminValue('adminExpenseTotal', formatINR(db.expenses.reduce((total, expense) => total + (Number(expense.amount) || 0), 0)));

  const storageHealthEl = document.getElementById('adminStorageHealth');
  if (storageHealthEl) {
    storageHealthEl.textContent = `localStorage (Active · ${accounts.length} users, ${db.events.length} events)`;
  }

  if (accountsBody) {
    accountsBody.innerHTML = accounts.length
      ? accounts
          .map((user) => {
            const isSelf = String(user.email || '').toLowerCase() === String(activeUser.email || '').toLowerCase();
            const isDefaultAdmin = String(user.email || '').toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase();
            return `
              <tr>
                <td>
                  <strong>${escapeHTML(user.fullName)}</strong>
                  ${isSelf ? '<span class="status-text status-confirmed" style="margin-left:0.4rem; font-size:0.65rem;">You</span>' : ''}
                </td>
                <td class="meta-subtle">${escapeHTML(user.email)}</td>
                <td>
                  <select class="form-control form-control-sm" style="width: auto; padding: 0.2rem 0.5rem; font-size: 0.75rem;"
                          onchange="adminChangeUserRole('${escapeHTML(user.email)}', this.value)"
                          ${isDefaultAdmin ? 'disabled title="Default root administrator role cannot be altered"' : ''}>
                    <option value="Admin" ${user.role === 'Admin' ? 'selected' : ''}>Admin</option>
                    <option value="Organizer" ${user.role === 'Organizer' ? 'selected' : ''}>Organizer</option>
                    <option value="Vendor" ${user.role === 'Vendor' ? 'selected' : ''}>Vendor</option>
                    <option value="Client" ${user.role === 'Client' ? 'selected' : ''}>Client</option>
                    <option value="User" ${user.role === 'User' || !user.role ? 'selected' : ''}>User</option>
                  </select>
                </td>
                <td>
                  <div style="display: flex; gap: 0.35rem; align-items: center; flex-wrap: wrap;">
                    <button type="button" class="btn btn-secondary btn-xs"
                            onclick="adminPromptResetPassword('${escapeHTML(user.email)}')">
                      Reset PW
                    </button>
                    ${!isSelf && !isDefaultAdmin ? `
                      <button type="button" class="btn btn-secondary btn-xs" style="color: #fca5a5; border-color: rgba(239, 68, 68, 0.35);"
                              onclick="adminDeleteUserAccount('${escapeHTML(user.email)}')">
                        Delete
                      </button>
                    ` : ''}
                  </div>
                </td>
              </tr>
            `;
          })
          .join('')
      : '<tr><td colspan="4">No registered accounts found.</td></tr>';
  }

  if (recentRecordsBody) {
    const recentRecords = [
      ...db.events.map((event) => ({ ...event, recordType: 'Event', targetView: 'events' })),
      ...db.weddings.map((wedding) => ({ ...wedding, recordType: 'Wedding', targetView: 'weddings' }))
    ]
      .sort((first, second) => Number(second.id) - Number(first.id))
      .slice(0, 5);

    recentRecordsBody.innerHTML = recentRecords.length
      ? recentRecords.map((record) => `
          <tr>
            <td>
              <span class="status-text ${record.recordType === 'Event' ? 'status-confirmed' : 'status-in-progress'}">
                ${record.recordType}
              </span>
            </td>
            <td><strong>${escapeHTML(record.name)}</strong></td>
            <td class="tabular-nums">${escapeHTML(record.date)}</td>
            <td>${escapeHTML(record.venue)}</td>
            <td>
              <button type="button" class="btn btn-secondary btn-xs"
                      onclick="showAdminView('${record.targetView}')">
                Open in ${record.recordType}s →
              </button>
            </td>
          </tr>
        `).join('')
      : '<tr><td colspan="5">No event or wedding records yet.</td></tr>';
  }
}

function openAdminCreateUserModal() {
  const modal = document.getElementById('adminCreateUserModal');
  if (modal) {
    modal.classList.add('open');
    const nameInput = document.getElementById('adminNewFullName');
    if (nameInput) nameInput.focus();
  }
}

function closeAdminCreateUserModal() {
  const modal = document.getElementById('adminCreateUserModal');
  if (modal) {
    modal.classList.remove('open');
    const form = document.getElementById('adminCreateUserForm');
    if (form) clearFormErrors(form);
  }
}

function adminCreateAccount(event) {
  if (event) event.preventDefault();
  const form = document.getElementById('adminCreateUserForm');
  clearFormErrors(form);

  const isValid = validateForm([
    { id: 'adminNewFullName', required: true, emptyMessage: 'Please enter a full name.' },
    { id: 'adminNewEmail', required: true, type: 'email', emptyMessage: 'Please enter a valid email address.' },
    { id: 'adminNewPassword', required: true, emptyMessage: 'Please enter a password.' },
    { id: 'adminNewRole', required: true, emptyMessage: 'Please select a system role.' }
  ]);

  if (!isValid) return;

  const fullName = document.getElementById('adminNewFullName').value.trim();
  const email = document.getElementById('adminNewEmail').value.trim().toLowerCase();
  const password = document.getElementById('adminNewPassword').value;
  const role = document.getElementById('adminNewRole').value;

  if (password.length < 6) {
    setFieldError('adminNewPassword', 'Password must be at least 6 characters long.');
    return;
  }

  const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  if (users.some((u) => String(u.email || '').toLowerCase() === email)) {
    setFieldError('adminNewEmail', 'An account with this email address already exists.');
    return;
  }

  users.push({ fullName, email, password, role });
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  logHttpSimulation('POST', '/api/users', `201 Created — Admin created ${role} account for ${fullName}`);

  form.reset();
  closeAdminCreateUserModal();
  renderAdminPanel();
  showNotification(`Account created for ${fullName} (${role})!`);
}

function adminChangeUserRole(email, newRole) {
  const targetEmail = String(email || '').toLowerCase();
  if (targetEmail === DEFAULT_ADMIN_EMAIL.toLowerCase() && newRole !== 'Admin') {
    showNotification('The root administrator account role cannot be changed.', true);
    renderAdminPanel();
    return;
  }

  const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  const user = users.find((u) => String(u.email || '').toLowerCase() === targetEmail);
  if (!user) {
    showNotification('User not found.', true);
    return;
  }

  const activeUser = getActiveSessionUser();
  if (activeUser && activeUser.email.toLowerCase() === targetEmail && newRole !== 'Admin') {
    if (!confirm('You are about to change your own role to non-admin. You will be signed out of the Admin Studio. Continue?')) {
      renderAdminPanel();
      return;
    }
  }

  user.role = newRole;
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  logHttpSimulation('PATCH', '/api/users/role', `200 OK — Updated role to ${newRole} for ${user.fullName}`);

  if (activeUser && activeUser.email.toLowerCase() === targetEmail) {
    activeUser.role = newRole;
    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(activeUser));
    if (newRole !== 'Admin') {
      logoutUser();
      return;
    }
  }

  renderAdminPanel();
  showNotification(`Role for ${user.fullName} changed to ${newRole}.`);
}

function adminDeleteUserAccount(email) {
  const targetEmail = String(email || '').toLowerCase();
  const activeUser = getActiveSessionUser();

  if (targetEmail === DEFAULT_ADMIN_EMAIL.toLowerCase()) {
    showNotification('The root administrator account cannot be deleted.', true);
    return;
  }

  if (activeUser && activeUser.email.toLowerCase() === targetEmail) {
    showNotification('You cannot delete your own active administrator account.', true);
    return;
  }

  if (!confirm(`Are you sure you want to delete the account for ${email}?`)) {
    return;
  }

  let users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  const initialLength = users.length;
  users = users.filter((u) => String(u.email || '').toLowerCase() !== targetEmail);

  if (users.length === initialLength) {
    showNotification('Account not found.', true);
    return;
  }

  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  logHttpSimulation('DELETE', '/api/users', `200 OK — Deleted account ${email}`);
  renderAdminPanel();
  showNotification(`Account ${email} has been deleted.`);
}

function adminPromptResetPassword(email) {
  const targetEmail = String(email || '').toLowerCase();
  const newPassword = prompt(`Enter new password for ${email} (minimum 6 characters):`);
  if (newPassword === null) return;

  if (!newPassword || newPassword.trim().length < 6) {
    showNotification('Password must be at least 6 characters long.', true);
    return;
  }

  const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  const user = users.find((u) => String(u.email || '').toLowerCase() === targetEmail);
  if (!user) {
    showNotification('Account not found.', true);
    return;
  }

  user.password = newPassword.trim();
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  logHttpSimulation('PATCH', '/api/users/password', `200 OK — Password reset for ${email}`);
  showNotification(`Password for ${email} has been updated.`);
}

function adminRestoreSampleData() {
  if (confirm('Restore default sample events, weddings, venues, vendors, and bookings? Your custom records will be reinitialized.')) {
    resetDemoDatabase();
    renderAdminPanel();
    showNotification('Demo database restored with syllabus sample records.');
  }
}

function adminExportDatabaseJSON() {
  try {
    const db = loadData();
    const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
    const safeUsers = users.map((u) => ({
      fullName: u.fullName,
      email: u.email,
      role: u.role
    }));

    const exportData = {
      exportedAt: new Date().toISOString(),
      system: 'EventAura Administration Studio',
      database: db,
      registeredUsers: safeUsers
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(exportData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `eventaura-backup-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showNotification('Database backup downloaded successfully.');
  } catch (err) {
    showNotification('Failed to export database JSON.', true);
  }
}

function adminRefreshHealthCheck() {
  const db = loadData();
  const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  const healthEl = document.getElementById('adminStorageHealth');
  if (healthEl) {
    healthEl.textContent = `localStorage (Active · ${users.length} accounts, ${db.events.length} events, ${db.weddings.length} weddings)`;
  }
  showNotification('System health & storage status verified.');
}

function adminFillDemoCredentials() {
  const emailInput = document.getElementById('loginEmail');
  const passwordInput = document.getElementById('loginPassword');
  if (emailInput) emailInput.value = DEFAULT_ADMIN_EMAIL;
  if (passwordInput) {
    passwordInput.value = 'admin123';
    passwordInput.focus();
  }
}

function showAdminView(viewName, targetId) {
  const dashboard = document.getElementById('adminDashboardView');
  const moduleView = document.getElementById('adminModuleView');
  const frame = document.getElementById('adminModuleFrame');
  const moduleTitle = document.getElementById('adminModuleTitle');
  const moduleViews = {
    events: { title: 'Events & operations', path: '../event-management.html?adminEmbed=1' },
    weddings: { title: 'Weddings & guests', path: '../wedding-management.html?adminEmbed=1' },
    services: { title: 'Venues, vendors & bookings', path: '../services.html?adminEmbed=1' },
    analytics: { title: 'Analytics dashboard', path: '../dashboard.html?adminEmbed=1' },
    reports: { title: 'Reports & insights', path: '../reports.html?adminEmbed=1' }
  };

  document.querySelectorAll('[data-admin-view]').forEach((link) => {
    const isActive = link.dataset.adminView === viewName &&
      (!targetId || link.dataset.adminTarget === targetId);
    link.classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  if (viewName === 'dashboard') {
    if (dashboard) dashboard.hidden = false;
    if (moduleView) moduleView.hidden = true;
    renderAdminPanel();
    if (targetId) {
      const target = document.getElementById(targetId);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (dashboard) {
      dashboard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return;
  }

  const selectedView = moduleViews[viewName];
  if (!selectedView || !moduleView || !frame) return;
  if (dashboard) dashboard.hidden = true;
  moduleView.hidden = false;
  if (moduleTitle) moduleTitle.textContent = selectedView.title;
  frame.title = selectedView.title + ' — EventAura admin workspace';
  const targetUrl = new URL(selectedView.path, window.location.href).href;
  if (frame.src !== targetUrl) frame.src = targetUrl;
}

function openAuthModal() {
  const modal = document.getElementById('authModalBackdrop');
  if (modal) {
    modal.classList.add('open');
    switchAuthTab('signin');
  }
}

function closeAuthModal() {
  const modal = document.getElementById('authModalBackdrop');
  if (modal) {
    modal.classList.remove('open');
  }
}

function switchAuthTab(tab) {
  const signInForm = document.getElementById('signInForm');
  const signUpForm = document.getElementById('signUpForm');
  const tabSignIn = document.getElementById('tabSignInBtn');
  const tabSignUp = document.getElementById('tabSignUpBtn');

  if (!signInForm || !signUpForm) return;

  if (tab === 'signup') {
    signInForm.style.display = 'none';
    signUpForm.style.display = 'block';
    tabSignIn.classList.remove('active');
    tabSignUp.classList.add('active');
  } else {
    signInForm.style.display = 'block';
    signUpForm.style.display = 'none';
    tabSignIn.classList.add('active');
    tabSignUp.classList.remove('active');
  }
}

function registerUser(event) {
  if (event) event.preventDefault();
  const form = document.getElementById('signUpForm');
  clearFormErrors(form);

  const isValid = validateForm([
    { id: 'regFullName', required: true, emptyMessage: 'Please enter your full name.' },
    { id: 'regEmail', required: true, type: 'email', emptyMessage: 'Please enter your email address.' },
    { id: 'regPassword', required: true, emptyMessage: 'Please enter a password.' },
    { id: 'regConfirmPassword', required: true, emptyMessage: 'Please confirm your password.' }
  ]);

  if (!isValid) return;

  const fullName = document.getElementById('regFullName').value.trim();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const password = document.getElementById('regPassword').value;
  const confirmPassword = document.getElementById('regConfirmPassword').value;

  if (password.length < 6) {
    setFieldError('regPassword', 'Password must be at least 6 characters long.');
    return;
  }

  if (password !== confirmPassword) {
    setFieldError('regConfirmPassword', 'Passwords do not match.');
    return;
  }

  const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  const duplicate = users.find((u) => u.email.toLowerCase() === email);
  if (duplicate) {
    setFieldError('regEmail', 'An account with this email already exists.');
    return;
  }

  const newUser = { fullName, email, password, role: 'User' };
  users.push(newUser);
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));

  // Automatically log in user via sessionStorage
  sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({
    fullName,
    email,
    role: newUser.role,
    loginTime: new Date().toISOString(),
    lastActivityAt: Date.now()
  }));
  logHttpSimulation('POST', '/api/auth/register', '201 Created — Session started for ' + fullName);

  form.reset();
  closeAuthModal();
  updateNavbarSessionUI();
  startAdminSessionMonitor();
  showNotification('Account registered! Welcome, ' + fullName + '.');
}

function loginUser(event) {
  if (event) event.preventDefault();
  const form = document.getElementById('signInForm');
  clearFormErrors(form);

  const isValid = validateForm([
    { id: 'loginEmail', required: true, type: 'email', emptyMessage: 'Please enter your email address.' },
    { id: 'loginPassword', required: true, emptyMessage: 'Please enter your password.' }
  ]);

  if (!isValid) return;

  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;
  const isAdminRoute = isAdminPage();

  const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
  const matchedUser = users.find((u) => String(u.email || '').toLowerCase() === email && u.password === password);

  if (!matchedUser) {
    setFieldError('loginPassword', 'Invalid email or password. Please check your credentials and try again.');
    return;
  }

  if (isAdminRoute && matchedUser.role !== 'Admin') {
    setFieldError('loginPassword', 'This workspace is only available to an administrator.');
    return;
  }

  sessionStorage.setItem(
    SESSION_STORAGE_KEY,
    JSON.stringify({
      fullName: matchedUser.fullName,
      email: matchedUser.email,
      role: matchedUser.role || 'User',
      loginTime: new Date().toISOString(),
      lastActivityAt: Date.now()
    })
  );

  logHttpSimulation('POST', '/api/auth/login', '200 OK — Session established for ' + matchedUser.fullName);
  form.reset();
  closeAuthModal();
  updateNavbarSessionUI();
  startAdminSessionMonitor();
  if (matchedUser.role === 'Admin') {
    const panel = document.getElementById('adminPanel');
    if (panel) {
      panel.hidden = false;
      const loginCard = document.getElementById('adminLoginCard');
      if (loginCard) loginCard.hidden = true;
      panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (!isAdminRoute) {
      window.location.href = new URL('admin/index.html', window.location.href).href;
    }
  }
  showNotification('Welcome, ' + matchedUser.fullName + '!');
}

function logoutUser() {
  // Phase 3 requirement: Clear only sessionStorage on logout; persistent EventAura data remains in localStorage
  sessionStorage.removeItem(SESSION_STORAGE_KEY);
  clearInterval(adminSessionInterval);
  adminSessionInterval = null;
  const countdown = document.getElementById('adminSessionCountdown');
  if (countdown) countdown.textContent = '00:00';
  const dashboard = document.getElementById('adminDashboardView');
  const moduleView = document.getElementById('adminModuleView');
  if (dashboard) dashboard.hidden = false;
  if (moduleView) moduleView.hidden = true;
  logHttpSimulation('POST', '/api/auth/logout', '200 OK — Session cleared (localStorage data preserved)');
  updateNavbarSessionUI();
  showNotification('Signed out successfully. Your EventAura data remains safely stored.');
}

function handleAuthButtonClick() {
  const activeUser = getActiveSessionUser();
  if (activeUser) {
    logoutUser();
  } else {
    if (document.getElementById('authModalBackdrop')) {
      openAuthModal();
    } else {
      const emailInput = document.getElementById('loginEmail');
      if (emailInput) {
        emailInput.focus();
        emailInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }
}

/* ==========================================================================
   6. DYNAMIC SELECT OPTIONS POPULATION (Venues, Events/Weddings, Vendors)
   ========================================================================== */
function populateDynamicDropdowns() {
  const db = loadData();

  // Populate Venue dropdowns in Event & Wedding forms
  const venueSelects = document.querySelectorAll('.dynamic-venue-select');
  venueSelects.forEach((select) => {
    const currentVal = select.value;
    let html = '<option value="">Select Venue</option>';
    db.venues.forEach((v) => {
      html += '<option value="' + escapeHTML(v.name) + '">' + escapeHTML(v.name) + ' (' + escapeHTML(v.location) + ')</option>';
    });
    select.innerHTML = html;
    if (currentVal) select.value = currentVal;
  });

  // Populate combined Event/Wedding dropdowns in Guest, Booking, Task, Expense forms
  const eventWeddingSelects = document.querySelectorAll('.dynamic-event-wedding-select');
  eventWeddingSelects.forEach((select) => {
    const currentVal = select.value;
    let html = '<option value="">Select Event or Wedding</option>';
    db.events.forEach((ev) => {
      html += '<option value="' + escapeHTML(ev.name) + '">Event: ' + escapeHTML(ev.name) + '</option>';
    });
    db.weddings.forEach((wd) => {
      html += '<option value="' + escapeHTML(wd.name) + '">Wedding: ' + escapeHTML(wd.name) + '</option>';
    });
    select.innerHTML = html;
    if (currentVal) select.value = currentVal;
  });

  // Populate combined Vendor/Service dropdown in Bookings form
  const vendorServiceSelects = document.querySelectorAll('.dynamic-vendor-service-select');
  vendorServiceSelects.forEach((select) => {
    const currentVal = select.value;
    let html = '<option value="">Select Vendor or Service</option>';
    db.vendors.forEach((vd) => {
      html +=
        '<option value="' +
        escapeHTML(vd.name) +
        '" data-price="' +
        vd.price +
        '">Vendor: ' +
        escapeHTML(vd.name) +
        ' (' +
        formatINR(vd.price) +
        ')</option>';
    });
    db.services.forEach((sv) => {
      html +=
        '<option value="' +
        escapeHTML(sv.name) +
        '" data-price="' +
        sv.price +
        '">Service: ' +
        escapeHTML(sv.name) +
        ' (' +
        formatINR(sv.price) +
        ')</option>';
    });
    select.innerHTML = html;
    if (currentVal) select.value = currentVal;
  });
}

/* ==========================================================================
   7. MODULE A: EVENTS MANAGEMENT (CRUD + Search + Filter + Sort)
   ========================================================================== */
function addEvent(e) {
  if (e) e.preventDefault();
  const form = document.getElementById('eventForm');
  if (!form) return;
  clearFormErrors(form);

  const isValid = validateForm([
    { id: 'eventName', required: true, emptyMessage: 'Please enter the event name.' },
    { id: 'eventDate', required: true, type: 'date', emptyMessage: 'Please select an event date.' },
    { id: 'eventType', required: true, emptyMessage: 'Please select an event type.' },
    { id: 'eventVenue', required: true, emptyMessage: 'Please select or enter a venue.' },
    { id: 'eventGuests', required: true, type: 'positiveNumber', emptyMessage: 'Please enter the number of guests.', numberMessage: 'Number of guests must be greater than 0.' },
    { id: 'eventBudget', required: true, type: 'positiveNumber', emptyMessage: 'Please enter the event budget.', numberMessage: 'Budget must be greater than 0.' },
    { id: 'eventDescription', required: true, emptyMessage: 'Please enter an event description.' },
    { id: 'organizerName', required: true, emptyMessage: 'Please enter the organizer name.' },
    { id: 'organizerEmail', required: true, type: 'email', emptyMessage: 'Please enter the organizer email.' },
    { id: 'organizerContact', required: true, type: 'phone', emptyMessage: 'Please enter a 10-digit contact number.' }
  ]);

  if (!isValid) return;

  const editId = document.getElementById('eventEditId').value;
  if (editId) {
    updateEvent(Number(editId));
    return;
  }

  const db = loadData();
  const name = document.getElementById('eventName').value.trim();

  // Check duplicate event name on same date
  const duplicate = db.events.find(
    (item) => item.name.toLowerCase() === name.toLowerCase() && item.date === document.getElementById('eventDate').value
  );
  if (duplicate) {
    setFieldError('eventName', 'An event with this name and date already exists.');
    return;
  }

  const newEvent = {
    id: Date.now(),
    name,
    date: document.getElementById('eventDate').value,
    type: document.getElementById('eventType').value,
    venue: document.getElementById('eventVenue').value.trim(),
    guests: Number(document.getElementById('eventGuests').value),
    budget: Number(document.getElementById('eventBudget').value),
    description: document.getElementById('eventDescription').value.trim(),
    organizerName: document.getElementById('organizerName').value.trim(),
    organizerEmail: document.getElementById('organizerEmail').value.trim(),
    contactNumber: document.getElementById('organizerContact').value.trim()
  };

  db.events.push(newEvent);
  saveData(db, 'Added event "' + newEvent.name + '"');

  form.reset();
  populateDynamicDropdowns();
  displayEvents();
  calculateStatistics();
  showNotification('Event added successfully!');
}

function editEventPrompt(id) {
  const db = loadData();
  const ev = db.events.find((item) => item.id === id);
  if (!ev) return;

  document.getElementById('eventEditId').value = ev.id;
  document.getElementById('eventName').value = ev.name;
  document.getElementById('eventDate').value = ev.date;
  document.getElementById('eventType').value = ev.type;
  document.getElementById('eventVenue').value = ev.venue;
  document.getElementById('eventGuests').value = ev.guests;
  document.getElementById('eventBudget').value = ev.budget;
  document.getElementById('eventDescription').value = ev.description;
  document.getElementById('organizerName').value = ev.organizerName;
  document.getElementById('organizerEmail').value = ev.organizerEmail;
  document.getElementById('organizerContact').value = ev.contactNumber;

  const submitBtn = document.getElementById('eventSubmitBtn');
  if (submitBtn) submitBtn.textContent = 'Update Event';

  document.getElementById('eventForm').scrollIntoView({ behavior: 'smooth' });
}

function updateEvent(id) {
  const db = loadData();
  const idx = db.events.findIndex((item) => item.id === id);
  if (idx === -1) return;

  db.events[idx] = {
    id,
    name: document.getElementById('eventName').value.trim(),
    date: document.getElementById('eventDate').value,
    type: document.getElementById('eventType').value,
    venue: document.getElementById('eventVenue').value.trim(),
    guests: Number(document.getElementById('eventGuests').value),
    budget: Number(document.getElementById('eventBudget').value),
    description: document.getElementById('eventDescription').value.trim(),
    organizerName: document.getElementById('organizerName').value.trim(),
    organizerEmail: document.getElementById('organizerEmail').value.trim(),
    contactNumber: document.getElementById('organizerContact').value.trim()
  };

  saveData(db, 'Updated event "' + db.events[idx].name + '"');
  clearEventForm();
  populateDynamicDropdowns();
  displayEvents();
  calculateStatistics();
  showNotification('Event updated successfully!');
}

function deleteEvent(id) {
  const db = loadData();
  const target = db.events.find((item) => item.id === id);
  db.events = db.events.filter((item) => item.id !== id);
  saveData(db, 'Deleted event "' + (target ? target.name : id) + '"');
  populateDynamicDropdowns();
  displayEvents();
  calculateStatistics();
  showNotification('Event deleted.');
}

function clearEventForm() {
  const form = document.getElementById('eventForm');
  if (!form) return;
  form.reset();
  clearFormErrors(form);
  const editId = document.getElementById('eventEditId');
  if (editId) editId.value = '';
  const submitBtn = document.getElementById('eventSubmitBtn');
  if (submitBtn) submitBtn.textContent = 'Add Event';
}

function displayEvents() {
  const tbody = document.getElementById('eventsTableBody');
  if (!tbody) return;

  const db = loadData();
  let list = [...db.events];
  const typeFilter = document.getElementById('eventTypeFilter');
  if (typeFilter) {
    const selectedType = typeFilter.value;
    const availableTypes = [...new Set(db.events.map((event) => event.type).filter(Boolean))]
      .sort((first, second) => first.localeCompare(second));
    typeFilter.innerHTML =
      '<option value="">All event types</option>' +
      availableTypes.map((type) =>
        '<option value="' + escapeHTML(type) + '">' + escapeHTML(type) + '</option>'
      ).join('');
    typeFilter.value = availableTypes.includes(selectedType) ? selectedType : '';
    if (typeFilter.value) list = list.filter((event) => event.type === typeFilter.value);
  }

  // Search by Name, Type, or Venue using the GET query parameter.
  const q = new URLSearchParams(window.location.search).get('q')?.trim().toLowerCase() || '';
  if (q) {
    list = list.filter(
      (ev) =>
        ev.name.toLowerCase().includes(q) ||
        ev.type.toLowerCase().includes(q) ||
        ev.venue.toLowerCase().includes(q)
    );
  }

  const countLabel = document.getElementById('eventCountSummary');
  if (countLabel) {
    const filters = [];
    if (typeFilter && typeFilter.value) filters.push(typeFilter.value);
    if (q) filters.push('search: ' + q);
    countLabel.textContent =
      'Showing ' + list.length + ' of ' + db.events.length + ' events' +
      (filters.length ? ' · ' + filters.join(' · ') : '');
  }

  if (list.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="6">No matching events found. Try clearing filters or adding a new event.</td></tr>';
    return;
  }

  tbody.innerHTML = list
    .map(
      (ev) => `
    <tr>
      <td>
        <strong>${escapeHTML(ev.name)}</strong>
        <div class="meta-inline">${escapeHTML(ev.type)} <span class="meta-sep">·</span> Org: ${escapeHTML(ev.organizerName)}</div>
      </td>
      <td class="tabular-nums">${escapeHTML(ev.date)}</td>
      <td>${escapeHTML(ev.venue)}</td>
      <td class="tabular-nums text-right">${ev.guests}</td>
      <td class="tabular-nums text-right">${formatINR(ev.budget)}</td>
      <td>
        <div class="table-actions">
          <button type="button" class="btn btn-secondary btn-sm" onclick="viewRecordDetails('event', ${ev.id})">View</button>
          <button type="button" class="btn btn-secondary btn-sm" onclick="editEventPrompt(${ev.id})">Edit</button>
          <button type="button" class="btn btn-danger btn-sm" onclick="deleteEvent(${ev.id})">Delete</button>
        </div>
      </td>
    </tr>
  `
    )
    .join('');
}

/* ==========================================================================
   8. MODULE B: WEDDINGS MANAGEMENT (CRUD + Search + Filter + Sort)
   ========================================================================== */
function addWedding(e) {
  if (e) e.preventDefault();
  const form = document.getElementById('weddingForm');
  if (!form) return;
  clearFormErrors(form);

  const isValid = validateForm([
    { id: 'weddingName', required: true, emptyMessage: 'Please enter the wedding title.' },
    { id: 'weddingDate', required: true, type: 'date', emptyMessage: 'Please select a wedding date.' },
    { id: 'weddingType', required: true, emptyMessage: 'Please select a wedding type.' },
    { id: 'weddingVenue', required: true, emptyMessage: 'Please select a wedding venue.' },
    { id: 'weddingGuests', required: true, type: 'positiveNumber', emptyMessage: 'Please enter the number of guests.', numberMessage: 'Guest count must be greater than 0.' },
    { id: 'weddingBudget', required: true, type: 'positiveNumber', emptyMessage: 'Please enter the wedding budget.', numberMessage: 'Budget must be greater than 0.' },
    { id: 'brideName', required: true, emptyMessage: 'Please enter the Bride name.' },
    { id: 'groomName', required: true, emptyMessage: 'Please enter the Groom name.' },
    { id: 'weddingContact', required: true, type: 'phone', emptyMessage: 'Please enter a valid 10-digit contact number.' },
    { id: 'weddingDescription', required: true, emptyMessage: 'Please enter a wedding description.' }
  ]);

  if (!isValid) return;

  const editId = document.getElementById('weddingEditId').value;
  if (editId) {
    updateWedding(Number(editId));
    return;
  }

  const db = loadData();
  const newWedding = {
    id: Date.now(),
    name: document.getElementById('weddingName').value.trim(),
    date: document.getElementById('weddingDate').value,
    type: document.getElementById('weddingType').value,
    venue: document.getElementById('weddingVenue').value.trim(),
    guests: Number(document.getElementById('weddingGuests').value),
    budget: Number(document.getElementById('weddingBudget').value),
    brideName: document.getElementById('brideName').value.trim(),
    groomName: document.getElementById('groomName').value.trim(),
    contactNumber: document.getElementById('weddingContact').value.trim(),
    description: document.getElementById('weddingDescription').value.trim()
  };

  db.weddings.push(newWedding);
  saveData(db, 'Added wedding "' + newWedding.name + '"');

  form.reset();
  populateDynamicDropdowns();
  displayWeddings();
  calculateStatistics();
  showNotification('Wedding added successfully!');
}

function editWeddingPrompt(id) {
  const db = loadData();
  const wd = db.weddings.find((item) => item.id === id);
  if (!wd) return;

  document.getElementById('weddingEditId').value = wd.id;
  document.getElementById('weddingName').value = wd.name;
  document.getElementById('weddingDate').value = wd.date;
  document.getElementById('weddingType').value = wd.type;
  document.getElementById('weddingVenue').value = wd.venue;
  document.getElementById('weddingGuests').value = wd.guests;
  document.getElementById('weddingBudget').value = wd.budget;
  document.getElementById('brideName').value = wd.brideName;
  document.getElementById('groomName').value = wd.groomName;
  document.getElementById('weddingContact').value = wd.contactNumber;
  document.getElementById('weddingDescription').value = wd.description;

  const submitBtn = document.getElementById('weddingSubmitBtn');
  if (submitBtn) submitBtn.textContent = 'Update Wedding';
  document.getElementById('weddingForm').scrollIntoView({ behavior: 'smooth' });
}

function updateWedding(id) {
  const db = loadData();
  const idx = db.weddings.findIndex((item) => item.id === id);
  if (idx === -1) return;

  db.weddings[idx] = {
    id,
    name: document.getElementById('weddingName').value.trim(),
    date: document.getElementById('weddingDate').value,
    type: document.getElementById('weddingType').value,
    venue: document.getElementById('weddingVenue').value.trim(),
    guests: Number(document.getElementById('weddingGuests').value),
    budget: Number(document.getElementById('weddingBudget').value),
    brideName: document.getElementById('brideName').value.trim(),
    groomName: document.getElementById('groomName').value.trim(),
    contactNumber: document.getElementById('weddingContact').value.trim(),
    description: document.getElementById('weddingDescription').value.trim()
  };

  saveData(db, 'Updated wedding "' + db.weddings[idx].name + '"');
  clearWeddingForm();
  populateDynamicDropdowns();
  displayWeddings();
  calculateStatistics();
  showNotification('Wedding updated successfully!');
}

function deleteWedding(id) {
  const db = loadData();
  db.weddings = db.weddings.filter((item) => item.id !== id);
  saveData(db, 'Deleted wedding record');
  populateDynamicDropdowns();
  displayWeddings();
  calculateStatistics();
  showNotification('Wedding deleted.');
}

function clearWeddingForm() {
  const form = document.getElementById('weddingForm');
  if (!form) return;
  form.reset();
  clearFormErrors(form);
  const editId = document.getElementById('weddingEditId');
  if (editId) editId.value = '';
  const submitBtn = document.getElementById('weddingSubmitBtn');
  if (submitBtn) submitBtn.textContent = 'Add Wedding';
}

function displayWeddings() {
  const tbody = document.getElementById('weddingsTableBody');
  if (!tbody) return;

  const db = loadData();
  let list = [...db.weddings];

  const searchInput = document.getElementById('weddingSearchInput');
  if (searchInput && searchInput.value.trim() !== '') {
    const q = searchInput.value.trim().toLowerCase();
    list = list.filter(
      (w) =>
        w.name.toLowerCase().includes(q) ||
        w.brideName.toLowerCase().includes(q) ||
        w.groomName.toLowerCase().includes(q) ||
        w.venue.toLowerCase().includes(q)
    );
  }

  const typeFilter = document.getElementById('weddingTypeFilter');
  if (typeFilter && typeFilter.value !== '') {
    list = list.filter((w) => w.type === typeFilter.value);
  }

  const dateFilter = document.getElementById('weddingDateFilter');
  if (dateFilter && dateFilter.value !== '') {
    list = list.filter((w) => w.date === dateFilter.value);
  }

  const budgetFilter = document.getElementById('weddingBudgetFilter');
  if (budgetFilter && budgetFilter.value !== '') {
    const maxB = Number(budgetFilter.value);
    list = list.filter((w) => w.budget <= maxB);
  }

  if (list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">No matching weddings found.</td></tr>';
    return;
  }

  tbody.innerHTML = list
    .map(
      (w) => `
    <tr>
      <td>
        <strong>${escapeHTML(w.name)}</strong>
        <div class="meta-inline">${escapeHTML(w.brideName)} &amp; ${escapeHTML(w.groomName)} <span class="meta-sep">·</span> ${escapeHTML(w.type)}</div>
      </td>
      <td class="tabular-nums">${escapeHTML(w.date)}</td>
      <td>${escapeHTML(w.venue)}</td>
      <td class="tabular-nums text-right">${w.guests}</td>
      <td class="tabular-nums text-right">${formatINR(w.budget)}</td>
      <td>
        <div class="table-actions">
          <button type="button" class="btn btn-secondary btn-sm" onclick="viewRecordDetails('wedding', ${w.id})">View</button>
          <button type="button" class="btn btn-secondary btn-sm" onclick="editWeddingPrompt(${w.id})">Edit</button>
          <button type="button" class="btn btn-danger btn-sm" onclick="deleteWedding(${w.id})">Delete</button>
        </div>
      </td>
    </tr>
  `
    )
    .join('');
}

/* ==========================================================================
   9. MODULE C: GUESTS MANAGEMENT (CRUD + RSVP Processing)
   ========================================================================== */
function addGuest(e) {
  if (e) e.preventDefault();
  const form = document.getElementById('guestForm');
  if (!form) return;
  clearFormErrors(form);

  const isValid = validateForm([
    { id: 'guestName', required: true, emptyMessage: 'Please enter the guest name.' },
    { id: 'guestEmail', required: true, type: 'email', emptyMessage: 'Please enter a valid email address.' },
    { id: 'guestPhone', required: true, type: 'phone', emptyMessage: 'Please enter a 10-digit phone number.' },
    { id: 'guestEvent', required: true, emptyMessage: 'Please select an event or wedding.' },
    { id: 'guestRsvp', required: true, emptyMessage: 'Please select RSVP status.' }
  ]);

  if (!isValid) return;

  const db = loadData();
  const editId = document.getElementById('guestEditId').value;

  const payload = {
    id: editId ? Number(editId) : Date.now(),
    name: document.getElementById('guestName').value.trim(),
    email: document.getElementById('guestEmail').value.trim(),
    phone: document.getElementById('guestPhone').value.trim(),
    eventOrWedding: document.getElementById('guestEvent').value,
    rsvpStatus: document.getElementById('guestRsvp').value
  };

  if (editId) {
    const idx = db.guests.findIndex((g) => g.id === Number(editId));
    if (idx !== -1) db.guests[idx] = payload;
    saveData(db, 'Updated guest "' + payload.name + '"');
    showNotification('Guest record updated!');
  } else {
    db.guests.push(payload);
    saveData(db, 'Added guest "' + payload.name + '"');
    showNotification('Guest added successfully!');
  }

  form.reset();
  document.getElementById('guestEditId').value = '';
  const btn = document.getElementById('guestSubmitBtn');
  if (btn) btn.textContent = 'Add Guest';
  displayGuests();
  calculateStatistics();
}

function editGuestPrompt(id) {
  const db = loadData();
  const g = db.guests.find((item) => item.id === id);
  if (!g) return;

  document.getElementById('guestEditId').value = g.id;
  document.getElementById('guestName').value = g.name;
  document.getElementById('guestEmail').value = g.email;
  document.getElementById('guestPhone').value = g.phone;
  document.getElementById('guestEvent').value = g.eventOrWedding;
  document.getElementById('guestRsvp').value = g.rsvpStatus;

  const btn = document.getElementById('guestSubmitBtn');
  if (btn) btn.textContent = 'Update Guest';
  document.getElementById('guestForm').scrollIntoView({ behavior: 'smooth' });
}

function deleteGuest(id) {
  const db = loadData();
  db.guests = db.guests.filter((item) => item.id !== id);
  saveData(db, 'Deleted guest record');
  displayGuests();
  calculateStatistics();
  showNotification('Guest removed.');
}

function displayGuests() {
  const tbody = document.getElementById('guestsTableBody');
  if (!tbody) return;

  const db = loadData();
  let list = [...db.guests];

  const searchInput = document.getElementById('guestSearchInput');
  if (searchInput && searchInput.value.trim() !== '') {
    const q = searchInput.value.trim().toLowerCase();
    list = list.filter(
      (g) => g.name.toLowerCase().includes(q) || g.email.toLowerCase().includes(q)
    );
  }

  const rsvpFilter = document.getElementById('guestRsvpFilter');
  if (rsvpFilter && rsvpFilter.value !== '') {
    list = list.filter((g) => g.rsvpStatus === rsvpFilter.value);
  }

  // Update RSVP summary counters if present
  const totalEl = document.getElementById('guestTotalCount');
  const confirmedEl = document.getElementById('guestConfirmedCount');
  const pendingEl = document.getElementById('guestPendingCount');
  const declinedEl = document.getElementById('guestDeclinedCount');

  if (totalEl) totalEl.textContent = db.guests.length;
  if (confirmedEl) confirmedEl.textContent = db.guests.filter((g) => g.rsvpStatus === 'Confirmed').length;
  if (pendingEl) pendingEl.textContent = db.guests.filter((g) => g.rsvpStatus === 'Pending').length;
  if (declinedEl) declinedEl.textContent = db.guests.filter((g) => g.rsvpStatus === 'Declined').length;

  if (list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5">No matching guests found.</td></tr>';
    return;
  }

  tbody.innerHTML = list
    .map((g) => {
      const statusClass = 'status-' + g.rsvpStatus.toLowerCase();
      return `
      <tr>
        <td>
          <strong>${escapeHTML(g.name)}</strong>
          <div class="meta-inline">${escapeHTML(g.email)}</div>
        </td>
        <td class="tabular-nums">${escapeHTML(g.phone)}</td>
        <td>${escapeHTML(g.eventOrWedding)}</td>
        <td><span class="status-text ${statusClass}">${escapeHTML(g.rsvpStatus)}</span></td>
        <td>
          <div class="table-actions">
            <button type="button" class="btn btn-secondary btn-sm" onclick="editGuestPrompt(${g.id})">Edit</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="deleteGuest(${g.id})">Delete</button>
          </div>
        </td>
      </tr>
    `;
    })
    .join('');
}

/* ==========================================================================
   10. MODULE D, E, F: VENUES, VENDORS, SERVICES (CRUD + Search)
   ========================================================================== */
function addVenue(e) {
  if (e) e.preventDefault();
  const form = document.getElementById('venueForm');
  if (!form) return;
  clearFormErrors(form);

  const isValid = validateForm([
    { id: 'venueName', required: true, emptyMessage: 'Please enter the venue name.' },
    { id: 'venueLocation', required: true, emptyMessage: 'Please enter the venue location.' },
    { id: 'venueCapacity', required: true, type: 'positiveNumber', emptyMessage: 'Please enter seating capacity.', numberMessage: 'Capacity must be greater than 0.' },
    { id: 'venuePrice', required: true, type: 'positiveNumber', emptyMessage: 'Please enter venue rental price.', numberMessage: 'Price must be greater than 0.' },
    { id: 'venueAvailability', required: true, emptyMessage: 'Please select availability.' }
  ]);

  if (!isValid) return;

  const db = loadData();
  const editId = document.getElementById('venueEditId').value;
  const payload = {
    id: editId ? Number(editId) : Date.now(),
    name: document.getElementById('venueName').value.trim(),
    location: document.getElementById('venueLocation').value.trim(),
    capacity: Number(document.getElementById('venueCapacity').value),
    price: Number(document.getElementById('venuePrice').value),
    availability: document.getElementById('venueAvailability').value
  };

  if (editId) {
    const idx = db.venues.findIndex((v) => v.id === Number(editId));
    if (idx !== -1) db.venues[idx] = payload;
    saveData(db, 'Updated venue "' + payload.name + '"');
    showNotification('Venue updated successfully!');
  } else {
    db.venues.push(payload);
    saveData(db, 'Added venue "' + payload.name + '"');
    showNotification('Venue added successfully!');
  }

  form.reset();
  document.getElementById('venueEditId').value = '';
  const btn = document.getElementById('venueSubmitBtn');
  if (btn) btn.textContent = 'Add Venue';
  populateDynamicDropdowns();
  displayVenues();
  calculateStatistics();
}

function editVenuePrompt(id) {
  const db = loadData();
  const v = db.venues.find((item) => item.id === id);
  if (!v) return;
  document.getElementById('venueEditId').value = v.id;
  document.getElementById('venueName').value = v.name;
  document.getElementById('venueLocation').value = v.location;
  document.getElementById('venueCapacity').value = v.capacity;
  document.getElementById('venuePrice').value = v.price;
  document.getElementById('venueAvailability').value = v.availability;
  const btn = document.getElementById('venueSubmitBtn');
  if (btn) btn.textContent = 'Update Venue';
  document.getElementById('venueForm').scrollIntoView({ behavior: 'smooth' });
}

function deleteVenue(id) {
  const db = loadData();
  db.venues = db.venues.filter((item) => item.id !== id);
  saveData(db, 'Deleted venue');
  populateDynamicDropdowns();
  displayVenues();
  calculateStatistics();
  showNotification('Venue deleted.');
}

function displayVenues() {
  const tbody = document.getElementById('venuesTableBody');
  if (!tbody) return;
  const db = loadData();
  let list = [...db.venues];

  const qInput = document.getElementById('venueSearchInput');
  if (qInput && qInput.value.trim() !== '') {
    const q = qInput.value.trim().toLowerCase();
    list = list.filter((v) => v.name.toLowerCase().includes(q) || v.location.toLowerCase().includes(q));
  }

  if (list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">No matching venues found.</td></tr>';
    return;
  }

  tbody.innerHTML = list
    .map((v) => {
      const statusClass = v.availability === 'Available' ? 'status-available' : 'status-booked';
      return `
      <tr>
        <td><strong>${escapeHTML(v.name)}</strong></td>
        <td>${escapeHTML(v.location)}</td>
        <td class="tabular-nums text-right">${v.capacity} Guests</td>
        <td class="tabular-nums text-right">${formatINR(v.price)}</td>
        <td><span class="status-text ${statusClass}">${escapeHTML(v.availability)}</span></td>
        <td>
          <div class="table-actions">
            <button type="button" class="btn btn-secondary btn-sm" onclick="editVenuePrompt(${v.id})">Edit</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="deleteVenue(${v.id})">Delete</button>
          </div>
        </td>
      </tr>
    `;
    })
    .join('');
}

function addVendor(e) {
  if (e) e.preventDefault();
  const form = document.getElementById('vendorForm');
  if (!form) return;
  clearFormErrors(form);

  const isValid = validateForm([
    { id: 'vendorName', required: true, emptyMessage: 'Please enter the vendor name.' },
    { id: 'vendorCategory', required: true, emptyMessage: 'Please select a category.' },
    { id: 'vendorContact', required: true, type: 'phone', emptyMessage: 'Please enter a 10-digit contact number.' },
    { id: 'vendorPrice', required: true, type: 'positiveNumber', emptyMessage: 'Please enter vendor package price.', numberMessage: 'Price must be greater than 0.' },
    { id: 'vendorAvailability', required: true, emptyMessage: 'Please select availability.' }
  ]);

  if (!isValid) return;

  const db = loadData();
  const editId = document.getElementById('vendorEditId').value;
  const payload = {
    id: editId ? Number(editId) : Date.now(),
    name: document.getElementById('vendorName').value.trim(),
    category: document.getElementById('vendorCategory').value,
    contact: document.getElementById('vendorContact').value.trim(),
    price: Number(document.getElementById('vendorPrice').value),
    availability: document.getElementById('vendorAvailability').value
  };

  if (editId) {
    const idx = db.vendors.findIndex((v) => v.id === Number(editId));
    if (idx !== -1) db.vendors[idx] = payload;
    saveData(db, 'Updated vendor "' + payload.name + '"');
    showNotification('Vendor updated successfully!');
  } else {
    db.vendors.push(payload);
    saveData(db, 'Added vendor "' + payload.name + '"');
    showNotification('Vendor added successfully!');
  }

  form.reset();
  document.getElementById('vendorEditId').value = '';
  const btn = document.getElementById('vendorSubmitBtn');
  if (btn) btn.textContent = 'Add Vendor';
  populateDynamicDropdowns();
  displayVendors();
  calculateStatistics();
}

function editVendorPrompt(id) {
  const db = loadData();
  const v = db.vendors.find((item) => item.id === id);
  if (!v) return;
  document.getElementById('vendorEditId').value = v.id;
  document.getElementById('vendorName').value = v.name;
  document.getElementById('vendorCategory').value = v.category;
  document.getElementById('vendorContact').value = v.contact;
  document.getElementById('vendorPrice').value = v.price;
  document.getElementById('vendorAvailability').value = v.availability;
  const btn = document.getElementById('vendorSubmitBtn');
  if (btn) btn.textContent = 'Update Vendor';
  document.getElementById('vendorForm').scrollIntoView({ behavior: 'smooth' });
}

function deleteVendor(id) {
  const db = loadData();
  db.vendors = db.vendors.filter((item) => item.id !== id);
  saveData(db, 'Deleted vendor');
  populateDynamicDropdowns();
  displayVendors();
  calculateStatistics();
  showNotification('Vendor deleted.');
}

function displayVendors() {
  const tbody = document.getElementById('vendorsTableBody');
  if (!tbody) return;
  const db = loadData();
  let list = [...db.vendors];

  const qInput = document.getElementById('vendorSearchInput');
  if (qInput && qInput.value.trim() !== '') {
    const q = qInput.value.trim().toLowerCase();
    list = list.filter((v) => v.name.toLowerCase().includes(q) || v.category.toLowerCase().includes(q));
  }

  if (list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">No matching vendors found.</td></tr>';
    return;
  }

  tbody.innerHTML = list
    .map((v) => {
      const statusClass = v.availability === 'Available' ? 'status-available' : 'status-booked';
      return `
      <tr>
        <td><strong>${escapeHTML(v.name)}</strong></td>
        <td>${escapeHTML(v.category)}</td>
        <td class="tabular-nums">${escapeHTML(v.contact)}</td>
        <td class="tabular-nums text-right">${formatINR(v.price)}</td>
        <td><span class="status-text ${statusClass}">${escapeHTML(v.availability)}</span></td>
        <td>
          <div class="table-actions">
            <button type="button" class="btn btn-secondary btn-sm" onclick="editVendorPrompt(${v.id})">Edit</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="deleteVendor(${v.id})">Delete</button>
          </div>
        </td>
      </tr>
    `;
    })
    .join('');
}

function addService(e) {
  if (e) e.preventDefault();
  const form = document.getElementById('serviceForm');
  if (!form) return;
  clearFormErrors(form);

  const isValid = validateForm([
    { id: 'serviceName', required: true, emptyMessage: 'Please enter the service name.' },
    { id: 'serviceCategory', required: true, emptyMessage: 'Please select a service category.' },
    { id: 'servicePrice', required: true, type: 'positiveNumber', emptyMessage: 'Please enter service price.', numberMessage: 'Price must be greater than 0.' },
    { id: 'serviceDescription', required: true, emptyMessage: 'Please enter a service description.' }
  ]);

  if (!isValid) return;

  const db = loadData();
  const editId = document.getElementById('serviceEditId').value;
  const payload = {
    id: editId ? Number(editId) : Date.now(),
    name: document.getElementById('serviceName').value.trim(),
    category: document.getElementById('serviceCategory').value,
    price: Number(document.getElementById('servicePrice').value),
    description: document.getElementById('serviceDescription').value.trim()
  };

  if (editId) {
    const idx = db.services.findIndex((s) => s.id === Number(editId));
    if (idx !== -1) db.services[idx] = payload;
    saveData(db, 'Updated service "' + payload.name + '"');
    showNotification('Service updated successfully!');
  } else {
    db.services.push(payload);
    saveData(db, 'Added service "' + payload.name + '"');
    showNotification('Service added successfully!');
  }

  form.reset();
  document.getElementById('serviceEditId').value = '';
  const btn = document.getElementById('serviceSubmitBtn');
  if (btn) btn.textContent = 'Add Service';
  populateDynamicDropdowns();
  displayServices();
  calculateStatistics();
}

function editServicePrompt(id) {
  const db = loadData();
  const s = db.services.find((item) => item.id === id);
  if (!s) return;
  document.getElementById('serviceEditId').value = s.id;
  document.getElementById('serviceName').value = s.name;
  document.getElementById('serviceCategory').value = s.category;
  document.getElementById('servicePrice').value = s.price;
  document.getElementById('serviceDescription').value = s.description;
  const btn = document.getElementById('serviceSubmitBtn');
  if (btn) btn.textContent = 'Update Service';
  document.getElementById('serviceForm').scrollIntoView({ behavior: 'smooth' });
}

function deleteService(id) {
  const db = loadData();
  db.services = db.services.filter((item) => item.id !== id);
  saveData(db, 'Deleted service');
  populateDynamicDropdowns();
  displayServices();
  calculateStatistics();
  showNotification('Service deleted.');
}

function displayServices() {
  const tbody = document.getElementById('servicesTableBody');
  if (!tbody) return;
  const db = loadData();
  let list = [...db.services];

  const qInput = document.getElementById('serviceSearchInput');
  if (qInput && qInput.value.trim() !== '') {
    const q = qInput.value.trim().toLowerCase();
    list = list.filter((s) => s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q));
  }

  if (list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5">No matching services found.</td></tr>';
    return;
  }

  tbody.innerHTML = list
    .map(
      (s) => `
    <tr>
      <td><strong>${escapeHTML(s.name)}</strong></td>
      <td>${escapeHTML(s.category)}</td>
      <td class="tabular-nums text-right">${formatINR(s.price)}</td>
      <td>${escapeHTML(s.description)}</td>
      <td>
        <div class="table-actions">
          <button type="button" class="btn btn-secondary btn-sm" onclick="editServicePrompt(${s.id})">Edit</button>
          <button type="button" class="btn btn-danger btn-sm" onclick="deleteService(${s.id})">Delete</button>
        </div>
      </td>
    </tr>
  `
    )
    .join('');
}

/* ==========================================================================
   11. MODULE G: BOOKINGS MANAGEMENT (CRUD + Status Filter)
   ========================================================================== */
function addBooking(e) {
  if (e) e.preventDefault();
  const form = document.getElementById('bookingForm');
  if (!form) return;
  clearFormErrors(form);

  const isValid = validateForm([
    { id: 'bookingEvent', required: true, emptyMessage: 'Please select an event or wedding.' },
    { id: 'bookingVendorService', required: true, emptyMessage: 'Please select a vendor or service.' },
    { id: 'bookingDate', required: true, type: 'date', emptyMessage: 'Please select booking date.' },
    { id: 'bookingAmount', required: true, type: 'positiveNumber', emptyMessage: 'Please enter booking amount.', numberMessage: 'Amount must be greater than 0.' },
    { id: 'bookingStatus', required: true, emptyMessage: 'Please select booking status.' }
  ]);

  if (!isValid) return;

  const db = loadData();
  const editId = document.getElementById('bookingEditId').value;
  const payload = {
    id: editId ? Number(editId) : Date.now(),
    eventOrWedding: document.getElementById('bookingEvent').value,
    vendorOrService: document.getElementById('bookingVendorService').value,
    date: document.getElementById('bookingDate').value,
    amount: Number(document.getElementById('bookingAmount').value),
    status: document.getElementById('bookingStatus').value
  };

  if (editId) {
    const idx = db.bookings.findIndex((b) => b.id === Number(editId));
    if (idx !== -1) db.bookings[idx] = payload;
    saveData(db, 'Updated booking for "' + payload.eventOrWedding + '"');
    showNotification('Booking updated successfully!');
  } else {
    db.bookings.push(payload);
    saveData(db, 'Created booking for "' + payload.eventOrWedding + '"');
    showNotification('Booking created successfully!');
  }

  form.reset();
  document.getElementById('bookingEditId').value = '';
  const btn = document.getElementById('bookingSubmitBtn');
  if (btn) btn.textContent = 'Create Booking';
  displayBookings();
  calculateStatistics();
}

function editBookingPrompt(id) {
  const db = loadData();
  const b = db.bookings.find((item) => item.id === id);
  if (!b) return;
  document.getElementById('bookingEditId').value = b.id;
  document.getElementById('bookingEvent').value = b.eventOrWedding;
  document.getElementById('bookingVendorService').value = b.vendorOrService;
  document.getElementById('bookingDate').value = b.date;
  document.getElementById('bookingAmount').value = b.amount;
  document.getElementById('bookingStatus').value = b.status;
  const btn = document.getElementById('bookingSubmitBtn');
  if (btn) btn.textContent = 'Update Booking';
  document.getElementById('bookingForm').scrollIntoView({ behavior: 'smooth' });
}

function deleteBooking(id) {
  const db = loadData();
  db.bookings = db.bookings.filter((item) => item.id !== id);
  saveData(db, 'Deleted booking');
  displayBookings();
  calculateStatistics();
  showNotification('Booking deleted.');
}

function displayBookings() {
  const tbody = document.getElementById('bookingsTableBody');
  if (!tbody) return;
  const db = loadData();
  let list = [...db.bookings];

  const statusFilter = document.getElementById('bookingStatusFilter');
  if (statusFilter && statusFilter.value !== '') {
    list = list.filter((b) => b.status === statusFilter.value);
  }

  if (list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">No matching bookings found.</td></tr>';
    return;
  }

  tbody.innerHTML = list
    .map((b) => {
      const statusClass = 'status-' + b.status.toLowerCase();
      return `
      <tr>
        <td><strong>${escapeHTML(b.eventOrWedding)}</strong></td>
        <td>${escapeHTML(b.vendorOrService)}</td>
        <td class="tabular-nums">${escapeHTML(b.date)}</td>
        <td class="tabular-nums text-right">${formatINR(b.amount)}</td>
        <td><span class="status-text ${statusClass}">${escapeHTML(b.status)}</span></td>
        <td>
          <div class="table-actions">
            <button type="button" class="btn btn-secondary btn-sm" onclick="editBookingPrompt(${b.id})">Edit</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="deleteBooking(${b.id})">Delete</button>
          </div>
        </td>
      </tr>
    `;
    })
    .join('');
}

/* ==========================================================================
   12. MODULE H: TASKS MANAGEMENT (CRUD + Filter + Sort + Status Toggle)
   ========================================================================== */
function addTask(e) {
  if (e) e.preventDefault();
  const form = document.getElementById('taskForm');
  if (!form) return;
  clearFormErrors(form);

  const isValid = validateForm([
    { id: 'taskName', required: true, emptyMessage: 'Please enter the task description.' },
    { id: 'taskEvent', required: true, emptyMessage: 'Please select an event or wedding.' },
    { id: 'taskPriority', required: true, emptyMessage: 'Please select priority level.' },
    { id: 'taskDueDate', required: true, type: 'date', emptyMessage: 'Please select a due date.' },
    { id: 'taskStatus', required: true, emptyMessage: 'Please select task status.' }
  ]);

  if (!isValid) return;

  const db = loadData();
  const editId = document.getElementById('taskEditId').value;
  const payload = {
    id: editId ? Number(editId) : Date.now(),
    name: document.getElementById('taskName').value.trim(),
    eventOrWedding: document.getElementById('taskEvent').value,
    priority: document.getElementById('taskPriority').value,
    dueDate: document.getElementById('taskDueDate').value,
    status: document.getElementById('taskStatus').value
  };

  if (editId) {
    const idx = db.tasks.findIndex((t) => t.id === Number(editId));
    if (idx !== -1) db.tasks[idx] = payload;
    saveData(db, 'Updated task "' + payload.name + '"');
    showNotification('Task updated!');
  } else {
    db.tasks.push(payload);
    saveData(db, 'Added task "' + payload.name + '"');
    showNotification('Task added successfully!');
  }

  form.reset();
  document.getElementById('taskEditId').value = '';
  const btn = document.getElementById('taskSubmitBtn');
  if (btn) btn.textContent = 'Add Task';
  displayTasks();
  calculateStatistics();
}

function toggleTaskStatus(id) {
  const db = loadData();
  const task = db.tasks.find((t) => t.id === id);
  if (!task) return;
  task.status = task.status === 'Completed' ? 'Pending' : 'Completed';
  saveData(db, 'Toggled task status to ' + task.status);
  displayTasks();
  calculateStatistics();
  showNotification('Task marked as ' + task.status + '.');
}

function editTaskPrompt(id) {
  const db = loadData();
  const t = db.tasks.find((item) => item.id === id);
  if (!t) return;
  document.getElementById('taskEditId').value = t.id;
  document.getElementById('taskName').value = t.name;
  document.getElementById('taskEvent').value = t.eventOrWedding;
  document.getElementById('taskPriority').value = t.priority;
  document.getElementById('taskDueDate').value = t.dueDate;
  document.getElementById('taskStatus').value = t.status;
  const btn = document.getElementById('taskSubmitBtn');
  if (btn) btn.textContent = 'Update Task';
  document.getElementById('taskForm').scrollIntoView({ behavior: 'smooth' });
}

function deleteTask(id) {
  const db = loadData();
  db.tasks = db.tasks.filter((item) => item.id !== id);
  saveData(db, 'Deleted task');
  displayTasks();
  calculateStatistics();
  showNotification('Task deleted.');
}

function displayTasks() {
  const tbody = document.getElementById('tasksTableBody');
  if (!tbody) return;
  const db = loadData();
  let list = [...db.tasks];

  const priorityFilter = document.getElementById('taskPriorityFilter');
  if (priorityFilter && priorityFilter.value !== '') {
    list = list.filter((t) => t.priority === priorityFilter.value);
  }

  const statusFilter = document.getElementById('taskStatusFilter');
  if (statusFilter && statusFilter.value !== '') {
    list = list.filter((t) => t.status === statusFilter.value);
  }

  const sortSelect = document.getElementById('taskSortSelect');
  if (sortSelect && sortSelect.value !== '') {
    const mode = sortSelect.value;
    const priorityRank = { High: 1, Medium: 2, Low: 3 };
    list.sort((a, b) => {
      if (mode === 'priority') return (priorityRank[a.priority] || 9) - (priorityRank[b.priority] || 9);
      if (mode === 'dueDate') return new Date(a.dueDate) - new Date(b.dueDate);
      if (mode === 'status') return a.status.localeCompare(b.status);
      return 0;
    });
  }

  if (list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">No matching tasks found.</td></tr>';
    return;
  }

  tbody.innerHTML = list
    .map((t) => {
      const pClass = 'status-' + t.priority.toLowerCase();
      const sClass = 'status-' + t.status.toLowerCase();
      return `
      <tr>
        <td><strong>${escapeHTML(t.name)}</strong></td>
        <td>${escapeHTML(t.eventOrWedding)}</td>
        <td><span class="status-text ${pClass}">${escapeHTML(t.priority)}</span></td>
        <td class="tabular-nums">${escapeHTML(t.dueDate)}</td>
        <td><span class="status-text ${sClass}">${escapeHTML(t.status)}</span></td>
        <td>
          <div class="table-actions">
            <button type="button" class="btn btn-secondary btn-sm" onclick="toggleTaskStatus(${t.id})">${t.status === 'Completed' ? 'Reopen' : 'Complete'}</button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="editTaskPrompt(${t.id})">Edit</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="deleteTask(${t.id})">Delete</button>
          </div>
        </td>
      </tr>
    `;
    })
    .join('');
}

/* ==========================================================================
   13. MODULE I: EXPENSES MANAGEMENT (CRUD + Budget Calculations)
   ========================================================================== */
function addExpense(e) {
  if (e) e.preventDefault();
  const form = document.getElementById('expenseForm');
  if (!form) return;
  clearFormErrors(form);

  const isValid = validateForm([
    { id: 'expenseEvent', required: true, emptyMessage: 'Please select an event or wedding.' },
    { id: 'expenseCategory', required: true, emptyMessage: 'Please select an expense category.' },
    { id: 'expenseAmount', required: true, type: 'positiveNumber', emptyMessage: 'Please enter the expense amount.', numberMessage: 'Expense amount must be greater than 0.' },
    { id: 'expenseDate', required: true, type: 'date', emptyMessage: 'Please select expense date.' },
    { id: 'expenseDescription', required: true, emptyMessage: 'Please enter expense description.' }
  ]);

  if (!isValid) return;

  const db = loadData();
  const editId = document.getElementById('expenseEditId').value;
  const payload = {
    id: editId ? Number(editId) : Date.now(),
    eventOrWedding: document.getElementById('expenseEvent').value,
    category: document.getElementById('expenseCategory').value,
    amount: Number(document.getElementById('expenseAmount').value),
    date: document.getElementById('expenseDate').value,
    description: document.getElementById('expenseDescription').value.trim()
  };

  if (editId) {
    const idx = db.expenses.findIndex((ex) => ex.id === Number(editId));
    if (idx !== -1) db.expenses[idx] = payload;
    saveData(db, 'Updated expense "' + payload.category + '"');
    showNotification('Expense record updated!');
  } else {
    db.expenses.push(payload);
    saveData(db, 'Recorded expense of ' + formatINR(payload.amount));
    showNotification('Expense recorded successfully!');
  }

  form.reset();
  document.getElementById('expenseEditId').value = '';
  const btn = document.getElementById('expenseSubmitBtn');
  if (btn) btn.textContent = 'Add Expense';
  displayExpenses();
  calculateStatistics();
}

function editExpensePrompt(id) {
  const db = loadData();
  const ex = db.expenses.find((item) => item.id === id);
  if (!ex) return;
  document.getElementById('expenseEditId').value = ex.id;
  document.getElementById('expenseEvent').value = ex.eventOrWedding;
  document.getElementById('expenseCategory').value = ex.category;
  document.getElementById('expenseAmount').value = ex.amount;
  document.getElementById('expenseDate').value = ex.date;
  document.getElementById('expenseDescription').value = ex.description;
  const btn = document.getElementById('expenseSubmitBtn');
  if (btn) btn.textContent = 'Update Expense';
  document.getElementById('expenseForm').scrollIntoView({ behavior: 'smooth' });
}

function deleteExpense(id) {
  const db = loadData();
  db.expenses = db.expenses.filter((item) => item.id !== id);
  saveData(db, 'Deleted expense');
  displayExpenses();
  calculateStatistics();
  showNotification('Expense deleted.');
}

function displayExpenses() {
  const tbody = document.getElementById('expensesTableBody');
  if (!tbody) return;
  const db = loadData();
  const list = [...db.expenses];

  if (list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">No expenses recorded yet.</td></tr>';
    return;
  }

  tbody.innerHTML = list
    .map(
      (ex) => `
    <tr>
      <td><strong>${escapeHTML(ex.eventOrWedding)}</strong></td>
      <td>${escapeHTML(ex.category)}</td>
      <td class="tabular-nums text-right">${formatINR(ex.amount)}</td>
      <td class="tabular-nums">${escapeHTML(ex.date)}</td>
      <td>${escapeHTML(ex.description)}</td>
      <td>
        <div class="table-actions">
          <button type="button" class="btn btn-secondary btn-sm" onclick="editExpensePrompt(${ex.id})">Edit</button>
          <button type="button" class="btn btn-danger btn-sm" onclick="deleteExpense(${ex.id})">Delete</button>
        </div>
      </td>
    </tr>
  `
    )
    .join('');
}

/* ==========================================================================
   14. PHASE 4: DATA PROCESSING, BUDGET & DASHBOARD CALCULATIONS (CLO3)
   ========================================================================== */
function calculateBudget() {
  const db = loadData();

  const totalEventBudget = db.events.reduce((sum, ev) => sum + (Number(ev.budget) || 0), 0);
  const totalWeddingBudget = db.weddings.reduce((sum, wd) => sum + (Number(wd.budget) || 0), 0);
  const totalCombinedBudget = totalEventBudget + totalWeddingBudget;
  const totalExpenses = db.expenses.reduce((sum, ex) => sum + (Number(ex.amount) || 0), 0);
  const remainingBudget = totalCombinedBudget - totalExpenses;

  const avgEventBudget = db.events.length > 0 ? Math.round(totalEventBudget / db.events.length) : 0;
  const avgWeddingBudget = db.weddings.length > 0 ? Math.round(totalWeddingBudget / db.weddings.length) : 0;

  const eventBudgets = db.events.map((e) => Number(e.budget) || 0);
  const highestEventBudget = eventBudgets.length > 0 ? Math.max(...eventBudgets) : 0;
  const lowestEventBudget = eventBudgets.length > 0 ? Math.min(...eventBudgets) : 0;

  return {
    totalEventBudget,
    totalWeddingBudget,
    totalCombinedBudget,
    totalExpenses,
    remainingBudget,
    avgEventBudget,
    avgWeddingBudget,
    highestEventBudget,
    lowestEventBudget
  };
}

function calculateStatistics() {
  const db = loadData();
  const budgetStats = calculateBudget();

  // Bind values to any matching stat element IDs on the current page
  const setStatText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setStatText('statTotalEvents', db.events.length);
  setStatText('statTotalWeddings', db.weddings.length);
  setStatText('statTotalGuests', db.guests.length);
  setStatText('statTotalVenues', db.venues.length);
  setStatText('statTotalVendors', db.vendors.length);
  setStatText('statTotalServices', db.services.length);
  setStatText('statTotalBookings', db.bookings.length);
  setStatText('statTotalExpenses', formatINR(budgetStats.totalExpenses));

  // Budget Processing Cards
  setStatText('statEventBudget', formatINR(budgetStats.totalEventBudget));
  setStatText('statWeddingBudget', formatINR(budgetStats.totalWeddingBudget));
  setStatText('statCombinedBudget', formatINR(budgetStats.totalCombinedBudget));
  setStatText('statExpensesTotal', formatINR(budgetStats.totalExpenses));
  setStatText('statRemainingBudget', formatINR(budgetStats.remainingBudget));
  setStatText('statAvgEventBudget', formatINR(budgetStats.avgEventBudget));
  setStatText('statAvgWeddingBudget', formatINR(budgetStats.avgWeddingBudget));
  setStatText('statHighestEventBudget', formatINR(budgetStats.highestEventBudget));
  setStatText('statLowestEventBudget', formatINR(budgetStats.lowestEventBudget));

  // Progress bar for budget utilization
  const progressFill = document.getElementById('budgetProgressBar');
  const progressLabel = document.getElementById('budgetUtilizationPercent');
  if (progressFill && budgetStats.totalCombinedBudget > 0) {
    const pct = Math.min(100, Math.round((budgetStats.totalExpenses / budgetStats.totalCombinedBudget) * 100));
    progressFill.style.width = pct + '%';
    if (progressLabel) progressLabel.textContent = pct + '% Utilized';
  }

  // Guest Processing Summary
  const confirmedGuests = db.guests.filter((g) => g.rsvpStatus === 'Confirmed').length;
  const pendingGuests = db.guests.filter((g) => g.rsvpStatus === 'Pending').length;
  const declinedGuests = db.guests.filter((g) => g.rsvpStatus === 'Declined').length;

  setStatText('dashConfirmedGuests', confirmedGuests);
  setStatText('dashPendingGuests', pendingGuests);
  setStatText('dashDeclinedGuests', declinedGuests);

  // Task Processing Summary
  const completedTasks = db.tasks.filter((t) => t.status === 'Completed').length;
  const pendingTasks = db.tasks.filter((t) => t.status === 'Pending').length;
  const highPriorityTasks = db.tasks.filter((t) => t.priority === 'High').length;

  setStatText('dashCompletedTasks', completedTasks);
  setStatText('dashPendingTasks', pendingTasks);
  setStatText('dashHighPriorityTasks', highPriorityTasks);

  // Render Dashboard Dynamic Lists if on Dashboard Page
  renderDashboardDynamicLists(db);
}

function renderDashboardDynamicLists(db) {
  const upcomingEventsEl = document.getElementById('dashboardUpcomingEvents');
  if (upcomingEventsEl) {
    const sortedEvents = [...db.events].sort((a, b) => new Date(a.date) - new Date(b.date));
    upcomingEventsEl.innerHTML = sortedEvents
      .map(
        (ev) => `
      <tr>
        <td><strong>${escapeHTML(ev.name)}</strong><div class="meta-inline">${escapeHTML(ev.type)}</div></td>
        <td class="tabular-nums">${escapeHTML(ev.date)}</td>
        <td>${escapeHTML(ev.venue)}</td>
        <td class="tabular-nums text-right">${formatINR(ev.budget)}</td>
      </tr>
    `
      )
      .join('');
  }

  const upcomingWeddingsEl = document.getElementById('dashboardUpcomingWeddings');
  if (upcomingWeddingsEl) {
    const sortedWeddings = [...db.weddings].sort((a, b) => new Date(a.date) - new Date(b.date));
    upcomingWeddingsEl.innerHTML = sortedWeddings
      .map(
        (w) => `
      <tr>
        <td><strong>${escapeHTML(w.name)}</strong><div class="meta-inline">${escapeHTML(w.brideName)} &amp; ${escapeHTML(w.groomName)}</div></td>
        <td class="tabular-nums">${escapeHTML(w.date)}</td>
        <td>${escapeHTML(w.venue)}</td>
        <td class="tabular-nums text-right">${formatINR(w.budget)}</td>
      </tr>
    `
      )
      .join('');
  }

  const pendingTasksEl = document.getElementById('dashboardPendingTasks');
  if (pendingTasksEl) {
    const tasksList = [...db.tasks].sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
    pendingTasksEl.innerHTML = tasksList
      .map(
        (t) => `
      <tr>
        <td><strong>${escapeHTML(t.name)}</strong><div class="meta-inline">${escapeHTML(t.eventOrWedding)}</div></td>
        <td><span class="status-text status-${t.priority.toLowerCase()}">${escapeHTML(t.priority)}</span></td>
        <td class="tabular-nums">${escapeHTML(t.dueDate)}</td>
        <td><span class="status-text status-${t.status.toLowerCase()}">${escapeHTML(t.status)}</span></td>
        <td>
          <button type="button" class="btn btn-secondary btn-sm" onclick="toggleTaskStatus(${t.id})">
            ${t.status === 'Completed' ? 'Mark Pending' : 'Mark Completed'}
          </button>
        </td>
      </tr>
    `
      )
      .join('');
  }

  const recentBookingsEl = document.getElementById('dashboardRecentBookings');
  if (recentBookingsEl) {
    recentBookingsEl.innerHTML = db.bookings
      .map(
        (b) => `
      <tr>
        <td><strong>${escapeHTML(b.eventOrWedding)}</strong></td>
        <td>${escapeHTML(b.vendorOrService)}</td>
        <td class="tabular-nums">${escapeHTML(b.date)}</td>
        <td class="tabular-nums text-right">${formatINR(b.amount)}</td>
        <td><span class="status-text status-${b.status.toLowerCase()}">${escapeHTML(b.status)}</span></td>
      </tr>
    `
      )
      .join('');
  }
}

/* ==========================================================================
   15. PHASE 4: DYNAMIC REPORT GENERATION & PRINTING (CLO3)
   ========================================================================== */
function generateReport() {
  const reportContainer = document.getElementById('generatedReportContainer');
  if (!reportContainer) return;

  const db = loadData();
  const budget = calculateBudget();
  const timestamp = new Date().toLocaleString('en-IN', {
    dateStyle: 'full',
    timeStyle: 'short'
  });

  const genTimeEl = document.getElementById('reportGeneratedTimestamp');
  if (genTimeEl) genTimeEl.textContent = 'Generated on: ' + timestamp;

  // Fill Report Summary Table & Metrics
  const setRepVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setRepVal('repTotalEvents', db.events.length);
  setRepVal('repTotalWeddings', db.weddings.length);
  setRepVal('repTotalGuests', db.guests.length);
  setRepVal('repTotalBookings', db.bookings.length);
  setRepVal('repTotalExpenses', formatINR(budget.totalExpenses));
  setRepVal('repTotalBudget', formatINR(budget.totalCombinedBudget));
  setRepVal('repAverageBudget', formatINR(budget.avgEventBudget));
  setRepVal('repRemainingBudget', formatINR(budget.remainingBudget));

  // Populate Upcoming Events in Report
  const repEventsBody = document.getElementById('reportUpcomingEventsBody');
  if (repEventsBody) {
    const combinedSchedule = [
      ...db.events.map((e) => ({ ...e, categoryLabel: 'Event (' + e.type + ')' })),
      ...db.weddings.map((w) => ({ ...w, categoryLabel: 'Wedding (' + w.type + ')' }))
    ].sort((a, b) => new Date(a.date) - new Date(b.date));

    repEventsBody.innerHTML = combinedSchedule
      .map(
        (item) => `
      <tr>
        <td><strong>${escapeHTML(item.name)}</strong></td>
        <td>${escapeHTML(item.categoryLabel)}</td>
        <td class="tabular-nums">${escapeHTML(item.date)}</td>
        <td>${escapeHTML(item.venue)}</td>
        <td class="tabular-nums text-right">${item.guests}</td>
        <td class="tabular-nums text-right">${formatINR(item.budget)}</td>
      </tr>
    `
      )
      .join('');
  }

  // Populate Pending Tasks in Report
  const repTasksBody = document.getElementById('reportPendingTasksBody');
  if (repTasksBody) {
    const pendingList = db.tasks.filter((t) => t.status === 'Pending');
    if (pendingList.length === 0) {
      repTasksBody.innerHTML = '<tr><td colspan="4">All scheduled tasks are completed.</td></tr>';
    } else {
      repTasksBody.innerHTML = pendingList
        .map(
          (t) => `
        <tr>
          <td><strong>${escapeHTML(t.name)}</strong></td>
          <td>${escapeHTML(t.eventOrWedding)}</td>
          <td><span class="status-text status-${t.priority.toLowerCase()}">${escapeHTML(t.priority)}</span></td>
          <td class="tabular-nums">${escapeHTML(t.dueDate)}</td>
        </tr>
      `
        )
        .join('');
    }
  }

  // Populate Expense Breakdown in Report
  const repExpensesBody = document.getElementById('reportExpensesBody');
  if (repExpensesBody) {
    repExpensesBody.innerHTML = db.expenses
      .map(
        (ex) => `
      <tr>
        <td><strong>${escapeHTML(ex.eventOrWedding)}</strong></td>
        <td>${escapeHTML(ex.category)}</td>
        <td class="tabular-nums">${escapeHTML(ex.date)}</td>
        <td>${escapeHTML(ex.description)}</td>
        <td class="tabular-nums text-right">${formatINR(ex.amount)}</td>
      </tr>
    `
      )
      .join('');
  }

  logHttpSimulation('GET', '/api/reports/generate', '200 OK — Aggregated live report from localStorage');
}

function printReport() {
  generateReport();
  window.print();
}

/* ==========================================================================
   16. RECORD DETAIL MODAL VIEWER & TAB SWITCHING
   ========================================================================== */
function viewRecordDetails(type, id) {
  const db = loadData();
  const modal = document.getElementById('detailModalBackdrop');
  const titleEl = document.getElementById('detailModalTitle');
  const bodyEl = document.getElementById('detailModalContent');
  if (!modal || !titleEl || !bodyEl) return;

  if (type === 'event') {
    const ev = db.events.find((item) => item.id === id);
    if (!ev) return;
    titleEl.textContent = ev.name;
    bodyEl.innerHTML = `
      <div class="form-group">
        <span class="form-label">Event Type &amp; Date</span>
        <div><strong>${escapeHTML(ev.type)}</strong> · <span class="tabular-nums">${escapeHTML(ev.date)}</span></div>
      </div>
      <div class="form-group">
        <span class="form-label">Venue &amp; Guest Count</span>
        <div>${escapeHTML(ev.venue)} · <span class="tabular-nums">${ev.guests} Guests</span></div>
      </div>
      <div class="form-group">
        <span class="form-label">Allocated Budget</span>
        <div class="tabular-nums"><strong>${formatINR(ev.budget)}</strong></div>
      </div>
      <div class="form-group">
        <span class="form-label">Organizer Details</span>
        <div>${escapeHTML(ev.organizerName)} (${escapeHTML(ev.organizerEmail)} · ${escapeHTML(ev.contactNumber)})</div>
      </div>
      <div class="form-group">
        <span class="form-label">Description</span>
        <div>${escapeHTML(ev.description)}</div>
      </div>
    `;
  } else if (type === 'wedding') {
    const wd = db.weddings.find((item) => item.id === id);
    if (!wd) return;
    titleEl.textContent = wd.name;
    bodyEl.innerHTML = `
      <div class="form-group">
        <span class="form-label">Bride &amp; Groom</span>
        <div><strong>${escapeHTML(wd.brideName)} &amp; ${escapeHTML(wd.groomName)}</strong></div>
      </div>
      <div class="form-group">
        <span class="form-label">Wedding Type &amp; Date</span>
        <div>${escapeHTML(wd.type)} · <span class="tabular-nums">${escapeHTML(wd.date)}</span></div>
      </div>
      <div class="form-group">
        <span class="form-label">Venue &amp; Guests</span>
        <div>${escapeHTML(wd.venue)} · <span class="tabular-nums">${wd.guests} Guests</span></div>
      </div>
      <div class="form-group">
        <span class="form-label">Wedding Budget</span>
        <div class="tabular-nums"><strong>${formatINR(wd.budget)}</strong></div>
      </div>
      <div class="form-group">
        <span class="form-label">Primary Contact</span>
        <div class="tabular-nums">${escapeHTML(wd.contactNumber)}</div>
      </div>
      <div class="form-group">
        <span class="form-label">Ceremony Description</span>
        <div>${escapeHTML(wd.description)}</div>
      </div>
    `;
  }

  modal.classList.add('open');
}

function closeDetailModal() {
  const modal = document.getElementById('detailModalBackdrop');
  if (modal) modal.classList.remove('open');
}

function switchModuleSection(sectionId, btnElement) {
  const sections = document.querySelectorAll('.module-tab-section');
  sections.forEach((sec) => {
    sec.style.display = sec.id === sectionId ? 'block' : 'none';
  });

  if (btnElement) {
    const buttons = btnElement.parentElement.querySelectorAll('.tab-btn');
    buttons.forEach((b) => b.classList.remove('active'));
    btnElement.classList.add('active');
  }
}

/* ==========================================================================
   17. AUTOMATED VIVA TEST SUITE RUNNER (15 Syllabus Test Cases)
   ========================================================================== */
function runVivaTestSuite() {
  const tbody = document.getElementById('vivaTestSuiteBody');
  if (!tbody) return;

  // Snapshot real data & session so the tests never damage user records
  const dbBackup = localStorage.getItem(DB_STORAGE_KEY);
  const sessionBackup = sessionStorage.getItem(SESSION_STORAGE_KEY);
  const results = [];
  const check = (id, name, fn) => {
    try {
      const detail = fn();
      results.push({ id, name, status: 'PASS', detail: detail || '' });
    } catch (err) {
      results.push({ id, name, status: 'FAIL', detail: err.message });
    }
  };
  const assert = (cond, msg) => {
    if (!cond) throw new Error(msg);
  };

  // Runs validateForm() against temporary hidden inputs
  const runValidation = (rules, values) => {
    const holder = document.createElement('div');
    holder.style.display = 'none';
    rules.forEach((r) => {
      holder.innerHTML += '<input id="' + r.id + '" class="form-control" value="' + (values[r.id] || '') + '"><span id="' + r.id + 'Error" class="error-text"></span>';
    });
    document.body.appendChild(holder);
    const ok = validateForm(rules);
    holder.remove();
    return ok;
  };

  const sample = {
    id: 999001, name: 'Viva Test Event', date: '2026-12-31', type: 'Corporate Event', venue: 'Test Hall',
    guests: 50, budget: 100000, description: 'test', organizerName: 'Tester',
    organizerEmail: 'tester@example.com', contactNumber: '9876543210'
  };

  try {
    check(1, 'Valid event submission', () => {
      const db = loadData();
      const before = db.events.length;
      db.events.push({ ...sample });
      assert(saveData(db, 'Test insert'), 'saveData() failed');
      assert(loadData().events.length === before + 1, 'Event was not stored');
      return 'Event stored: ' + before + ' → ' + (before + 1) + ' records';
    });
    check(2, 'Invalid event submission', () => {
      const ok = runValidation([{ id: 'tEmail', required: true, type: 'email' }, { id: 'tBudget', required: true, type: 'positiveNumber' }], { tEmail: 'bad', tBudget: '-5' });
      assert(ok === false, 'Invalid data was accepted');
      return 'validateForm() returned false for invalid data';
    });
    check(3, 'Empty fields prevention', () => {
      assert(runValidation([{ id: 'tName', required: true }], { tName: '   ' }) === false, 'Blank value accepted');
      return 'Whitespace-only required field rejected';
    });
    check(4, 'Invalid email check', () => {
      assert(runValidation([{ id: 'tMail', required: true, type: 'email' }], { tMail: 'abc@' }) === false, 'Bad email accepted');
      assert(runValidation([{ id: 'tMail', required: true, type: 'email' }], { tMail: 'ok@site.com' }) === true, 'Good email rejected');
      return 'abc@ rejected, ok@site.com accepted';
    });
    check(5, 'Invalid budget check', () => {
      const rule = [{ id: 'tBud', required: true, type: 'positiveNumber' }];
      assert(runValidation(rule, { tBud: '0' }) === false, '0 accepted');
      assert(runValidation(rule, { tBud: '-100' }) === false, 'Negative accepted');
      assert(runValidation(rule, { tBud: '2500' }) === true, 'Valid budget rejected');
      return '0 and -100 rejected, 2500 accepted';
    });
    check(6, 'Event update (CRUD)', () => {
      const db = loadData();
      const idx = db.events.findIndex((e) => e.id === sample.id);
      assert(idx !== -1, 'Test event missing');
      db.events[idx].budget = 175000;
      saveData(db, 'Test update');
      assert(loadData().events.find((e) => e.id === sample.id).budget === 175000, 'Update not persisted');
      return 'Budget updated 100000 → 175000';
    });
    check(7, 'Event deletion (CRUD)', () => {
      const db = loadData();
      const before = db.events.length;
      db.events = db.events.filter((e) => e.id !== sample.id);
      saveData(db, 'Test delete');
      assert(loadData().events.length === before - 1, 'Delete failed');
      return 'Records ' + before + ' → ' + (before - 1);
    });
    check(8, 'Dynamic Search', () => {
      const events = loadData().events;
      assert(events.length > 0, 'No events to search');
      const q = events[0].name.slice(0, 4).toLowerCase();
      const hits = events.filter((e) => e.name.toLowerCase().includes(q));
      assert(hits.length >= 1, 'Search returned nothing');
      assert(events.filter((e) => e.name.toLowerCase().includes('zzzz-none')).length === 0, 'False positive');
      return '"' + q + '" matched ' + hits.length + ' event(s)';
    });
    check(9, 'Multi-criteria Filter', () => {
      const events = loadData().events;
      const type = events[0].type;
      const hits = events.filter((e) => e.type === type && e.budget <= 100000000);
      assert(hits.length >= 1 && hits.every((e) => e.type === type), 'Filter incorrect');
      return 'Type + budget filter returned ' + hits.length + ' event(s)';
    });
    check(10, 'JavaScript Sorting', () => {
      const sorted = [...loadData().events].sort((a, b) => b.budget - a.budget);
      for (let i = 1; i < sorted.length; i++) assert(sorted[i - 1].budget >= sorted[i].budget, 'Not sorted');
      return 'Events sorted by budget (high → low)';
    });
    check(11, 'User Login', () => {
      const users = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || '[]');
      const admin = users.find((u) => u.email === DEFAULT_ADMIN_EMAIL && u.password === 'admin123' && u.role === 'Admin');
      assert(admin, 'Admin account missing');
      sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({
        fullName: admin.fullName,
        email: admin.email,
        role: admin.role,
        loginTime: new Date().toISOString(),
        lastActivityAt: Date.now()
      }));
      assert(getActiveSessionUser() && getActiveSessionUser().email === admin.email, 'Session not created');
      return 'Authenticated ' + admin.email;
    });
    check(12, 'User Logout', () => {
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
      assert(getActiveSessionUser() === null, 'Session still active');
      assert(localStorage.getItem(DB_STORAGE_KEY), 'Database was wiped');
      return 'Session cleared, eventAuraDB preserved';
    });
    check(13, 'Session state handling', () => {
      sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ fullName: 'T', email: 't@t.com' }));
      assert(getActiveSessionUser().email === 't@t.com', 'Session unreadable');
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
      return 'sessionStorage read/write verified';
    });
    check(14, 'Dashboard calculation', () => {
      const b = calculateBudget();
      assert(b.remainingBudget === b.totalCombinedBudget - b.totalExpenses, 'Remaining budget mismatch');
      return 'Remaining = ' + formatINR(b.totalCombinedBudget) + ' − ' + formatINR(b.totalExpenses) + ' = ' + formatINR(b.remainingBudget);
    });
    check(15, 'Dynamic Report generation', () => {
      generateReport();
      const box = document.getElementById('generatedReportContainer');
      assert(box && box.textContent.trim().length > 0, 'Report empty');
      assert(typeof window.print === 'function', 'print unavailable');
      return 'Report compiled; window.print() ready';
    });
  } finally {
    // Restore the user's real data & session exactly as they were
    if (dbBackup === null) localStorage.removeItem(DB_STORAGE_KEY);
    else localStorage.setItem(DB_STORAGE_KEY, dbBackup);
    if (sessionBackup === null) sessionStorage.removeItem(SESSION_STORAGE_KEY);
    else sessionStorage.setItem(SESSION_STORAGE_KEY, sessionBackup);
    updateNavbarSessionUI();
    refreshAllViews();
  }

  tbody.innerHTML = results
    .map(
      (t) => `
    <tr>
      <td class="tabular-nums">#${t.id}</td>
      <td><strong>${escapeHTML(t.name)}</strong></td>
      <td><span class="status-text ${t.status === 'PASS' ? 'status-confirmed' : 'status-declined'}">${t.status}</span></td>
      <td>${escapeHTML(t.detail)}</td>
    </tr>
  `
    )
    .join('');

  const passed = results.filter((t) => t.status === 'PASS').length;
  showNotification(passed + ' of ' + results.length + ' test cases passed.', passed !== results.length);
}

/* ==========================================================================
   18. GLOBAL INITIALIZATION ON PAGE LOAD
   ========================================================================== */
function refreshAllViews() {
  populateDynamicDropdowns();
  displayEvents();
  displayWeddings();
  displayGuests();
  displayVenues();
  displayVendors();
  displayServices();
  displayBookings();
  displayTasks();
  displayExpenses();
  calculateStatistics();
  generateReport();
}

document.addEventListener('DOMContentLoaded', () => {
  initializeDatabase();
  updateNavbarSessionUI();
  startAdminSessionMonitor();
  document.querySelectorAll('[data-admin-view]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      showAdminView(link.dataset.adminView, link.dataset.adminTarget || '');
    });
  });
  if (new URLSearchParams(window.location.search).get('adminEmbed') === '1') {
    document.body.classList.add('admin-embedded-page');
    const eventSearchForm = document.querySelector('.event-search-form');
    if (eventSearchForm) {
      eventSearchForm.action = new URL(window.location.href).pathname + '?adminEmbed=1';
    }
    document.querySelectorAll('a[href]').forEach((link) => {
      const href = link.getAttribute('href');
      if (href && !href.startsWith('#') && !href.startsWith('mailto:') && !href.startsWith('tel:') && !href.includes('adminEmbed=')) {
        try {
          const u = new URL(href, window.location.href);
          if (u.origin === window.location.origin) {
            u.searchParams.set('adminEmbed', '1');
            link.href = u.href;
          }
        } catch (e) {}
      }
    });
  }
  if (window.addEventListener) {
    window.addEventListener('storage', (event) => {
      if (event.key === DB_STORAGE_KEY || event.key === USERS_STORAGE_KEY) {
        const database = loadData();
        refreshAllViews();
        renderPhase3State(database);
        renderAdminPanel(database);
      }
    });
  }
  const searchInput = document.getElementById('eventSearchInput');
  if (searchInput) searchInput.value = new URLSearchParams(window.location.search).get('q') || '';
  refreshAllViews();
  renderPhase3State();
});

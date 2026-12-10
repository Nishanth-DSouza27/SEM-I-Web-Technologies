# ✦ EVENTAURA – EVENT AND WEDDING MANAGEMENT SYSTEM

**Tagline:** *"Plan. Manage. Celebrate."*

---

## 1. Project Title
**EVENTAURA – Event and Wedding Management System**

## 2. Project Objective
The objective of **EventAura** is to design and implement a complete, academic Web Technology application using strictly **HTML5, CSS3, and Vanilla JavaScript** (without external frontend or backend frameworks) that demonstrates all four Course Learning Outcome (CLO) phases of the Web Technology syllabus:
1. Enter multi-field event, wedding, guest, venue, vendor, service, booking, task, and expense information.
2. Validate user input on the client side before processing.
3. Simulate client-server request/response handling (`GET` and `POST`) and store data persistently in `localStorage`.
4. Maintain user authentication and session state using `sessionStorage`.
5. Perform full CRUD (`CREATE`, `READ`, `UPDATE`, `DELETE`) operations dynamically without unnecessary page reloads.
6. Search, filter, and sort records dynamically.
7. Process financial budgets, guest RSVPs, and task metrics in real time.
8. Generate and print executive reports using `window.print()`.

**Core Architectural Flow:**
`INPUT → PROCESS → STORE → RETRIEVE → FILTER → CALCULATE → DISPLAY`

---

## 3. Problem Statement
Planning large-scale corporate events and multi-day weddings involves coordinating numerous independent entities: event schedules, wedding ceremonies, guest RSVPs, venue capacities, vendor contracts, service packages, bookings, operational tasks, and expense ledgers. Manual spreadsheets or static web pages lack input validation, structured persistence, real-time budget deduction, and instant reporting, leading to budget overruns and missed operational deadlines.

---

## 4. Proposed Solution
**EventAura** provides an integrated, 6-page browser-executable Web Technology system powered by a unified client-side database (`eventAuraDB` in `localStorage`) and session manager (`sessionStorage`). It validates every form entry, dynamically updates DOM tables and KPI cards, computes remaining budgets automatically (`Remaining Budget = Total Budget - Total Expenses`), and generates printable executive reports.

---

## 5. Technologies Used
- **HTML5:** Semantic structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, modal dialogs, and accessible forms).
- **CSS3:** Custom CSS variables (`:root`), responsive CSS Grid & Flexbox layouts, dark premium glassmorphism surfaces, tabular numerals (`font-variant-numeric: tabular-nums`), and `@media print` rules.
- **Vanilla JavaScript (ES6+):** DOM manipulation, event handling, regular-expression form validation, `localStorage` persistence, `sessionStorage` authentication state, array processing (`.filter()`, `.sort()`, `.reduce()`, `.map()`), and `window.print()`.

*(Strictly zero external frameworks: No React, Angular, Vue, Bootstrap, Tailwind, or jQuery.)*

---

## 6. Project Modules
EventAura manages **10 interconnected modules** across **6 HTML pages**:
1. **Events Module** (`event-management.html`)
2. **Weddings Module** (`wedding-management.html`)
3. **Guests & RSVP Module** (`wedding-management.html`)
4. **Venues Module** (`services.html`)
5. **Vendors Module** (`services.html`)
6. **Services Module** (`services.html`)
7. **Bookings Module** (`services.html`)
8. **Tasks Module** (`event-management.html` & `dashboard.html`)
9. **Expenses Module** (`event-management.html`)
10. **Dashboard & Reports Module** (`dashboard.html` & `reports.html`)

---

## 7. Phase 1 Implementation – Basic Web Interface and Data Input (CLO1)
- **Data-Oriented Use Cases:** Implemented 9 distinct data entry forms (Create Event, Create Wedding, Add Guest, Add Venue, Add Vendor, Add Service, Create Booking, Add Task, Add Expense).
- **Multi-Page HTML Architecture:** Created `index.html`, `event-management.html`, `wedding-management.html`, `dashboard.html`, `services.html`, and `reports.html` with consistent top navigation and Sign In access.
- **Client-Side Validation (`validateForm()`):** Validates required fields, email format via Regex, 10-digit phone numbers, positive numeric values for budgets/guests/prices (`> 0`), valid dates, minimum password length (6 characters), and password confirmation matching. Displays friendly inline error messages below the respective input fields.

---

## 8. Phase 2 Implementation – Client-Server Data Flow Simulation (CLO2)
- **HTTP GET/POST Concept Simulation:** Because the project runs purely in the browser using HTML5, CSS3, and Vanilla JavaScript without a Java Servlet container, client-server communication is simulated in `assets/app.js`:
  - `loadData()` simulates an **HTTP GET** request (`GET /api/eventAuraDB`) to retrieve JSON collections from `localStorage`.
  - `saveData(db, summary)` simulates an **HTTP POST** request (`POST /api/eventAuraDB`) to process and persist form submissions.
  - Every page displays a live **Phase 2 Client-Server Flow Banner** (`#httpSimulationLog`) showing the latest simulated HTTP method, endpoint, status code (`200 OK` / `201 Created`), and timestamp.
- **Dynamic DOM Responses:** Submitting any form updates the corresponding table, counters, and notifications immediately without reloading the browser page.
- **Login & Session State:** Users can register (`registerUser()`) and sign in (`loginUser()`). Accounts are stored in `localStorage` (`eventAuraUsers`), while the active user session is stored in `sessionStorage` (`eventAuraActiveUser`).

---

## 9. Phase 3 Implementation – Data Handling and State Management (CLO3)
- **Structured Storage (`eventAuraDB`):** Stores arrays of objects for `events`, `weddings`, `guests`, `venues`, `vendors`, `services`, `bookings`, `tasks`, and `expenses`.
- **Full CRUD Operations:** Implemented `CREATE`, `READ`, `UPDATE`, and `DELETE` across Events, Weddings, Guests, Venues, Vendors, Services, Bookings, Tasks, and Expenses.
- **Search Functionality:** Live search on Events (Name, Type, Venue), Weddings (Name, Bride, Groom, Venue), Guests (Name, Email), Venues (Name, Location), Vendors (Name, Category), and Services (Name, Category).
- **Filtering:** Multi-criteria filtering on Events (Type, Date, Budget), Weddings (Type, Date, Budget), Guests (RSVP Status), Tasks (Priority, Status), and Bookings (Status).
- **Sorting:** Dynamic JavaScript sorting on Events (Name, Date, Budget High/Low, Guest Count) and Tasks (Priority, Due Date, Status).

---

## 10. Phase 4 Implementation – Data Processing and Final Integration (CLO3)
- **Financial & Budget Processing (`calculateBudget()`):**
  - Calculates Total Event Budget, Total Wedding Budget, Total Combined Budget, Total Expenses, Average Event Budget, Average Wedding Budget, Highest Event Budget, and Lowest Event Budget.
  - Computes `Remaining Budget = Total Combined Budget - Total Expenses` and updates the visual utilization bar.
- **Guest RSVP Processing:** Calculates Total Guests, Confirmed Guests, Pending Guests, and Declined Guests.
- **Task Processing:** Calculates Completed Tasks, Pending Tasks, and High Priority Tasks, with one-click status toggling (`toggleTaskStatus()`).
- **Executive Dashboard (`dashboard.html`):** Displays 8 core statistic cards, budget processing metrics, RSVP/Task summaries, Upcoming Events, Upcoming Weddings, Pending Tasks, and Recent Bookings.
- **Dynamic Report Generation (`reports.html`):** `generateReport()` compiles live database figures into a structured executive report and `printReport()` triggers `window.print()` with dedicated `@media print` styling.

---

## 11. Complete Data Flow
```text
USER
 ↓
HTML5 FORM INPUT (9 Forms across pages)
 ↓
JAVASCRIPT VALIDATION (validateForm() checks empty, email, phone, >0 budget)
 ↓
POST REQUEST SIMULATION (saveData() processes payload)
 ↓
LOCAL STORAGE PERSISTENCE (eventAuraDB JSON object)
 ↓
GET REQUEST SIMULATION (loadData() retrieves collections)
 ↓
SEARCH / FILTER / SORT (.filter() and .sort() pipelines)
 ↓
AGGREGATION & CALCULATIONS (calculateBudget() & calculateStatistics())
 ↓
DYNAMIC DOM DISPLAY (Tables, Dashboard Cards & Printable Report)
```

---

## 12. LocalStorage Usage
- **Key `eventAuraDB`:** Stores the complete JSON object containing all 9 entity arrays (`events`, `weddings`, `guests`, `venues`, `vendors`, `services`, `bookings`, `tasks`, `expenses`). Data persists across browser refreshes and tab closures.
- **Key `eventAuraUsers`:** Stores registered user accounts (`fullName`, `email`, `password`). Pre-seeded with demo account `planner@eventaura.in` / `password123`.

---

## 13. SessionStorage Usage
- **Key `eventAuraActiveUser`:** Stores the currently logged-in user's session object (`fullName`, `email`, `loginTime`).
- When signed in, the navigation bar displays `"Welcome, [User Name]"` and switches the button to `"Sign Out"`.
- Clicking **Sign Out** calls `logoutUser()`, which clears `sessionStorage` while leaving `localStorage` (`eventAuraDB`) intact.

---

## 14. Validation Rules
Implemented in `validateForm()` inside `assets/app.js`:
- **Empty Field Prevention:** Rejects blank or whitespace-only required inputs.
- **Email Validation:** `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- **Phone Validation:** `/^[0-9]{10}$/` (10-digit contact number)
- **Positive Numbers:** Ensures Budgets, Guest Counts, Venue Capacities, Prices, and Amounts are numeric and `> 0`.
- **Duplicate Record Check:** Prevents adding an event with the exact same name and date.
- **Password Rules:** Enforces minimum 6 characters and matching confirmation password during Sign Up.

---

## 15. CRUD Operations
Every primary module supports:
- **Create:** Add new record via validated form (`addEvent`, `addWedding`, `addGuest`, `addVenue`, `addVendor`, `addService`, `addBooking`, `addTask`, `addExpense`).
- **Read:** Dynamically render tables and modal detail views (`displayEvents`, `viewRecordDetails`, etc.).
- **Update:** Click **Edit** on any row to populate the form, modify fields, and save changes back to `localStorage`.
- **Delete:** Click **Delete** on any row to remove the record from `localStorage` and immediately recalculate statistics.

---

## 16. Search, Filtering, and Sorting
- **Search:** Uses `.filter()` with case-insensitive `.toLowerCase().includes(query)` triggered on `oninput`.
- **Filtering:** Chains `.filter()` predicates for Type, Date, Budget ceiling, RSVP Status, Priority, and Booking Status.
- **Sorting:** Uses `.sort()` with `localeCompare()` for strings, `new Date()` comparison for dates, numeric subtraction for budgets/guest counts, and priority rank mapping (`High: 1, Medium: 2, Low: 3`).

---

## 17. Data Processing & Formulas
- `Total Event Budget = sum(events.budget)`
- `Total Wedding Budget = sum(weddings.budget)`
- `Total Combined Budget = Total Event Budget + Total Wedding Budget`
- `Total Expenses = sum(expenses.amount)`
- `Remaining Budget = Total Combined Budget - Total Expenses`
- `Average Event Budget = Math.round(Total Event Budget / events.length)`
- `Highest / Lowest Event Budget = Math.max(...budgets) / Math.min(...budgets)`

---

## 18. Report Generation
Located in `reports.html` and powered by `generateReport()` and `printReport()`:
- Dynamically populates Total Events, Total Weddings, Total Guests, Total Bookings, Total Expenses, Total Budget, Average Budget, Remaining Budget, Upcoming Schedule, Pending Tasks, and Expense Statement.
- Clicking **Print Report** invokes `window.print()`, and `@media print` in `assets/style.css` hides navigation bars and interactive buttons to produce a clean paper/PDF report.

---

## 19. Testing (15 Syllabus Test Cases)
An interactive test runner (`runVivaTestSuite()`) is built into `reports.html` covering all 15 required test cases:
1. Valid event submission
2. Invalid event submission
3. Empty fields prevention
4. Invalid email check
5. Invalid budget check (`<= 0`)
6. Event update
7. Event deletion
8. Dynamic Search
9. Multi-criteria Filter
10. JavaScript Sorting
11. User Login
12. User Logout
13. Session handling (`sessionStorage`)
14. Dashboard budget & KPI calculation
15. Dynamic Report generation & print readiness

---

## 20. How to Run the Project
1. **Direct Browser Execution:** Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari).
2. **Local Development Server:** Run `npm run dev` (or any static HTTP server) and open `http://localhost:3000`.
3. Use the navigation bar to switch between **Home**, **Events**, **Weddings**, **Dashboard**, **Services**, and **Reports**.

---

## 21. Limitations
- Because this implementation strictly adheres to the **HTML5 + CSS3 + Vanilla JavaScript** constraint without an external backend server or database engine, server-side Java Servlets and relational databases are simulated on the client using `localStorage` and `sessionStorage`.
- Data is stored per browser profile on the local machine.

---

## 22. Future Enhancements
- Connect the simulated `loadData()` and `saveData()` functions to Java Servlets / REST endpoints backed by MySQL or PostgreSQL.
- Add role-based access control (Admin, Organizer, Vendor, Client) and automated email invitations for guest RSVPs.

---

## 23. Syllabus Mapping Table (Phase | Feature | Technology | CLO)

| Phase | Feature | Technology | CLO |
| :--- | :--- | :--- | :--- |
| **Phase 1** | Multi-page HTML structure, 9 data-entry forms (Event, Wedding, Guest, Venue, Vendor, Service, Booking, Task, Expense), and client-side JavaScript validation (`validateForm()`) | HTML5, CSS3, Vanilla JS | **CLO1** |
| **Phase 2** | Simulated HTTP GET/POST request-response flow (`loadData()` / `saveData()`), dynamic DOM updates without page reload, and Sign In / Sign Up with `sessionStorage` | JavaScript DOM, `localStorage`, `sessionStorage` | **CLO2** |
| **Phase 3** | Structured `eventAuraDB` persistence, full CRUD operations, live search, multi-criteria filtering, and JavaScript sorting | Vanilla JS Objects/Arrays, `localStorage` | **CLO3** |
| **Phase 4** | Financial budget aggregation (`Remaining = Total - Expenses`), RSVP & task processing, 8-card Executive Dashboard, printable Report (`window.print()`), and 15-case Test Suite | Vanilla JS Reducers/Math, CSS `@media print` | **CLO3** |

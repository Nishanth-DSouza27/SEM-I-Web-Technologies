# Phase 3: Data Handling and State Management

This guide maps the Phase 3 requirements to the EventAura implementation and gives a short demonstration flow.

## Where It Is Implemented

- [assets/app.js](assets/app.js) contains the storage, session, CRUD, search, filtering, sorting, and rendering logic.
- [index.html](index.html) includes the live Phase 3 state inspector and the session-gated Administrator Overview.
- [event-management.html](event-management.html) manages events, tasks, and expenses.
- [wedding-management.html](wedding-management.html) manages weddings and guests/RSVPs.
- [services.html](services.html) manages venues, vendors, services, and bookings.

## Requirement Mapping

### 1. Store and manage submitted data

`initializeDatabase()` creates the `eventAuraDB` JSON database in `localStorage` with these collections: `events`, `weddings`, `guests`, `venues`, `vendors`, `services`, `bookings`, `tasks`, and `expenses`.

Each form validates its values and then its JavaScript handler creates or updates a record. `saveData()` serializes the complete database back to `localStorage`. The data remains available after refreshing or closing the browser tab. Each module also supports deletion.

### 2. Display processed data dynamically

The `displayEvents()`, `displayWeddings()`, `displayGuests()`, `displayVenues()`, `displayVendors()`, `displayServices()`, `displayBookings()`, `displayTasks()`, and `displayExpenses()` functions read the stored collections and render structured HTML tables.

After a successful write, the relevant display function refreshes the table without a full-page reload. Search inputs, filters, and sort controls process a copy of the stored array with JavaScript array methods such as `.filter()` and `.sort()`.

The home-page Phase 3 inspector calls `renderPhase3State()` to show each collection's current record count and the module where it is managed.

### 3. Manage interaction state with sessions

`registerUser()` and `loginUser()` save the active user's name, email, and login time under `eventAuraActiveUser` in `sessionStorage`. `updateNavbarSessionUI()` updates the navigation controls and the home-page session indicator. `logoutUser()` removes only the session key; it does not delete `eventAuraDB`.

Sign in from the navigation bar on any page. The prefilled demo account is `planner@eventaura.in` with password `password123`; the sign-up tab can also create a demo account. After signing in, the navbar shows the user's name and the button changes to **Sign Out**. Signing out clears the session, while saved records remain.

Account roles are stored with account records in `eventAuraUsers` and copied into the active session. The demo planner has the `Admin` role. Accounts created through Sign Up receive the `User` role. Existing stored accounts are upgraded during `initializeDatabase()`; the demo planner is assigned `Admin`, and accounts without a role default to `User`.

### 4. Present records in a structured format

Each data module uses an HTML table with headings appropriate to its record type. The home-page inspector presents collection name, record count, and owning module. Detail buttons on event and wedding rows also open a formatted detail view.

The **Administrator Overview** on the home page is visible only when `eventAuraActiveUser` contains an `Admin` role. It displays operational totals, pending task count, recorded expenses, registered account names/emails/roles, and the five latest event or wedding records. It is refreshed after sign-in, sign-out, saved changes, and demo-data restore. Passwords are never rendered in the panel.

## Demonstration Flow

1. Open `index.html` and review the Phase 3 collection counts and session state.
2. Open **Events**, submit a valid event, and observe the new row in the Events table.
3. Return to the home page. The event count should increase. Refresh the browser; the submitted event should remain.
4. Use a table's search, filter, or sort controls to see the displayed records change without changing the saved collection.
5. Sign in and then sign out. The session indicator and navbar should change; saved event data should remain.
6. Sign in with the demo planner account to see the Administrator Overview. Register a separate account to verify it receives the `User` role and does not see the admin panel.

## Storage Scope and Limitations

This project is a browser-only demonstration, not a server-backed multi-user application. `localStorage` is scoped to the current browser origin and is shared by accounts using that origin; the records are not isolated per signed-in user. `sessionStorage` is scoped to the current browser tab and is cleared when the session ends. Because both the role and data are client-side, this role check is for coursework demonstration only and is not secure authorization. The demo account implementation stores passwords in browser storage, so it is not suitable for production authentication.
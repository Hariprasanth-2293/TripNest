# TripNest – Project Roadmap

**Goal:** Solid core → UX flow → About/Contact → Footer → Responsive polish → Resume-ready.

---

## Current state (done)

- Navbar, Home, Explore, City listing, filters, Place cards, Place details, Wishlist (localStorage), About & Contact pages (basic), Footer (basic), responsive base.

---

## Next steps (in order)

### Step 1 – Fix navigation & UX flow (do first)
- **Navbar:** Fix broken links — Explore → `/explore`, About → `/about`, Contact → `/contact`. Use `NavLink` for active state so the current page is clear.
- **Back button:** Keep `navigate(-1)` on Place details; ensure "Back" is styled like the rest of the app (use main.css / shared button class).
- **Result:** Every nav item works and the current page is obvious.

### Step 2 – Footer
- Move footer styles into `main.css` (no inline styles).
- Add links: Home, Explore, About, Contact, Wishlist.
- Optional: small logo/text line, copyright, "Built with React".
- **Result:** Footer matches navbar and gives a second way to reach key pages.

### Step 3 – About & Contact pages
- Move inline styles to `main.css` (e.g. `.page-section`, `.page-heading`).
- **About:** Short app description, what TripNest does, maybe "How it works" summary.
- **Contact:** Email, optional placeholder for "Send a message" (UI only, no backend).
- **Result:** Professional, consistent look; good for resume/demo.

### Step 4 – Routing clarity
- Ensure 404 or redirect for unknown routes (e.g. `/unknown` → Home or a simple NotFound page).
- Optional: document route list in one place (e.g. in ROADMAP or a small `routes.js` with path constants) for consistency.

### Step 5 – Responsive polish
- Test Navbar (e.g. hamburger or stacked links on small screens).
- Test Footer, About, Contact, Place details on mobile.
- Touch targets, font sizes, spacing.
- **Result:** No horizontal scroll, readable text, easy taps.

### Step 6 – Resume-ready improvements
- README: project name, one-line description, tech stack, how to run (`npm install`, `npm run dev`), main features.
- Optional: add a simple 404 page component and route.
- Keep code clean: no commented-out blocks, consistent naming.

### Optional (only after core is solid)
- Breadcrumbs (e.g. Home > Chennai > Place name).
- Skeleton/loading state for "future API" readiness.
- Dark/light theme toggle.
- Meta tags for sharing (e.g. React Helmet or similar).

---

## File reference

| Area           | File(s) |
|----------------|---------|
| Routes         | `src/App.jsx` |
| Navbar         | `src/components/Navbar.jsx`, `src/styles/Navbar.css` |
| Footer         | `src/components/Footer.jsx`, `src/styles/main.css` |
| About          | `src/pages/About.jsx` |
| Contact        | `src/pages/Contact.jsx` |
| Global styles  | `src/styles/main.css` |

---

**Next action:** Implement Step 1 (fix Navbar links + active state, then Back button styling if needed).

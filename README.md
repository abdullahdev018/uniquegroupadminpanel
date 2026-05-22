# Unique Properties — Admin Panel

A premium, fully-responsive admin dashboard for a real estate platform. Dark/gold luxury theme with glassmorphism, smooth animations, and a complete feature set for managing properties, agents, and analytics.

**Live demo files:** open `index.html` directly in any modern browser.

---

## Features

### Authentication
- Glassmorphic login screen with email/password
- Session-based redirect to dashboard
- Logout with confirmation

### Dashboard
- 5 animated stat counters (properties, listings, featured, views, agents)
- Revenue line chart and property-types doughnut chart
- Recent properties table with status badges

### Properties
- Grid view with filters (city, type, price, status)
- Hover-zoom cards with edit, feature, delete actions
- Confirm modal on delete

### Add Property
- Multi-section form (info, location, pricing, images, agent)
- Drag-and-drop image uploader with live previews
- Featured / homepage / premium toggles

### Agents
- Add Agent modal with name, role, contact, and avatar picker
- Performance stats per agent (sold / active / leads)
- Remove agent with confirmation

### Analytics
- 4 compact charts (traffic, top cities, type split, conversion)
- Click any chart's expand icon to zoom into a full-size modal
- Most viewed properties table with trend indicators

### Settings (5 working tabs)
- **Profile** — edit name, email, phone, bio; upload avatar; syncs to topbar
- **Security** — password change with live strength meter, 2FA toggles, active sessions with revoke
- **Notifications** — granular email/SMS/push/WhatsApp toggles (auto-persist)
- **Integrations** — toggle cards for WhatsApp, Maps, Firebase, AI Search, Stripe, Google Analytics
- **Billing** — current plan card, payment methods, invoice history, danger zone

### UX details
- Dark/light theme toggle (synced between topbar and settings)
- All toggle states persist to `localStorage`
- Toast notifications + confirm modals throughout
- Mobile drawer sidebar (collapses under 1000px)
- `⌘K` / `Ctrl+K` global search focus
- Smooth page transitions and hover effects

---

## Tech Stack

| Layer | Tech |
|---|---|
| Markup | HTML5 |
| Styling | Tailwind-like custom CSS with CSS variables |
| Logic | Vanilla JavaScript (ES6 modules) |
| Charts | [Chart.js](https://www.chartjs.org/) |
| Icons | [Font Awesome 6](https://fontawesome.com/) |
| Fonts | Inter + Playfair Display (Google Fonts) |
| Persistence | `localStorage` (demo); ready for Firebase Firestore |

No build step. No bundler. Open and run.

---

## Quick Start

```bash
git clone git@github.com:abdullahdev018/uniquegroupadminpanel.git
cd uniquegroupadminpanel
open index.html
```

Or serve it locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

### Demo login
- **Email:** `admin@unique.com`
- **Password:** `admin123`

(Currently any value works — auth is wired for Firebase but not connected yet.)

---

## Project Structure

```
.
├── index.html          # All page markup (single-file SPA)
├── styles.css          # Theme, layout, components
├── app.js              # Navigation, charts, modals, settings logic
├── favicon/            # Full favicon set + webmanifest
├── .gitignore
└── README.md
```

---

## Connecting to Firebase (next step)

This panel is designed to plug into Firebase for real persistence. High-level steps:

1. Create a Firebase project, enable **Firestore**, **Storage**, **Authentication (Email/Password)**
2. Add the Firebase SDK to `index.html` and paste your `firebaseConfig`
3. Replace the local `properties` / `agents` arrays in `app.js` with Firestore reads
4. Wire the Add Property form to `addDoc` + image uploads to Storage
5. On your public website, read the same Firestore collection to display listings

A step-by-step Firebase integration guide is available in the project chat history.

---

## Roadmap

- [ ] Firebase Firestore integration (properties, agents, leads)
- [ ] Firebase Storage for property images
- [ ] Real Firebase Authentication
- [ ] Public-facing website that reads from the same DB
- [ ] Google Maps embed for property locations
- [ ] WhatsApp Business API for lead messaging
- [ ] AI smart search (Algolia / OpenAI embeddings)
- [ ] Migrate to Next.js App Router + TypeScript for production

---

## License

Private — Unique Properties, Lahore.

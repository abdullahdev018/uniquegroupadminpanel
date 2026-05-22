# Unique Properties — Admin Panel

A premium, fully-responsive admin dashboard for a real estate platform.
Dark/gold luxury theme with glassmorphism, animated counters, click-to-zoom charts,
and a complete settings system. Single-file SPA — no build step.

**Live demo:** open `index.html` in any modern browser.

---

## Table of Contents

- [Authentication](#-authentication)
- [Global Shell (Sidebar + Topbar)](#-global-shell-sidebar--topbar)
- [Dashboard](#-dashboard)
- [Properties](#-properties)
- [Add Property](#-add-property)
- [Agents](#-agents)
- [Analytics](#-analytics)
- [Settings (5 working tabs)](#%EF%B8%8F-settings-5-working-tabs)
- [Theming & Appearance](#-theming--appearance)
- [Responsive Design](#-responsive-design)
- [Reusable UX Components](#-reusable-ux-components)
- [Animations & Interactions](#-animations--interactions)
- [Persistence](#-persistence)
- [Keyboard Shortcuts](#%EF%B8%8F-keyboard-shortcuts)
- [Branding](#-branding)
- [Tech Stack](#%EF%B8%8F-tech-stack)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [Connecting to Firebase](#-connecting-to-firebase-next-step)
- [Roadmap](#-roadmap)

---

## 🔐 Authentication

- Premium glassmorphic login card on animated gradient background
- Email + password fields with floating focus states
- Pre-filled demo credentials (`admin@unique.com` / `admin123`)
- *Remember me* checkbox + *Forgot password* link
- Smooth fade transition into the app shell after login
- Logout button in sidebar with confirmation modal
- Wired for Firebase Auth integration (currently demo)

## 🧭 Global Shell (Sidebar + Topbar)

**Sidebar**
- Custom Unique Properties brand logo + serif wordmark
- 7 navigation items grouped under *Main / Marketing / System*:
  - Dashboard
  - Properties (with item count badge)
  - Add Property
  - Agents
  - Analytics
  - Settings
  - Logout
- Active state with gold accent bar on the left
- Hot count badges for live items (e.g., new leads)
- Collapses into a slide-out drawer under 1000px
- Smooth hover lift on each item

**Topbar**
- Mobile menu button (visible only on narrow viewports)
- Global search bar with `⌘K` / `Ctrl+K` keyboard shortcut
- Theme toggle button (moon/sun) — switches dark ↔ light
- Notifications icon with unread dot
- Profile chip with avatar, name, role, and dropdown chevron
- All synced with the Settings page

## 📊 Dashboard

- Personalized welcome message with animated wave emoji
- *Export* and *Add Property* quick action buttons
- **5 animated stat cards** — numbers count up from zero on first load:
  - Total Properties
  - Active Listings
  - Featured
  - Monthly Views
  - Total Agents
- Each stat card has a colored icon, value, and percentage change indicator
- **Revenue Overview** line chart with Month/Quarter/Year tab switcher
- **Property Types** doughnut chart with legend
- **Recent Properties** table — image, title, size, city, price, status badge
- Hover lift on every interactive surface

## 🏘 Properties

- **Filter bar**: search input + dropdowns for City, Type, Price Range, Status
- Responsive grid of property cards — 8 demo listings included
- Each card shows:
  - Hero image with hover zoom
  - Status badge (Active / Featured / Pending / Sold) — color-coded
  - Favorite heart button
  - Title and location (city + area)
  - Beds / Baths / Size meta line with gold icons
  - Price in gold serif font
  - Action buttons: **Edit / Feature / Delete**
- Delete triggers a confirmation modal — non-destructive accidental click protection

## ➕ Add Property

A 5-section form for creating new listings:

1. **Basic Information** — title, description, type (House/Apartment/Plot/Commercial/Farm House), status
2. **Location & Size** — city, area/society, marla/kanal, bedrooms, bathrooms, Google Maps URL
3. **Pricing** — price (PKR), listing type (Sale/Rent), and three toggle switches:
   - Mark as Featured
   - Show on Homepage
   - Premium Listing
4. **Images**
   - Drag-and-drop uploader with hover/drag highlight
   - Click to open file picker (multi-select)
   - Live thumbnail previews with individual remove buttons
   - PNG/JPG support, 10MB hint
5. **Agent** — assigned agent dropdown + contact field

Footer actions: *Save as Draft* and *Publish Property* (toast confirmation + auto-redirect to Properties).

## 👥 Agents

- *Add Agent* button → premium modal
- Grid of 6 demo agent cards, each with:
  - Round avatar with gold ring
  - Name and role
  - Stats row: **Sold / Active / Leads**
  - Action buttons: *View / Edit / Remove*

**Add Agent modal** is fully functional:
- Large live avatar preview (gold ring + glow)
- Form fields: Full Name, Role (Agent / Senior Agent / Team Lead / Manager), Email, Phone
- **20-avatar picker grid** — click any face to select it, live preview updates
- Submit → new agent prepends to grid with a toast confirmation
- Remove agent triggers the shared confirm modal

Modal closes via X button, Cancel, click-outside, or Esc key.

## 📈 Analytics

- Date range selector (Last 30 / 7 days / This year)
- **4 small stat cards**: Total Views, Conversion %, Avg. Session, Mobile Traffic %
- **4 compact charts**, each with a **zoom button** in the corner:
  - Traffic Overview (bar) — visitors & leads per day
  - Top Searched Cities (horizontal bar)
  - Property Type Split (doughnut)
  - Lead Conversion (line) — inquiries vs. conversions

**Chart zoom modal**: click any chart's expand icon to open it full-size with larger fonts, thicker bars/lines, and roomier legends. Close with X, click-outside, or Esc.

**Most Viewed Properties** table with rank, name, city, views, leads, and ↑↓ trend indicators.

## ⚙️ Settings (5 working tabs)

Each tab is its own pane with real, working logic:

### 1. Profile
- Avatar with **Change Photo** button (file picker, 2MB limit, live preview)
- Full Name, Email, Phone (editable) + Role (read-only)
- Bio textarea
- *Reset* button (reverts to defaults via confirm)
- *Save Changes* button — persists to `localStorage` and instantly syncs the topbar profile chip

### 2. Security
- **Change Password** form with current + new + confirm fields
- Live **password strength meter** (Weak / Medium / Strong) — updates as you type
- Validates match + minimum length
- **Two-Factor Authentication** card with three toggles:
  - Enable 2FA (Google Authenticator)
  - Email alert on new device login
  - Auto-lock after 15 min inactivity
- **Active Sessions** list with device icons, location, last-seen time
  - Current session marked with green badge
  - Other sessions have working *Revoke* buttons (animated removal + toast)

### 3. Notifications
- Granular toggles in two grouped cards:
  - **Email**: new leads, property approvals, agent activity, weekly reports, marketing
  - **SMS & Push**: SMS alerts, browser push, WhatsApp lead notifications
- *Save Preferences* button with toast confirmation

### 4. Integrations
- 6 service integration cards (each with toggle):
  - WhatsApp (lead contact)
  - Google Maps (property locations)
  - Firebase (database/auth/storage)
  - AI Smart Search (NLP property search)
  - Stripe (payments)
  - Google Analytics (traffic)
- Plus a card with **Dark Mode** and **Property Approval Workflow** toggles

### 5. Billing
- **Current Plan card** — Professional plan with price, gold border, feature list
- **Payment Methods** — Visa + Mastercard entries with edit buttons + *Add Payment Method*
- **Billing History** — invoice table with downloads
- **Danger Zone** — Delete Account button (uses confirm modal)

**All toggles auto-persist** to `localStorage` on change. Reload the page and your preferences survive.

## 🎨 Theming & Appearance

- **Dark mode** (default) — premium black with gold accents
- **Light mode** — clean white with the same gold accent
- Theme toggle in topbar (☀️ / 🌙)
- **Synced** with the Dark Mode toggle in Settings → Integrations
- Theme choice persists across reloads
- CSS variables drive both themes — easy to recolor

## 📱 Responsive Design

| Breakpoint | Behavior |
|---|---|
| ≥1000px | Sidebar pinned, full topbar, multi-column grids |
| <1000px | Sidebar collapses to drawer (toggle via menu button), profile info hidden |
| <600px | Stats grid stacks to 2 columns, forms stack to 1 column, filter bar wraps |

Sidebar drawer overlays content with shadow and slides in/out smoothly.

## 🧩 Reusable UX Components

- **Toast notifications** — gold gradient, slide in from the right, auto-dismiss
- **Confirm modal** — used for destructive actions (delete property, remove agent, revoke session, etc.)
- **Add Agent modal** — full form with avatar picker
- **Chart zoom modal** — analytics expansion view
- **Drag-and-drop uploader** — for property images
- **Glassmorphic cards** — backdrop-blur + translucent backgrounds + subtle borders
- **Stat cards** with colored icon backgrounds (gold, green, purple, blue, orange, pink)
- **Status badges** (green / gold / yellow / gray / red / blue)
- **Avatar grids** with hover scale and selected state
- **Tabs** (settings, dashboard charts) with smooth active transitions

## ✨ Animations & Interactions

- Number counters animate from 0 → target on dashboard load
- Page transitions fade + translate Y on navigation
- Wave emoji rotates back and forth on dashboard
- Property cards lift on hover; images scale 1.08
- Stat cards lift + gold border on hover
- Modals scale-in with backdrop blur
- Toasts slide in from the right (off-screen → on-screen)
- Drag-and-drop uploader highlights gold on dragover
- Avatar picker images scale on hover and 1.05 + gold ring on select
- Sidebar items show a gold accent bar when active
- Sessions list items animate out when revoked

## 💾 Persistence

All state survives page reload via `localStorage` (key: `up_admin_settings_v1`):

- Profile (name, email, phone, bio, avatar)
- Every toggle in Settings (notifications, integrations, security flags)
- Dark/light theme choice
- Newly added agents (kept in memory; ready to swap for Firestore)

## ⌨️ Keyboard Shortcuts

- `⌘K` / `Ctrl+K` — focus the global search bar
- `Esc` — close any open modal (confirm / chart zoom / agent)
- `Enter` — submit any focused form

## 🎯 Branding

- Full **favicon set** in `/favicon` — `.ico`, 16x16, 32x32, 192x192, 512x512, apple-touch, webmanifest
- Custom Unique Properties **logo image** used in:
  - Browser tab favicon
  - Login screen header
  - Sidebar brand block
- Font pairing: **Playfair Display** (display) + **Inter** (body)
- Color system driven by CSS variables — gold `#d4af37`, dark `#0a0d14`

---

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Markup | HTML5 |
| Styling | Custom CSS with CSS variables (no framework) |
| Logic | Vanilla JavaScript (ES6) |
| Charts | [Chart.js](https://www.chartjs.org/) (CDN) |
| Icons | [Font Awesome 6](https://fontawesome.com/) (CDN) |
| Fonts | Inter + Playfair Display (Google Fonts) |
| Persistence | `localStorage` (demo); ready for Firebase Firestore |

No build step. No bundler. No dependencies to install. Open and run.

## 🚀 Quick Start

```bash
git clone git@github.com:abdullahdev018/uniquegroupadminpanel.git
cd uniquegroupadminpanel
open index.html
```

Or serve with any static server:

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

**Demo login:** `admin@unique.com` / `admin123` (any value currently works — Firebase Auth integration pending).

## 📁 Project Structure

```
.
├── index.html          # All page markup (single-file SPA)
├── styles.css          # Theme, layout, all components
├── app.js              # Navigation, charts, modals, settings, persistence
├── favicon/            # Full favicon set + webmanifest
│   ├── favicon.ico
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── android-chrome-192x192.png
│   ├── android-chrome-512x512.png
│   ├── apple-touch-icon.png
│   └── site.webmanifest
├── .gitignore
└── README.md
```

## 🔥 Connecting to Firebase (next step)

The panel is designed to plug into Firebase for real persistence:

1. Create a Firebase project, enable **Firestore**, **Storage**, **Authentication (Email/Password)**
2. Paste your `firebaseConfig` into `index.html`
3. Replace the local `properties` / `agents` arrays in `app.js` with Firestore reads
4. Wire the Add Property form to `addDoc` + Firebase Storage for image uploads
5. On your public website, read the same Firestore collection to display listings
6. Lock the database down with rules: public read on `properties`, auth-only writes

A step-by-step Firebase integration guide is available on request.

## 🗺️ Roadmap

- [ ] Firebase Firestore (properties / agents / leads collections)
- [ ] Firebase Storage for property images
- [ ] Real Firebase Authentication with role-based admin check
- [ ] Public-facing website reading from the same DB
- [ ] Google Maps embed for each property
- [ ] WhatsApp Business API for direct lead messaging
- [ ] AI smart search (Algolia / OpenAI embeddings)
- [ ] Migrate to Next.js App Router + TypeScript for production
- [ ] Deploy to Firebase Hosting / Vercel

---

## 📄 License

Private — Unique Properties, Lahore.

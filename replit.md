# Pak eduToll — EdTech Platform

## Project Overview
A full-stack EdTech platform for Pakistan built with vanilla HTML/Tailwind CSS frontend and a Node.js/Express/MongoDB backend.

## Architecture

### Frontend (Static HTML)
- `pages/login.html` — Premium minimalist login page
- `pages/register.html` — Student/Instructor registration
- `pages/student-dashboard.html` — Full student dashboard with courses, achievements, community
- `pages/instructor-dashboard.html` — Instructor course management
- `pages/admin-dashboard.html` — Admin panel with stats, user management, course approvals
- `pages/course-detail.html` — Course detail view
- `pages/course-view.html` — Course viewer/player
- `pages/my-certificate.html` — Certificate display

### Shared Assets
- `css/style.css` — Premium Coursera-inspired design system (pet-* classes)
- `js/` — Frontend JavaScript modules
- `hook/chatboat/` — AI chatbot widget

### Backend (Node.js/Express)
- `server/server.js` — Main Express server (port 5001)
- `server/routes/` — API routes (auth, courses, students, instructor, admin)
- `server/controllers/` — Business logic
- `server/models/` — Mongoose models (User, Course, Module, Lesson, Quiz, Enrollment, Certificate)
- `server/config/` — Database and auth configuration
- `server/utils/` — Email, certificate generation, notifications

## Design System
The frontend uses a custom CSS design system in `css/style.css` with `pet-` prefixed classes:
- `pet-header` — Sticky white header with blue border-bottom
- `pet-logo-text` / `pet-logo-dot` — Brand logo styling
- `pet-nav-link` — Navigation links with hover/active states
- `pet-btn`, `pet-btn-primary`, `pet-btn-outline` — Buttons with scale micro-interactions
- `pet-card` — Minimalist white cards with gray border
- `pet-stat-card` — Statistics display cards
- `pet-action-card` — Quick action cards with icon animations
- `pet-chip` — Category filter chips
- `pet-input`, `pet-select`, `pet-label` — Form elements
- `pet-footer` — Dark footer with trilingual disclaimers
- `pet-disclaimer-card` — Footer disclaimer boxes (English/Urdu/Sindhi)
- `pet-social-btn` — Social media icon buttons
- `pet-progress-track/fill` — Progress bar
- `pet-sidebar`, `pet-sidebar-link` — Slide-in sidebar

## API Base
All API calls use `http://localhost:5001` (development).

## Key Features
- JWT-based authentication with role-based access (student/instructor/admin)
- Course enrollment with payment (EasyPaisa/JazzCash)
- Module-based learning with progress tracking
- Quiz engine with scoring and points
- Certificate generation (PDF via jsPDF + html2canvas)
- AI course recommendations
- Community feed
- Dark mode toggle
- Trilingual footer (English, Urdu, Sindhi) with legal disclaimers

## Recent Changes
- Full frontend refactor with premium Coursera-inspired Tailwind CSS design
- Shared `css/style.css` design system with `pet-*` utility classes
- Clean white sticky header with professional logo
- Minimalist dashboard cards with gray borders and professional typography
- Smooth scale micro-interactions on all buttons and action cards
- Premium dark footer with three-column trilingual disclaimer layout
- Responsive across all screen sizes

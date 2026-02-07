# CLAUDE.md - AI Assistant Guide for schepper-temp-app

## Project Overview

**Schepper HRMS** is a prototype Human Resource Management System for **Schepper Metal Ceilings Pvt Ltd**. It is a single-file React component (`temp-hrms-app.tsx`) that demonstrates a mobile-first HRMS interface with dual-role support (HR Admin and Employee).

This is a **demo/prototype** — not a production application. There is no backend, no build system, and no package manager configuration. All data is in-memory mock data.

## Tech Stack

- **Language**: TypeScript (TSX)
- **Framework**: React 18+ (functional component with hooks)
- **Styling**: Tailwind CSS (utility classes)
- **Icons**: lucide-react (45+ icon imports)
- **State Management**: React `useState` only (no external state library)

## Repository Structure

```
schepper-temp-app/
├── CLAUDE.md              # This file - AI assistant guide
├── README.md              # Minimal project readme
└── temp-hrms-app.tsx      # Entire application (~700 lines, single component)
```

There is no `package.json`, no build config, no test setup, and no CI/CD pipeline. The `.tsx` file is intended to be consumed by an external React project or playground.

## Architecture

### Single Component: `SchepperHRMS`

The entire application lives in one default-exported React component. Internal "pages" are rendered conditionally based on state:

| State Variable     | Purpose                                          |
|--------------------|--------------------------------------------------|
| `isLoggedIn`       | Controls login vs. app view                      |
| `userType`         | `'hr'` or `'employee'` — determines which UI set |
| `activeTab`        | Bottom navigation tab (`'home'`, `'people'`, etc.)|
| `activePage`       | Sub-page routing (e.g., `'employees'`)           |
| `showModal`        | Which modal is open (`'leave'`, `'expense'`, etc.)|
| `selectedEmployee` | Employee detail view target                      |
| `isCheckedIn`      | Employee check-in status                         |
| `workStatus`       | `'office'`, `'wfh'`, or `'travelling'`           |

### Internal Sections (rendered as functions)

- `LoginScreen()` — Role-based login (HR / Employee)
- `HRDashboard()` — Stats, quick actions, pending approvals
- `HREmployees()` — Searchable employee list
- `EmployeeDetail()` — Individual employee profile
- `EmpDashboard()` — Employee self-service (check-in, leave balance, salary)
- `PayslipPage()` — Monthly payslip view
- `LeaveModal()`, `ExpenseModal()`, `LoanModal()`, `AdvanceModal()` — Form modals
- `BottomNav()` — Context-aware bottom navigation bar

### Data Models (in-memory)

- **Employee**: `{ id, name, empId, role, dept, phone, email, status, salary }`
- **Leave**: `{ id, emp, type, days, date, reason }` (pending) / `{ id, type, from, to, status, days }` (history)
- **Expense**: `{ id, emp, category, amount, desc }`
- **Leave Balance**: `{ casual, sick, earned, comp }`

## Conventions

### Naming
- **Components/Sections**: PascalCase (`LoginScreen`, `HRDashboard`, `EmpDashboard`)
- **State variables**: camelCase (`isLoggedIn`, `activeTab`, `selectedEmployee`)
- **String enums**: lowercase kebab-style (`'hr'`, `'employee'`, `'office'`, `'wfh'`)

### Styling
- **Primary color**: Orange (`orange-500`, `orange-600`)
- **Status colors**: Green = office, Blue = WFH, Purple = travelling, Red = leave
- **Layout**: Mobile-first, max-width constrained (`max-w-md mx-auto`)
- **Spacing**: Consistent Tailwind spacing (`p-4`, `gap-3`, `mt-6`)
- **Corners**: Rounded (`rounded-xl`, `rounded-2xl`, `rounded-full`)

### Patterns
- All UI logic uses conditional rendering (ternaries and `&&` guards)
- Modals are controlled via `showModal` state string
- Navigation is state-driven (no router library)
- Currency is Indian Rupees (`₹`) with `.toLocaleString()` formatting
- Approval actions mutate state arrays via `filter()`

## Development Notes

### No Build/Test/Lint Commands

This project has no `package.json` or build tooling. There are no commands to run. The file is a standalone React component meant to be imported elsewhere.

### If Adding Build Tooling

When setting up a proper dev environment, you would need at minimum:
- `react` and `react-dom` (v18+)
- `lucide-react`
- `tailwindcss` (with appropriate config)
- `typescript`
- A bundler (Vite recommended for new React projects)

### If Refactoring

Key opportunities for decomposition:
1. Extract each section function into its own component file under `src/components/`
2. Move mock data into `src/data/` or `src/mocks/`
3. Add React Router for navigation instead of state-based routing
4. Introduce Context API or a state library for shared state
5. Add proper TypeScript interfaces for data models

## Important Context

- **Target users**: HR administrators and employees at Schepper Metal Ceilings
- **Locale**: India (INR currency, +91 phone numbers, Indian names in demo data)
- **Design**: Mobile-first — the UI assumes a phone-sized viewport
- **Authentication**: Simulated only — no real auth; login just sets `userType` state
- **Data persistence**: None — all state resets on page refresh

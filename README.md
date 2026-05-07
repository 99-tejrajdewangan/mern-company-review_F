# Review&RATE - Frontend

A modern, responsive web application for discovering, reviewing, and rating companies. Built with React, Redux Toolkit, Tailwind CSS, and React Router.

![Review&RATE Demo]()

## Features

- 🔍 Search companies by name and city
- ⭐ Rate and review companies
- 👍 Like reviews
- 📱 Fully responsive (mobile, tablet, desktop)
- 🔐 User authentication (signup / login)
- ➕ Add new companies (authenticated users)
- 📊 Sort companies by name or rating
- 📅 Company founding date display
- 🔄 Share reviews via native share or clipboard

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI library |
| Redux Toolkit | State management |
| React Router v6 | Routing |
| Tailwind CSS | Styling |
| Axios | API requests |
| date-fns | Date formatting |
| React Hot Toast | Notifications |
| React Icons | Icon library |

## Prerequisites

- Node.js **v16.x** or higher
- npm **v8.x** or higher (or yarn / pnpm)
- Backend API server running (see backend setup)

## Installation & Setup

Follow these steps to run the frontend locally in development mode.

1. Clone the repository
git clone https://github.com/99-tejrajdewangan/mern-company-review_F.git
cd mern-company-review_F

2. Install dependencies
npm install
or
yarn install

3. Configure Environment Variables
Create a .env file in the root directory:

env
VITE_API_URL=http://localhost:5000/api
VITE_API_URL	Base URL of your backend API	http://localhost:5000/api
Note: If your backend runs on a different port or domain, update this variable accordingly.

4. Run the Development Server
npm run dev
The application will open at http://localhost:5173.
It will automatically reload when you change any source file.

5. Build for Production
npm run build
This creates an optimized production build inside the build/ folder.
You can serve it with any static file server:
npx serve -s build

Project Structure
src/
├── components/          # Reusable UI components
│   ├── CompanyCard.jsx
│   ├── Loader.jsx
│   ├── Navbar.jsx
│   ├── ReviewCard.jsx
│   └── StarRating.jsx
├── pages/               # Page-level components
│   ├── AddCompanyPage.jsx
│   ├── CompaniesListPage.jsx
│   ├── CompanyDetailPage.jsx
│   ├── LoginPage.jsx
│   └── SignupPage.jsx
├── store/               # Redux slices & store configuration
│   ├── authSlice.js
│   ├── companySlice.js
│   ├── reviewSlice.js
│   └── store.js
├── App.js               # Main app component & routes
├── index.js             # Entry point
└── index.css            # Tailwind imports + base styles

npm run dev	Runs the app in development mode
npm run build	Builds the app for production
npm test	Launches the test runner
npm run eject	Ejects from Create React App (irreversible)

Connecting to the Backend
Make sure the backend server is running and the VITE_API_URL points to its /api endpoint.

Example API endpoints used:

POST /api/auth/register

POST /api/auth/login

GET /api/companies

POST /api/companies

GET /api/companies/:id

GET /api/reviews?companyId=...

POST /api/reviews

PUT /api/reviews/:id/like
# Tollywood Intelligence Platform - Frontend

Professional React frontend for the Tollywood Intelligence Platform with full backend integration.

## ✅ Features Implemented

### Core Features
- ✅ JWT Authentication with role-based access
- ✅ Protected routes by user role
- ✅ Responsive design (desktop + mobile)
- ✅ Real-time data with React Query
- ✅ Toast notifications
- ✅ Loading states and error handling

### Pages & Modules
1. **Login Page** - Authentication with quick login buttons
2. **Dashboard** - Overview with stats and quick actions
3. **Movies** - Full CRUD operations for movies
4. **Movie Details** - Detailed view with crew and scores
5. **Predictive Studio** - HWS calculator and ROI predictor
6. **Pulse Dashboard** - Sentiment analysis with charts
7. **Campaign Center** - AI content generation (memes, hooks, PR)
8. **Release Navigator** - Release calendar and planning
9. **Creator Portal** - Asset downloads for influencers

### Components
- Layout (Navbar, Sidebar)
- Authentication (Login, Protected Routes)
- Common (Stats Cards, Loading Spinners, Empty States)
- Movies (Create Modal, Movie Cards)
- Charts (Sentiment Pie Chart)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- Backend running at http://localhost:8000

### Installation

```bash
cd frontend
npm install
```

### Start Development Server

```bash
npm run dev
```

Visit: http://localhost:5173

### Test Credentials

**Producer** (Full Access):
- Email: `producer@demo.com`
- Password: `producer123`

**Distributor** (Read-Only):
- Email: `distributor@demo.com`
- Password: `distributor123`

**Influencer** (Asset Download):
- Email: `influencer@demo.com`
- Password: `influencer123`

## 📦 Tech Stack

- **React 19** - UI library
- **Vite** - Build tool
- **TailwindCSS 4** - Styling
- **React Router** - Navigation
- **Axios** - HTTP client
- **TanStack Query** - Data fetching
- **Zustand** - State management
- **React Hook Form** - Form handling
- **Recharts** - Data visualization
- **React Hot Toast** - Notifications
- **Lucide React** - Icons
- **date-fns** - Date formatting

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── LoginForm.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── common/
│   │   │   ├── EmptyState.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── StatsCard.jsx
│   │   ├── layout/
│   │   │   ├── Layout.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── Sidebar.jsx
│   │   └── movies/
│   │       └── CreateMovieModal.jsx
│   │
│   ├── pages/
│   │   ├── LoginPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── MoviesPage.jsx
│   │   ├── MovieDetailsPage.jsx
│   │   ├── PredictiveStudioPage.jsx
│   │   ├── PulseDashboardPage.jsx
│   │   ├── CampaignCenterPage.jsx
│   │   ├── ReleaseNavigatorPage.jsx
│   │   └── CreatorPortalPage.jsx
│   │
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── movieService.js
│   │   ├── predictionService.js
│   │   ├── sentimentService.js
│   │   ├── campaignService.js
│   │   ├── releaseService.js
│   │   └── creatorService.js
│   │
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useMovies.js
│   │   ├── usePredictions.js
│   │   └── useSentiment.js
│   │
│   ├── store/
│   │   └── authStore.js
│   │
│   ├── utils/
│   │   ├── constants.js
│   │   └── formatters.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Features by Role

### Producer (Primary Role)
- ✅ Full dashboard with stats
- ✅ Create, view, delete movies
- ✅ Calculate HWS scores
- ✅ Predict ROI
- ✅ Analyze sentiment
- ✅ Generate AI content
- ✅ Approve campaign assets
- ✅ View release calendar

### Distributor
- ✅ View dashboard
- ✅ View movies
- ✅ View HWS scores
- ✅ View ROI predictions
- ✅ View release calendar

### Marketing Agency
- ✅ View dashboard
- ✅ View movies
- ✅ Generate AI content
- ✅ View sentiment analysis

### Influencer
- ✅ Creator portal
- ✅ Download approved assets
- ✅ View download counts

## 🔌 API Integration

All API calls go through the centralized `api.js` service with:
- Automatic JWT token injection
- 401 error handling (auto-logout)
- Base URL configuration via environment variable

### Environment Variables

Create `.env` file:
```env
VITE_API_URL=http://localhost:8000
```

## 🎯 Key Features

### Authentication Flow
1. User logs in with email/password
2. JWT token stored in localStorage
3. Token automatically added to all API requests
4. Auto-redirect on 401 errors
5. Role-based route protection

### Data Fetching
- React Query for automatic caching
- Optimistic updates
- Background refetching
- Loading and error states

### State Management
- Zustand for auth state
- React Query for server state
- Local state for UI

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Collapsible sidebar on mobile
- Responsive grids and layouts

## 🎨 Design System

### Colors
```css
Primary: #6366f1 (Indigo)
Success: #10b981 (Green)
Warning: #f59e0b (Amber)
Danger: #ef4444 (Red)
Background: #0f172a (Slate 950)
Surface: #1e293b (Slate 900)
Border: #334155 (Slate 800)
```

### Typography
- Font: Inter (system fallback)
- Headings: Bold, various sizes
- Body: Regular, 14-16px
- Code: Monospace

## 📊 Data Visualization

### Charts Implemented
- **Sentiment Pie Chart** - Positive/Negative/Neutral distribution
- Uses Recharts library
- Responsive and interactive
- Custom colors per sentiment

## 🔒 Security

- JWT tokens in localStorage
- Automatic token expiration handling
- Protected routes by role
- CORS configured on backend
- No sensitive data in frontend code

## 🚀 Build for Production

```bash
npm run build
```

Output in `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 🐛 Troubleshooting

### Backend Connection Issues
- Ensure backend is running on port 8000
- Check `.env` file has correct API URL
- Verify CORS is configured on backend

### Authentication Issues
- Clear localStorage and try again
- Check token format in Network tab
- Verify backend JWT secret matches

### Missing Data
- Run `python scripts/create_sample_data.py` in backend
- Check backend logs for errors
- Verify MongoDB is running

## 📝 Development Tips

### Hot Reload
- Vite provides instant hot module replacement
- Changes reflect immediately
- No need to refresh browser

### React Query DevTools
Add to App.jsx for debugging:
```jsx
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

// In component
<ReactQueryDevtools initialIsOpen={false} />
```

### Debug API Calls
Check browser Network tab for:
- Request headers (Authorization token)
- Response status codes
- Response data

## 🎯 Next Steps

1. ✅ Frontend fully integrated with backend
2. 🔜 Add more charts and visualizations
3. 🔜 Implement real-time updates (WebSockets)
4. 🔜 Add export functionality (PDF reports)
5. 🔜 Enhance mobile experience
6. 🔜 Add dark/light mode toggle
7. 🔜 Implement advanced filtering
8. 🔜 Add user preferences

## 📚 Additional Resources

- [React Documentation](https://react.dev)
- [TailwindCSS Documentation](https://tailwindcss.com)
- [React Query Documentation](https://tanstack.com/query)
- [Recharts Documentation](https://recharts.org)

## ✅ Status

**Frontend**: ✅ COMPLETE AND INTEGRATED
**Backend Integration**: ✅ FULLY CONNECTED
**Authentication**: ✅ WORKING
**All Pages**: ✅ IMPLEMENTED
**Responsive**: ✅ MOBILE-FRIENDLY

---

**Ready to use! Start the dev server and login with test credentials.** 🚀

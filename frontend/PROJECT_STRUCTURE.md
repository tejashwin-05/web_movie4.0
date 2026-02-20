# Film Producer Platform - Refactored Structure

## Overview
The monolithic component has been refactored into a clean, maintainable structure with separate pages and proper routing.

## New Structure

```
frontend/src/
├── components/
│   └── Sidebar.jsx          # Navigation sidebar component
├── pages/
│   ├── Dashboard.jsx        # Overview page with stats and AI insights
│   ├── Audience.jsx         # Audience DNA profiler with segments
│   ├── Campaign.jsx         # Campaign ROI simulator
│   ├── Distribution.jsx     # Distribution intelligence & platform matching
│   ├── Festival.jsx         # Festival radar & submission strategy
│   ├── Release.jsx          # Release window optimizer
│   ├── Comps.jsx           # Film comparables & benchmarks
│   └── Advisor.jsx         # AI strategy advisor chat
├── utils/
│   ├── constants.js        # Shared data (films, audiences, platforms, etc.)
│   ├── aiHelper.js         # Claude AI integration
│   └── radarChart.js       # Radar chart utilities
├── styles/
│   └── global.css          # Global styles
├── App.jsx                 # Main app with routing
└── main.jsx               # Entry point
```

## Key Improvements

1. **Separation of Concerns**: Each page is now a separate component
2. **Reusable Components**: Sidebar extracted as a shared component
3. **Centralized Data**: Constants moved to utils/constants.js
4. **Proper Routing**: React Router implementation with clean URLs
5. **Maintainability**: Easy to find and update specific features
6. **Scalability**: Simple to add new pages or features

## Routes

- `/` - Dashboard (Overview)
- `/audience` - Audience DNA Profiler
- `/campaign` - Campaign ROI Simulator
- `/distribution` - Distribution Intelligence
- `/festival` - Festival Radar
- `/release` - Release Window Optimizer
- `/comps` - Film Comparables
- `/advisor` - AI Strategy Advisor

## Running the App

```bash
cd frontend
npm install
npm run dev
```

## Adding New Pages

1. Create a new component in `src/pages/`
2. Add the route in `src/App.jsx`
3. Add navigation item in `src/components/Sidebar.jsx`

## Notes

- All styling is now in `src/styles/global.css`
- Shared data is in `src/utils/constants.js`
- AI functionality is centralized in `src/utils/aiHelper.js`

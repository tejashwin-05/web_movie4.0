# Architecture Overview

## Component Hierarchy

```
App.jsx (Router + State Management)
│
├── Sidebar.jsx (Navigation)
│   ├── Logo
│   ├── Navigation Items (Links to pages)
│   └── Film Selector
│
└── Routes
    ├── / → Dashboard.jsx
    │   ├── Stats Cards
    │   ├── Channel Chart
    │   ├── Action Items Timeline
    │   └── AI Insights
    │
    ├── /audience → Audience.jsx
    │   ├── Tabs (Profile, Segments, Behavior)
    │   ├── Radar Chart (DNA)
    │   ├── Audience Traits
    │   └── Segments Grid
    │
    ├── /campaign → Campaign.jsx
    │   ├── Budget Allocation Sliders
    │   ├── ROI Projections
    │   └── Channel Intelligence
    │
    ├── /distribution → Distribution.jsx
    │   ├── Platform Match Scores
    │   ├── Deal Simulator
    │   └── Strategy Paths
    │
    ├── /festival → Festival.jsx
    │   ├── Festival Matches List
    │   └── AI Strategy Generator
    │
    ├── /release → Release.jsx
    │   ├── Tabs (Calendar, Competition, Analysis)
    │   ├── Calendar Grid
    │   └── Date Analysis
    │
    ├── /comps → Comps.jsx
    │   ├── Comparable Films Grid
    │   └── Performance Insights
    │
    └── /advisor → Advisor.jsx
        ├── Chat Messages
        └── Chat Input
```

## Data Flow

```
App.jsx
  ├── film (state) ──────────┐
  │                          │
  ├── setFilm (setter) ──────┤
  │                          │
  └── notify (function) ─────┤
                             │
                             ├──> Sidebar.jsx
                             │      └── Updates film selection
                             │
                             └──> All Pages
                                    └── Receive film as prop
```

## Utilities Structure

```
utils/
│
├── constants.js
│   ├── FILM_PRESETS
│   ├── AUDIENCE_DATA
│   ├── PLATFORM_SCORES
│   ├── FESTIVALS
│   └── COMP_FILMS
│
├── aiHelper.js
│   └── callClaude(systemPrompt, userMessage)
│
└── radarChart.js
    ├── radarPath(values)
    └── radarAxes(values)
```

## Routing Structure

```
BrowserRouter
│
└── Routes
    ├── Route path="/" → Dashboard
    ├── Route path="/audience" → Audience
    ├── Route path="/campaign" → Campaign
    ├── Route path="/distribution" → Distribution
    ├── Route path="/festival" → Festival
    ├── Route path="/release" → Release
    ├── Route path="/comps" → Comps
    └── Route path="/advisor" → Advisor
```

## State Management

### Global State (App.jsx)
- `film` - Currently selected film project
- `notification` - Toast notification message

### Local State (Per Page)
- Dashboard: `aiLoading`, `aiResult`
- Audience: `audienceTab`, `aiLoading`, `aiResult`
- Campaign: `campaignChannel`, `aiLoading`, `aiResult`
- Distribution: `aiLoading`, `aiResult`
- Festival: `aiLoading`, `aiResult`
- Release: `releaseTab`, `selectedDay`
- Advisor: `chatHistory`, `chatInput`

## Styling Approach

- **Global Styles**: `styles/global.css` (all CSS classes)
- **Inline Styles**: Used for dynamic values and specific adjustments
- **No CSS Modules**: Single global stylesheet for simplicity

## Key Design Patterns

1. **Container/Presentational**: Pages are containers, cards are presentational
2. **Props Drilling**: Film data passed from App → Pages
3. **Composition**: Pages composed of reusable card components
4. **Hooks**: useState for local state, useEffect for side effects
5. **Router**: React Router for navigation and URL management

## Adding New Features

### Add a New Page
1. Create `src/pages/NewPage.jsx`
2. Add route in `src/App.jsx`
3. Add nav item in `src/components/Sidebar.jsx`

### Add New Data
1. Add constant to `src/utils/constants.js`
2. Import in relevant page component

### Add New Utility
1. Create function in `src/utils/` folder
2. Export and import where needed

## Performance Considerations

- **Code Splitting**: Automatic with React Router
- **Lazy Loading**: Can be added with React.lazy()
- **Memoization**: Can add React.memo() to components
- **State Optimization**: Local state prevents unnecessary re-renders

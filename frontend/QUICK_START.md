# Quick Start Guide

## 🚀 Getting Started

### 1. Install Dependencies
```bash
cd frontend
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open in Browser
Navigate to `http://localhost:5173` (or the URL shown in terminal)

## 📁 Project Structure at a Glance

```
src/
├── pages/          # 8 separate page components
├── components/     # Reusable components (Sidebar)
├── utils/          # Helper functions and constants
├── styles/         # Global CSS
└── App.jsx         # Main app with routing
```

## 🎯 Quick Navigation

- **Dashboard** (`/`) - Overview and stats
- **Audience** (`/audience`) - DNA profiler
- **Campaign** (`/campaign`) - ROI simulator
- **Distribution** (`/distribution`) - Platform matching
- **Festival** (`/festival`) - Festival radar
- **Release** (`/release`) - Release timing
- **Comps** (`/comps`) - Film comparables
- **Advisor** (`/advisor`) - AI chat

## 🔧 Common Tasks

### Change Film Project
Use the dropdown in the sidebar to switch between:
- Echoes of Silence (Drama)
- The Urban Grind (Thriller)
- Sundarbans (Nature Drama)

### Add New Film Preset
Edit `src/utils/constants.js`:
```javascript
export const FILM_PRESETS = [
  // Add your film here
  { 
    title: "Your Film", 
    genre: "Genre", 
    budget: "₹XCr", 
    lang: "Language", 
    themes: "Themes", 
    region: "Region" 
  },
];
```

### Modify a Page
1. Find the page in `src/pages/`
2. Edit the JSX
3. Save - hot reload will update automatically

### Add New Route
1. Create page component in `src/pages/`
2. Add route in `src/App.jsx`:
   ```javascript
   <Route path="/newpage" element={<NewPage film={film} />} />
   ```
3. Add nav item in `src/components/Sidebar.jsx`

## 🎨 Styling

All styles are in `src/styles/global.css`. Key classes:
- `.card` - Content cards
- `.btn-gold` - Primary buttons
- `.grid-2`, `.grid-3`, `.grid-4` - Grid layouts
- `.tag-*` - Colored tags
- `.progress-bar` - Progress indicators

## 🤖 AI Features

AI features use Claude API. To configure:
1. Check `src/utils/aiHelper.js`
2. Update API endpoint or model if needed
3. Ensure API key is configured (if required)

## 📊 Data Management

All static data is in `src/utils/constants.js`:
- `FILM_PRESETS` - Film projects
- `AUDIENCE_DATA` - Audience segments
- `PLATFORM_SCORES` - OTT platforms
- `FESTIVALS` - Festival list
- `COMP_FILMS` - Comparable films

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
npx kill-port 5173
npm run dev
```

### Module Not Found
```bash
npm install
```

### Styles Not Loading
Check that `src/styles/global.css` is imported in `App.jsx`

### Routing Not Working
Ensure `react-router-dom` is installed:
```bash
npm install react-router-dom
```

## 📝 Development Tips

1. **Hot Reload**: Changes auto-refresh in browser
2. **Console**: Check browser console for errors
3. **React DevTools**: Install for better debugging
4. **File Organization**: Keep related code together
5. **Component Size**: Keep components under 200 lines

## 🚢 Building for Production

```bash
npm run build
```

Output will be in `dist/` folder.

## 📚 Learn More

- [React Router Docs](https://reactrouter.com/)
- [React Docs](https://react.dev/)
- [Vite Docs](https://vitejs.dev/)

## ✅ Checklist

- [ ] Dependencies installed
- [ ] Dev server running
- [ ] All pages load correctly
- [ ] Navigation works
- [ ] Film selection updates
- [ ] AI features work (if API configured)
- [ ] Styles display correctly
- [ ] No console errors

## 🎉 You're Ready!

Your refactored app is now running with:
- ✅ Clean architecture
- ✅ Proper routing
- ✅ Modular components
- ✅ Easy maintenance
- ✅ Scalable structure

Happy coding! 🚀

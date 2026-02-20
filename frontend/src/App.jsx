import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Audience from './pages/Audience';
import Campaign from './pages/Campaign';
import Distribution from './pages/Distribution';
import Festival from './pages/Festival';
import Release from './pages/Release';
import Comps from './pages/Comps';
import Advisor from './pages/Advisor';
import { FILM_PRESETS } from './utils/constants';
import './styles/global.css';

export default function App() {
  const [film, setFilm] = useState(FILM_PRESETS[0]);
  const [notification, setNotification] = useState(null);

  const notify = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <Router>
      {notification && <div className="notification">{notification}</div>}
      <div className="grain" />
      <div className="app">
        <Sidebar film={film} setFilm={setFilm} />
        <main className="main">
          <Routes>
            <Route path="/" element={<Dashboard film={film} />} />
            <Route path="/audience" element={<Audience film={film} />} />
            <Route path="/campaign" element={<Campaign film={film} />} />
            <Route path="/distribution" element={<Distribution film={film} />} />
            <Route path="/festival" element={<Festival film={film} notify={notify} />} />
            <Route path="/release" element={<Release film={film} />} />
            <Route path="/comps" element={<Comps film={film} />} />
            <Route path="/advisor" element={<Advisor film={film} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
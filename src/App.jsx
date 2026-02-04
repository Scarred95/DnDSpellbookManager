import { Routes, Route, useNavigate } from 'react-router-dom';
import { SpellbookProvider } from './contexts/SpellbookContext';
import Home from './pages/Home'
import Spells from './pages/Spells';
import Sidebar from './components/Sidebar';
import SpellbookDetail from './pages/SpellbookDetail';
import './App.css';

function App() {
  return (
    <SpellbookProvider>
    <div className="app-layout">
      
      {/* The Sidebar stays visible on the left */}
      <Sidebar />

      {/* The Main Content Area changes based on the URL */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          {/* We will add /spells and other routes later */}
          <Route path="/spells" element={<Spells />} />

          <Route path="/spellbooks/:bookId" element={<SpellbookDetail />} />

          <Route path="*" element={<h2>404: Page not found</h2>} />
        </Routes>
      </main>
    </div>
    </SpellbookProvider>
  );
}

export default App

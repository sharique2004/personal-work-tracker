import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Issues from './pages/Issues';
import Projects from './pages/Projects';
import Habits from './pages/Habits';
import Sidebar from './components/Sidebar';

function App() {
  return (
    <Router>
      <div>
        <Sidebar />
        <div className="p-6">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/issues" element={<Issues />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/habits" element={<Habits />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

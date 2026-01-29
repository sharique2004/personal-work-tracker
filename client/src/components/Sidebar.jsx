import React from 'react';
import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <aside className="w-64 bg-gray-800 text-white h-screen fixed left-0 top-0">
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-8">Tracker</h1>
        <nav className="space-y-2">
          <Link to="/" className="block py-2 px-4 hover:bg-gray-700 rounded transition">Dashboard</Link>
          <Link to="/issues" className="block py-2 px-4 hover:bg-gray-700 rounded transition">Issues</Link>
          <Link to="/projects" className="block py-2 px-4 hover:bg-gray-700 rounded transition">Projects</Link>
          <Link to="/habits" className="block py-2 px-4 hover:bg-gray-700 rounded transition">Habits</Link>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;

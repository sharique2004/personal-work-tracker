import React from 'react';

function Dashboard() {
  return (
    <div className="ml-64">
      <h1 className="text-4xl font-bold mb-6">Dashboard</h1>
      <p className="text-lg text-gray-700 mb-8">Welcome to your personalized Linear-like tracker!</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Issues</h2>
          <p className="text-3xl font-bold text-blue-600">0</p>
          <p className="text-gray-600">Total issues</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Projects</h2>
          <p className="text-3xl font-bold text-green-600">0</p>
          <p className="text-gray-600">Active projects</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Habits</h2>
          <p className="text-3xl font-bold text-purple-600">0</p>
          <p className="text-gray-600">Daily habits</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

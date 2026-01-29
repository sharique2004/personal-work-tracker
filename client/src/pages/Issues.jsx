import React, { useEffect, useState } from 'react';

function Issues() {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('To Do');
  const [priority, setPriority] = useState(1);

  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {
    try {
      const response = await fetch('/api/issues');
      const data = await response.json();
      setIssues(data);
    } catch (error) {
      console.error('Error fetching issues:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddIssue = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const response = await fetch('/api/issues', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, status, priority }),
      });
      const newIssue = await response.json();
      setIssues([...issues, newIssue]);
      setTitle('');
      setPriority(1);
    } catch (error) {
      console.error('Error adding issue:', error);
    }
  };

  const handleDeleteIssue = async (id) => {
    try {
      await fetch(`/api/issues/${id}`, { method: 'DELETE' });
      setIssues(issues.filter(issue => issue.id !== id));
    } catch (error) {
      console.error('Error deleting issue:', error);
    }
  };

  if (loading) return <div className="ml-64 p-6">Loading...</div>;

  return (
    <div className="ml-64">
      <h1 className="text-4xl font-bold mb-6">Issues</h1>

      <form onSubmit={handleAddIssue} className="bg-white p-6 rounded-lg shadow mb-6">
        <div className="flex gap-4 mb-4">
          <input
            type="text"
            placeholder="Issue title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 px-4 py-2 border rounded"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="px-4 py-2 border rounded"
          >
            <option>To Do</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>
          <select
            value={priority}
            onChange={(e) => setPriority(parseInt(e.target.value))}
            className="px-4 py-2 border rounded"
          >
            <option value={1}>Priority 1</option>
            <option value={2}>Priority 2</option>
            <option value={3}>Priority 3</option>
            <option value={4}>Priority 4</option>
          </select>
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Add
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {issues.length === 0 ? (
          <p className="text-gray-600">No issues yet. Create one to get started!</p>
        ) : (
          issues.map(issue => (
            <div key={issue.id} className="bg-white p-4 rounded-lg shadow flex justify-between items-center">
              <div>
                <h3 className="font-semibold">{issue.title}</h3>
                <div className="flex gap-4 mt-2 text-sm">
                  <span className={`px-2 py-1 rounded ${issue.status === 'Done' ? 'bg-green-100 text-green-700' : issue.status === 'In Progress' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-700'}`}>
                    {issue.status}
                  </span>
                  <span className="text-gray-600">Priority: {issue.priority}</span>
                </div>
              </div>
              <button
                onClick={() => handleDeleteIssue(issue.id)}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Issues;

import React, { useEffect, useState } from 'react';

function Habits() {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [frequency, setFrequency] = useState('Daily');
  const [targetCount, setTargetCount] = useState(1);

  useEffect(() => {
    fetchHabits();
  }, []);

  const fetchHabits = async () => {
    try {
      const response = await fetch('/api/habits');
      const data = await response.json();
      setHabits(data);
    } catch (error) {
      console.error('Error fetching habits:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddHabit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      const response = await fetch('/api/habits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, frequency, targetCount, streak: 0 }),
      });
      const newHabit = await response.json();
      setHabits([...habits, newHabit]);
      setTitle('');
      setTargetCount(1);
    } catch (error) {
      console.error('Error adding habit:', error);
    }
  };

  const handleDeleteHabit = async (id) => {
    try {
      await fetch(`/api/habits/${id}`, { method: 'DELETE' });
      setHabits(habits.filter(habit => habit.id !== id));
    } catch (error) {
      console.error('Error deleting habit:', error);
    }
  };

  if (loading) return <div className="ml-64 p-6">Loading...</div>;

  return (
    <div className="ml-64">
      <h1 className="text-4xl font-bold mb-6">Habits</h1>

      <form onSubmit={handleAddHabit} className="bg-white p-6 rounded-lg shadow mb-6">
        <div className="flex gap-4 mb-4">
          <input
            type="text"
            placeholder="Habit title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 px-4 py-2 border rounded"
          />
          <select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="px-4 py-2 border rounded"
          >
            <option>Daily</option>
            <option>Weekly</option>
          </select>
          <input
            type="number"
            placeholder="Target count"
            value={targetCount}
            onChange={(e) => setTargetCount(parseInt(e.target.value))}
            className="px-4 py-2 border rounded w-32"
            min="1"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 transition"
          >
            Add
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {habits.length === 0 ? (
          <p className="text-gray-600">No habits yet. Create one to get started!</p>
        ) : (
          habits.map(habit => (
            <div key={habit.id} className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-xl font-semibold mb-4">{habit.title}</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Frequency</p>
                  <p className="font-semibold">{habit.frequency}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Target Count</p>
                  <p className="font-semibold">{habit.targetCount}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Current Streak</p>
                  <p className="text-2xl font-bold text-purple-600">{habit.streak}</p>
                </div>
                <button
                  onClick={() => handleDeleteHabit(habit.id)}
                  className="w-full px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Habits;

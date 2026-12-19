import { useState } from 'react';
import Button from './Button.jsx';

function HabitList() {
  const [input, setInput] = useState('');
  const [habits, setHabits] = useState([]);

  function addHabit(event) {
    event.preventDefault();

    if (!input.trim()) return;

    const newHabit = {
      id: crypto.randomUUID(),
      name: input.trim(),
    };

    setHabits(previousHabits => [...previousHabits, newHabit]);
    setInput('');
  }

  return (
    <div className="rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-4 text-2xl font-bold text-amber-950">
        My Habits
      </h2>

      <form onSubmit={addHabit} className="flex gap-2">
        <input
          value={input}
          onChange={event => setInput(event.target.value)}
          placeholder="Enter a habit"
          aria-label="Habit name"
          className="rounded-lg border border-orange-200 p-3 text-amber-950"
        />

        <Button type="submit">Add Habit</Button>
      </form>

      <ul className="mt-4 space-y-2">
        {habits.map(habit => (
          <li
            key={habit.id}
            className="rounded-lg bg-orange-50 p-3 text-amber-950"
          >
            {habit.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HabitList;
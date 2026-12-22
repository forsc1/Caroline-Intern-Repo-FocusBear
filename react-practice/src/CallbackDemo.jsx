import { useState, useCallback, memo } from "react";

const HabitButton = memo(function HabitButton({ onComplete }) {
  console.log("HabitButton rendered");

  return (
    <button
      onClick={onComplete}
      className="rounded-lg bg-orange-600 px-4 py-2
                 text-white hover:bg-orange-700"
    >
      Complete Habit
    </button>
  );
});

export default function CallbackDemo() {
  const [habits, setHabits] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  const completeHabit = useCallback(() => {
    setHabits((previous) => previous + 1);
  }, []);

  return (
    <div
      className={`min-h-screen p-8 text-center ${
        darkMode
          ? "bg-stone-900 text-white"
          : "bg-orange-50 text-amber-950"
      }`}
    >
      <h1 className="text-3xl font-bold">
        Habit Tracker
      </h1>

      <p className="my-6">
        Habits completed: {habits}
      </p>

      <HabitButton onComplete={completeHabit} />

      <button
        onClick={() => setDarkMode((previous) => !previous)}
        className="ml-4 rounded-lg bg-stone-600 px-4 py-2
                   text-white hover:bg-stone-700"
      >
        Toggle Theme
      </button>
    </div>
  );
}
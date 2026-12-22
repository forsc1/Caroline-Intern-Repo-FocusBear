import { useState } from "react";

function HabitPreview({ progress }) {
  const projectedCount = progress.count + 5;

  return <p>Projected habits: {projectedCount}</p>;
}

export default function DebugDemo() {
  const [progress, setProgress] = useState({ count: 0 });

  return (
    <div className="rounded-xl bg-white p-6 shadow-md">
      <h2 className="text-2xl font-bold">
        Debugging Demo
      </h2>

      <p>Completed habits: {progress.count}</p>

      <HabitPreview progress={progress} />

      <button
        onClick={() =>
          setProgress(previous => ({
            ...previous,
            count: previous.count + 1
          }))
        }
        className="rounded-lg bg-orange-600 p-2 text-white"
      >
        Complete Habit
      </button>
    </div>
  );
}
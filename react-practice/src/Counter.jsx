import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="text-center">
      <p className="mb-4 text-2xl font-bold text-amber-950">
        Count: {count}
      </p>

      <button
        onClick={() => setCount(previousCount => previousCount + 1)}
        className="rounded-lg bg-orange-700 px-6 py-3 text-white hover:bg-orange-800"
      >
        Increment
      </button>
    </div>
  );
}

export default Counter;
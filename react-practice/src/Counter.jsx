import { useState } from 'react';
import Button from './Button.jsx';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="text-center">
      <p className="mb-4 text-2xl font-bold text-amber-950">
        Count: {count}
      </p>

      <Button onClick={() => setCount(previousCount => previousCount + 1)}>
        Increment
      </Button>
    </div>
  );
}

export default Counter;
import { useMemo, useState } from 'react';
import Button from './Button.jsx';

function isPrime(number) {
  if (number < 2) return false;

  for (let i = 2; i <= Math.sqrt(number); i++) {
    if (number % i === 0) return false;
  }

  return true;
}

function calculateNumbers(limit) {
  console.log('Running expensive calculation...');

  return Array.from({ length: limit }, (_, index) => {
    const number = 1000000000 + index;

    return {
      number,
      prime: isPrime(number),
    };
  });
}

function MemoDemo() {
  const [limit, setLimit] = useState(1000);
  const [highlight, setHighlight] = useState(false);

  const numbers = useMemo(() => calculateNumbers(limit), [limit]);

  return (
    <div className="w-full max-w-xl rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-4 text-2xl font-bold">
        useMemo Performance Demo
      </h2>

      <div className="mb-4 flex flex-wrap gap-2">
        <Button onClick={() => setLimit(limit + 1000)}>
          Add 1,000 Numbers
        </Button>

        <Button onClick={() => setHighlight(!highlight)}>
          Toggle Highlight
        </Button>
      </div>

      <p className="mb-4">Total numbers: {limit}</p>

      <ul className="max-h-64 space-y-2 overflow-y-auto">
        {numbers.map(({ number, prime }) => (
          <li
            key={number}
            className={`rounded-lg p-2 ${
              highlight && prime ? 'bg-orange-200' : 'bg-orange-50'
            }`}
          >
            {number} {prime ? '(Prime)' : ''}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MemoDemo;
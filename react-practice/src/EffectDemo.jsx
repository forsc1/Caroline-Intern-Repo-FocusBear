import { useState, useEffect } from 'react';
import Button from './Button.jsx';

function EffectDemo() {
  const [requestCount, setRequestCount] = useState(0);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('EffectDemo mounted');

    return () => {
      console.log('EffectDemo unmounted');
    };
  }, []);

  useEffect(() => {
    if (requestCount === 0) return;

    const controller = new AbortController();

    async function fetchData() {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/todos/1',
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }

        const result = await response.json();
        setData(result);
        setError(null);
      } catch (error) {
        if (error.name !== 'AbortError') {
          setError(error.message);
        }
      }
    }

    fetchData();

    return () => {
      controller.abort();
      console.log('API request cleanup');
    };
  }, [requestCount]);

  return (
    <div className="rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-4 text-2xl font-bold">
        API Fetch Example
      </h2>

      <Button onClick={() => setRequestCount(count => count + 1)}>
        Fetch Data
      </Button>

      {error && <p className="mt-4 text-red-700">{error}</p>}

      {data && (
        <div className="mt-4 rounded-lg bg-orange-50 p-4">
          <p>Task: {data.title}</p>
          <p>Completed: {data.completed ? 'Yes' : 'No'}</p>
        </div>
      )}
    </div>
  );
}

export default EffectDemo;
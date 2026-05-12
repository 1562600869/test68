'use client';

import { useEffect, useState } from 'react';

export default function Issue2Bad() {
  const [show, setShow] = useState(true);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Issue 2: Bad (Memory Leak)</h1>
      <button
        onClick={() => setShow(!show)}
        className="mb-4 px-4 py-2 bg-blue-500 text-white rounded"
      >
        Toggle Component (Unmounting this will cause warning
      </button>
      {show && <BadDataFetcher />}
      <div className="mt-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
        <p className="font-bold">Problem:</p>
        <p>When you click the button, the component unmounts but the fetch callback still tries to setState, causing memory leak warning!</p>
      </div>
    </div>
  );
}

function BadDataFetcher() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/1')
      .then(res => res.json())
      .then(result => {
        setTimeout(() => {
          setData(result);
          setLoading(false);
        }, 2000);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
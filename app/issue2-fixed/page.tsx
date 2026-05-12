'use client';

import { useEffect, useState, useRef } from 'react';

export default function Issue2Fixed() {
  const [show, setShow] = useState(true);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Issue 2: Fixed (No Memory Leak)</h1>
      <button
        onClick={() => setShow(!show)}
        className="mb-4 px-4 py-2 bg-green-500 text-white rounded"
      >
        Toggle Component (Safe to unmount!)
      </button>
      {show && <FixedDataFetcher />}
      
      <div className="mt-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded">
        <h2 className="font-bold mb-2">Fix Explanation:</h2>
        <ul className="list-disc ml-5 space-y-1">
          <li>Used useRef to track mounted state</li>
          <li>Set mountedRef.current = false in cleanup</li>
          <li>Check mountedRef before calling setState</li>
          <li>Optional: AbortController to cancel fetch</li>
        </ul>
      </div>
      
      <div className="mt-4 p-4 bg-blue-100 border border-blue-400 text-blue-700 rounded">
        <h3 className="font-bold mb-2">Best Practice:</h3>
        <p>Always use AbortController to cancel pending requests AND check mounted state before updating!</p>
      </div>
    </div>
  );
}

function FixedDataFetcher() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const mountedRef = useRef(true);

  useEffect(() => {
    const abortController = new AbortController();

    fetch('https://jsonplaceholder.typicode.com/posts/1', {
      signal: abortController.signal
    })
      .then(res => res.json())
      .then(result => {
        setTimeout(() => {
          if (mountedRef.current) {
            setData(result);
            setLoading(false);
          }
        }, 2000);
      })
      .catch(err => {
        if (err.name !== 'AbortError') {
          console.error('Fetch error:', err);
        }
      });

    return () => {
      mountedRef.current = false;
      abortController.abort();
    };
  }, []);

  if (loading) return <div>Loading...</div>;
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
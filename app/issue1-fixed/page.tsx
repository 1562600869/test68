export default async function Issue1Fixed() {
  try {
    const data = await fetch('https://api.example.com/might-fail')
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      });
    
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Issue 1: Fixed (Proper Error Handling)</h1>
        <pre>{JSON.stringify(data, null, 2)}</pre>
      </div>
    );
  } catch (error) {
    console.error('Server-side fetch error:', error);
    
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Issue 1: Fixed (Proper Error Handling)</h1>
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 p-4 rounded">
          <p className="font-bold">Data failed to load</p>
          <p className="text-sm">Error has been logged properly</p>
        </div>
        <div className="mt-4 p-4 bg-gray-100 rounded">
          <h2 className="font-bold mb-2">Fix Explanation:</h2>
          <ul className="list-disc ml-5 space-y-1">
            <li>Wrapped async code in try/catch block</li>
            <li>Checked HTTP response status before parsing JSON</li>
            <li>Logged errors with context for debugging</li>
            <li>Rendered graceful fallback UI instead of 500</li>
          </ul>
        </div>
      </div>
    );
  }
}
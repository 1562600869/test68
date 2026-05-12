export default async function Issue1Bad() {
  const data = await fetch('https://api.example.com/might-fail')
    .then(res => res.json());
  
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Issue 1: Bad (Uncaught Promise Rejection)</h1>
      <p className="text-red-500">This page will throw 500 error if fetch fails!</p>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
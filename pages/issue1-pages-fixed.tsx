import { GetServerSideProps } from 'next';

interface Props {
  data: any;
  error?: string;
}

export default function Issue1PagesFixed({ data, error }: Props) {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Issue 1: Pages Router Fixed Example</h1>
      
      {error ? (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 p-4 rounded mb-4">
          <p className="font-bold">Data failed to load: {error}</p>
        </div>
      ) : (
        <pre>{JSON.stringify(data, null, 2)}</pre>
      )}
      
      <div className="mt-4 p-4 bg-gray-100 rounded">
        <h2 className="font-bold mb-2">Fix Explanation:</h2>
        <ul className="list-disc ml-5 space-y-1">
          <li>Wrapped getServerSideProps logic in try/catch</li>
          <li>Return error as prop instead of throwing</li>
          <li>Component handles error state gracefully</li>
          <li>No more unhandled Promise rejections!</li>
        </ul>
      </div>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  try {
    const res = await fetch('https://api.example.com/might-fail');
    
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }
    
    const data = await res.json();
    
    return {
      props: { data },
    };
  } catch (error) {
    console.error(
      `[${new Date().toISOString()}] Error in getServerSideProps for ${context.resolvedUrl}:`,
      error instanceof Error ? error.message : String(error)
    );
    
    return {
      props: {
        data: null,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      },
    };
  }
};
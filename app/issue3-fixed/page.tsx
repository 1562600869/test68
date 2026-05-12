import Image from 'next/image';

export default function Issue3Fixed() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Issue 3: Fixed (Proper sizes Attribute)</h1>
      
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Good Example - With sizes attribute</h2>
        <p className="text-green-500 mb-2">Mobile loads appropriately sized image! (saves bandwidth)</p>
        <div className="relative w-full h-64 bg-gray-200 rounded overflow-hidden">
          <Image
            src="https://picsum.photos/1200/800"
            alt="Example image"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority
          />
        </div>
      </div>

      <div className="p-4 bg-green-100 border border-green-400 text-green-700 rounded mb-4">
        <h2 className="font-bold mb-2">Fix Explanation:</h2>
        <ul className="list-disc ml-5 space-y-1">
          <li>Added sizes attribute with media query breakpoints</li>
          <li>Mobile: 100vw (full width)</li>
          <li>Tablet: 50vw (half width)</li>
          <li>Desktop: 33vw (one third width)</li>
        </ul>
      </div>

      <div className="p-4 bg-blue-100 border border-blue-400 text-blue-700 rounded">
        <h3 className="font-bold mb-2">How sizes works:</h3>
        <p className="mb-2">sizes tells the browser what size the image will be displayed at different breakpoints. Next.js uses this to generate the srcset with appropriately sized images.</p>
        <div className="bg-white p-3 rounded mt-2">
          <code className="text-sm">sizes="(max-width: 768px) 100vw, 50vw"</code>
          <p className="mt-1 text-sm">Means: On screens < 768px, image is 100% viewport width. Otherwise 50% viewport width.</p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <h3 className="col-span-full text-xl font-semibold">Responsive Grid Example</h3>
        {[1, 2, 3].map((i) => (
          <div key={i} className="relative aspect-video bg-gray-200 rounded overflow-hidden">
            <Image
              src={`https://picsum.photos/800/600?random=${i}`}
              alt={`Grid image ${i}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
import Image from 'next/image';

export default function Issue3Bad() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Issue 3: Bad (Missing sizes Property)</h1>
      
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Bad Example - No sizes attribute</h2>
        <p className="text-red-500 mb-2">Mobile will load desktop-sized image! (wastes bandwidth)</p>
        <div className="relative w-full h-64 bg-gray-200 rounded overflow-hidden">
          <Image
            src="https://picsum.photos/1200/800"
            alt="Example image"
            fill
            className="object-cover"
          />
        </div>
      </div>

      <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
        <p className="font-bold">Problem:</p>
        <p>Without sizes attribute, next/image defaults to 100vw on all devices. Mobile loads 1200px image even though screen is only 375px wide!</p>
      </div>
    </div>
  );
}
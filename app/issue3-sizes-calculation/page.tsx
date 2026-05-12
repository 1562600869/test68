import Image from 'next/image';

export default function Issue3SizesCalculation() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Issue 3: sizes 属性精确计算</h1>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
        <h2 className="font-bold text-lg mb-2">sizes 属性计算公式</h2>
        <div className="bg-white p-3 rounded font-mono text-sm mb-3">
          sizes = "媒体查询1 计算出的宽度, 媒体查询2 计算出的宽度, ..., 默认宽度"
        </div>
        <p className="text-sm">
          <strong>核心原则</strong>: sizes 的值应该等于图片<strong>实际显示的 CSS 宽度</strong>（以视口宽度 vw 为单位）
        </p>
      </div>

      <div className="space-y-12">
        <section className="border rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">场景 1: 全屏宽度的 Hero Banner</h2>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded p-3 mb-4">
            <h3 className="font-bold mb-2">📐 尺寸计算依据</h3>
            <ul className="list-disc ml-5 text-sm space-y-1">
              <li>容器: w-full (100% 宽度)</li>
              <li>页面 padding: 左右各 2rem (32px) → 但容器是全屏 banner，忽略 padding</li>
              <li><strong>所有断点: 100vw</strong></li>
            </ul>
            <code className="block mt-2 bg-white p-2 rounded text-sm">
              sizes="100vw"
            </code>
          </div>

          <div className="relative w-full h-64 bg-gray-100 rounded overflow-hidden">
            <Image
              src="https://picsum.photos/1920/400"
              alt="Hero Banner"
              fill
              className="object-cover"
              sizes="100vw"
              priority
            />
          </div>
        </section>

        <section className="border rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">场景 2: 两列布局 - 50% 宽度</h2>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded p-3 mb-4">
            <h3 className="font-bold mb-2">📐 尺寸计算依据</h3>
            <ul className="list-disc ml-5 text-sm space-y-1">
              <li>移动端 (&lt; 768px): 单列 → 100vw - padding = ~92vw</li>
              <li>桌面端 (≥ 768px): 两列, gap=24px → (100vw - 24px) / 2 ≈ 48vw</li>
              <li><strong>断点: 768px</strong></li>
            </ul>
            <code className="block mt-2 bg-white p-2 rounded text-sm">
              sizes="(max-width: 768px) 92vw, 48vw"
            </code>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map((i) => (
              <div key={i} className="relative aspect-video bg-gray-100 rounded overflow-hidden">
                <Image
                  src={`https://picsum.photos/800/450?random=${i}`}
                  alt={`Two column image ${i}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 92vw, 48vw"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="border rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">场景 3: 三列卡片布局</h2>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded p-3 mb-4">
            <h3 className="font-bold mb-2">📐 尺寸计算依据</h3>
            <ul className="list-disc ml-5 text-sm space-y-1">
              <li>移动端 (&lt; 640px): 单列 → 92vw</li>
              <li>平板 (640px - 1024px): 两列, gap=24px → ~45vw</li>
              <li>桌面端 (≥ 1024px): 三列, gap=24px*2 = 48px → (100vw - 48px) / 3 ≈ 30vw</li>
              <li><strong>断点: 640px, 1024px</strong></li>
            </ul>
            <code className="block mt-2 bg-white p-2 rounded text-sm">
              sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 30vw"
            </code>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative aspect-square bg-gray-100 rounded overflow-hidden">
                <Image
                  src={`https://picsum.photos/600/600?random=${i + 10}`}
                  alt={`Three column card ${i}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 30vw"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="border rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">场景 4: 四列产品网格</h2>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded p-3 mb-4">
            <h3 className="font-bold mb-2">📐 尺寸计算依据</h3>
            <ul className="list-disc ml-5 text-sm space-y-1">
              <li>移动端 (&lt; 640px): 单列 → 92vw</li>
              <li>平板 (640px - 768px): 两列 → ~45vw</li>
              <li>小桌面 (768px - 1280px): 三列 → ~30vw</li>
              <li>大桌面 (≥ 1280px): 四列, gap=24px*3 = 72px → (100vw - 72px) / 4 ≈ 22vw</li>
            </ul>
            <code className="block mt-2 bg-white p-2 rounded text-sm">
              sizes="(max-width: 640px) 92vw, (max-width: 768px) 45vw, (max-width: 1280px) 30vw, 22vw"
            </code>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="relative aspect-square bg-gray-100 rounded overflow-hidden">
                <Image
                  src={`https://picsum.photos/400/400?random=${i + 20}`}
                  alt={`Product ${i}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 92vw, (max-width: 768px) 45vw, (max-width: 1280px) 30vw, 22vw"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="border rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">场景 5: 侧边栏 + 主内容布局</h2>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded p-3 mb-4">
            <h3 className="font-bold mb-2">📐 尺寸计算依据</h3>
            <ul className="list-disc ml-5 text-sm space-y-1">
              <li>移动端 (&lt; 1024px): 侧边栏隐藏, 内容全屏 → 92vw</li>
              <li>桌面端 (≥ 1024px): 侧边栏 256px, 内容区 = 100vw - 256px - gap</li>
              <li>注意: 侧边栏是固定像素宽度，所以 calc(100vw - 300px) 更准确</li>
            </ul>
            <code className="block mt-2 bg-white p-2 rounded text-sm">
              sizes="(max-width: 1024px) 92vw, calc(100vw - 300px)"
            </code>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            <div className="lg:w-64 bg-gray-200 p-4 rounded hidden lg:block">
              <p className="text-center text-gray-500">侧边栏 (256px)</p>
            </div>
            <div className="flex-1">
              <div className="relative aspect-video bg-gray-100 rounded overflow-hidden">
                <Image
                  src="https://picsum.photos/1200/675?random=30"
                  alt="Main content with sidebar"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 92vw, calc(100vw - 300px)"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="border rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-4">场景 6: 最大宽度容器内的图片</h2>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded p-3 mb-4">
            <h3 className="font-bold mb-2">📐 尺寸计算依据</h3>
            <ul className="list-disc ml-5 text-sm space-y-1">
              <li>移动端 (&lt; 1280px): 容器全屏 → 92vw</li>
              <li>大桌面 (≥ 1280px): 容器 max-width = 1280px, 图片在容器内</li>
              <li>min(92vw, 1200px) 表示取较小值</li>
            </ul>
            <code className="block mt-2 bg-white p-2 rounded text-sm">
              sizes="(min-width: 1280px) 1200px, 92vw"
            </code>
          </div>

          <div className="max-w-7xl mx-auto">
            <div className="relative aspect-video bg-gray-100 rounded overflow-hidden">
              <Image
                src="https://picsum.photos/1200/675?random=40"
                alt="Max width container image"
                fill
                className="object-cover"
                sizes="(min-width: 1280px) 1200px, 92vw"
              />
            </div>
          </div>
        </section>
      </div>

      <div className="mt-12 p-6 bg-green-50 border border-green-200 rounded-lg">
        <h2 className="text-xl font-bold mb-4">🎯 sizes 属性最佳实践总结</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-bold mb-2">✅ 正确做法</h3>
            <ul className="list-disc ml-5 text-sm space-y-1">
              <li>根据实际布局精确计算每个断点的显示宽度</li>
              <li>考虑 padding、gap、边框等间距</li>
              <li>从移动端到桌面端顺序书写媒体查询</li>
              <li>使用 calc() 进行精确计算</li>
              <li>使用 min()/max() 处理最大/最小宽度</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2">❌ 错误做法</h3>
            <ul className="list-disc ml-5 text-sm space-y-1">
              <li>不设置 sizes 属性（默认 100vw）</li>
              <li>所有图片都用同一个 sizes 值</li>
              <li>忽略 gap 和 padding 的影响</li>
              <li>只设置一个值，不考虑响应式断点</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
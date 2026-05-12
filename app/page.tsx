import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-2">Next.js 深度修复演示</h1>
      <p className="text-gray-600 mb-8">三个常见生产问题的完整修复方案</p>
      
      <div className="w-full max-w-3xl space-y-6">
        <div className="border-2 border-blue-200 rounded-lg p-6 bg-blue-50/30">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-blue-700">
                Issue 1: Promise.allSettled 优雅降级
              </h2>
              <p className="text-gray-600 mt-1">
                getServerSideProps 中多个并行请求，部分失败时返回降级数据而非 500
              </p>
            </div>
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              ✓ 已修复
            </span>
          </div>
          
          <div className="bg-white rounded p-4 mb-4 text-sm">
            <strong className="text-blue-700">核心修复点:</strong>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>使用 <code className="bg-gray-100 px-1 rounded">Promise.allSettled</code> 替代 <code className="bg-gray-100 px-1 rounded">Promise.all</code></li>
              <li>每个请求独立处理成功/失败状态</li>
              <li>失败时记录详细错误日志（包含 requestId）</li>
              <li>返回降级占位数据，页面正常渲染</li>
            </ul>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <Link
              href="/issue1-allsettled"
              className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
            >
              🚀 深度修复演示
            </Link>
            <Link
              href="/issue1-pages-fixed"
              className="px-5 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 font-medium"
            >
              📄 Pages Router 版本
            </Link>
          </div>
        </div>

        <div className="border-2 border-green-200 rounded-lg p-6 bg-green-50/30">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-green-700">
                Issue 2: AbortController 真正取消请求
              </h2>
              <p className="text-gray-600 mt-1">
                组件卸载时真正取消网络请求，Network 面板可见 cancelled 状态
              </p>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
              ✓ 已修复
            </span>
          </div>
          
          <div className="bg-white rounded p-4 mb-4 text-sm">
            <strong className="text-green-700">核心修复点:</strong>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>使用 <code className="bg-gray-100 px-1 rounded">AbortController</code> + <code className="bg-gray-100 px-1 rounded">signal</code> 真正取消 fetch</li>
              <li>cleanup 函数调用 <code className="bg-gray-100 px-1 rounded">abort()</code></li>
              <li>捕获 AbortError 避免污染错误日志</li>
              <li>结合 mountedRef 双重保护防止 setState</li>
              <li>Network 面板可验证请求状态变为 (cancelled)</li>
            </ul>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <Link
              href="/issue2-abortcontroller"
              className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
            >
              🚀 深度修复演示
            </Link>
            <Link
              href="/issue2-bad"
              className="px-5 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 font-medium"
            >
              ❌ 错误示例
            </Link>
            <Link
              href="/issue2-fixed"
              className="px-5 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 font-medium"
            >
              ✅ 基础修复
            </Link>
          </div>
        </div>

        <div className="border-2 border-purple-200 rounded-lg p-6 bg-purple-50/30">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-purple-700">
                Issue 3: sizes 属性精确计算
              </h2>
              <p className="text-gray-600 mt-1">
                根据实际布局精确计算每个断点的图片显示宽度，6 种常见场景
              </p>
            </div>
            <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
              ✓ 已修复
            </span>
          </div>
          
          <div className="bg-white rounded p-4 mb-4 text-sm">
            <strong className="text-purple-700">核心修复点:</strong>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>每个场景附带详细的 <code className="bg-gray-100 px-1 rounded">📐 尺寸计算依据</code></li>
              <li>考虑 padding、gap、固定宽度侧边栏等因素</li>
              <li>使用 <code className="bg-gray-100 px-1 rounded">calc()</code> 和 <code className="bg-gray-100 px-1 rounded">min()</code> 精确计算</li>
              <li>6 种场景：全屏、两列、三列、四列、侧边栏布局、最大宽度容器</li>
            </ul>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <Link
              href="/issue3-sizes-calculation"
              className="px-5 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium"
            >
              🚀 深度修复演示
            </Link>
            <Link
              href="/issue3-bad"
              className="px-5 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 font-medium"
            >
              ❌ 错误示例
            </Link>
            <Link
              href="/issue3-fixed"
              className="px-5 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 font-medium"
            >
              ✅ 基础修复
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
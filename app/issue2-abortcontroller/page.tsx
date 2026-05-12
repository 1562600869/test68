'use client';

import { useEffect, useState, useRef, useCallback } from 'react';

interface Post {
  id: number;
  title: string;
  body: string;
}

export default function Issue2AbortController() {
  const [showComponent, setShowComponent] = useState(true);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Issue 2: AbortController 深度修复</h1>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <h2 className="font-bold text-lg mb-2">验证方法</h2>
        <ol className="list-decimal ml-5 space-y-1 text-sm">
          <li>打开浏览器 DevTools → Network 面板</li>
          <li>点击下方 "加载数据" 按钮</li>
          <li><strong>在 3 秒内</strong>点击 "卸载组件" 按钮</li>
          <li>观察 Network 面板中请求状态变为 <strong className="text-red-600">(cancelled)</strong></li>
        </ol>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
        <h2 className="font-bold text-lg mb-2">为什么 AbortController 比 mountedRef 更好？</h2>
        <ul className="list-disc ml-5 space-y-1 text-sm">
          <li><strong>mountedRef</strong>: 只阻止 setState，但网络请求仍在继续</li>
          <li><strong>AbortController</strong>: 真正取消网络请求，节省带宽和服务器资源</li>
          <li>两者结合使用最安全！</li>
        </ul>
      </div>

      <div className="mb-4 flex gap-4">
        <button
          onClick={() => setShowComponent(!showComponent)}
          className={`px-6 py-3 rounded font-semibold ${
            showComponent
              ? 'bg-red-500 text-white hover:bg-red-600'
              : 'bg-green-500 text-white hover:bg-green-600'
          }`}
        >
          {showComponent ? '🔴 卸载组件' : '🟢 挂载组件'}
        </button>
      </div>

      {showComponent && <DataFetcher />}
    </div>
  );
}

function DataFetcher() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [requestStatus, setRequestStatus] = useState<'idle' | 'loading' | 'success' | 'cancelled' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);
  
  const abortControllerRef = useRef<AbortController | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    
    return () => {
      mountedRef.current = false;
      if (abortControllerRef.current) {
        console.log('🧹 Cleanup: Calling abort() on AbortController');
        abortControllerRef.current.abort('Component unmounted');
      }
    };
  }, []);

  const fetchData = useCallback(async () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort('New request started');
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setRequestStatus('loading');
    setError(null);

    console.log('🌐 Starting fetch with signal:', controller.signal);

    try {
      const slowUrl = 'https://httpbin.org/delay/5';
      console.log('📡 Fetching:', slowUrl);
      
      const res = await fetch(slowUrl, {
        signal: controller.signal,
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = await res.json();
      
      if (mountedRef.current) {
        setPosts([{ id: 1, title: 'Success!', body: JSON.stringify(data, null, 2) }]);
        setRequestStatus('success');
        console.log('✅ Fetch completed successfully');
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        console.log('❌ Fetch ABORTED! This should show (cancelled) in Network panel');
        if (mountedRef.current) {
          setRequestStatus('cancelled');
          setError('请求已被取消（组件卸载或新请求开始）');
        }
      } else if (mountedRef.current) {
        console.error('❌ Fetch error:', err);
        setRequestStatus('error');
        setError(err instanceof Error ? err.message : 'Unknown error');
      }
    } finally {
      if (mountedRef.current) {
        setLoading(false);
      }
    }
  }, []);

  const cancelRequest = useCallback(() => {
    if (abortControllerRef.current) {
      console.log('🔴 User manually cancelled request');
      abortControllerRef.current.abort('User cancelled');
    }
  }, []);

  return (
    <div className="border rounded-lg p-6 bg-white">
      <h3 className="font-bold text-xl mb-4">数据加载组件</h3>

      <div className="flex gap-3 mb-4">
        <button
          onClick={fetchData}
          disabled={loading}
          className={`px-4 py-2 rounded font-semibold ${
            loading
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-500 text-white hover:bg-blue-600'
          }`}
        >
          {loading ? '加载中...' : '加载数据 (5秒延迟)'}
        </button>
        
        {loading && (
          <button
            onClick={cancelRequest}
            className="px-4 py-2 bg-orange-500 text-white rounded font-semibold hover:bg-orange-600"
          >
            手动取消请求
          </button>
        )}
      </div>

      <div className="mb-4 p-3 rounded bg-gray-100">
        <div className="flex items-center gap-2">
          <span className="font-medium">请求状态:</span>
          <StatusBadge status={requestStatus} />
        </div>
        {error && (
          <p className="mt-2 text-red-600 text-sm">{error}</p>
        )}
      </div>

      {posts.length > 0 && (
        <div className="space-y-3">
          {posts.map((post) => (
            <div key={post.id} className="p-4 bg-gray-50 rounded">
              <h4 className="font-semibold">{post.title}</h4>
              <p className="text-sm text-gray-600 mt-1 whitespace-pre">{post.body}</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded">
        <h4 className="font-bold mb-2">🔍 Network 面板验证步骤</h4>
        <ol className="list-decimal ml-5 text-sm space-y-1">
          <li>按 F12 打开开发者工具</li>
          <li>切换到 Network（网络）标签</li>
          <li>过滤选择 Fetch/XHR</li>
          <li>点击"加载数据"按钮</li>
          <li>立即点击"卸载组件"按钮</li>
          <li>观察 httpbin.org 请求的 Status 列显示 <strong className="text-red-600">(cancelled)</strong></li>
        </ol>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    idle: 'bg-gray-200 text-gray-700',
    loading: 'bg-blue-200 text-blue-700',
    success: 'bg-green-200 text-green-700',
    cancelled: 'bg-orange-200 text-orange-700',
    error: 'bg-red-200 text-red-700',
  };

  const labels: Record<string, string> = {
    idle: '空闲',
    loading: '加载中...',
    success: '成功',
    cancelled: '已取消',
    error: '错误',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-sm font-medium ${styles[status] || styles.idle}`}>
      {labels[status] || status}
    </span>
  );
}

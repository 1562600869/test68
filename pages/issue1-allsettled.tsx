import { GetServerSideProps } from 'next';

interface DataItem {
  id: number;
  title: string;
  status: 'success' | 'failed';
  error?: string;
}

interface Props {
  posts: DataItem[];
  users: DataItem[];
  comments: DataItem[];
  summary: {
    total: number;
    success: number;
    failed: number;
  };
}

export default function Issue1AllSettled({ posts, users, comments, summary }: Props) {
  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Issue 1: Promise.allSettled 深度修复</h1>
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <h2 className="font-bold text-lg mb-2">为什么用 Promise.allSettled 而不是 Promise.all？</h2>
        <ul className="list-disc ml-5 space-y-1 text-sm">
          <li><strong>Promise.all</strong>: 任何一个 Promise reject 会导致整个 Promise reject → 直接 500</li>
          <li><strong>Promise.allSettled</strong>: 等待所有 Promise 完成，无论成功失败 → 可以分别处理每个请求</li>
          <li>失败时返回降级数据，而不是让整个页面崩溃</li>
        </ul>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
        <h3 className="font-bold mb-2">执行摘要</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold">{summary.total}</div>
            <div className="text-sm text-gray-600">总请求数</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">{summary.success}</div>
            <div className="text-sm text-gray-600">成功</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-red-600">{summary.failed}</div>
            <div className="text-sm text-gray-600">失败 (已降级)</div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <DataSection title="文章列表" data={posts} fallbackTitle="文章加载失败" />
        <DataSection title="用户列表" data={users} fallbackTitle="用户加载失败" />
        <DataSection title="评论列表" data={comments} fallbackTitle="评论加载失败" />
      </div>
    </div>
  );
}

function DataSection({ title, data, fallbackTitle }: { title: string; data: DataItem[]; fallbackTitle: string }) {
  const hasError = data.some(item => item.status === 'failed');
  const allFailed = data.every(item => item.status === 'failed');

  return (
    <div className="border rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-lg">{title}</h3>
        {hasError && (
          <span className="px-2 py-1 bg-orange-100 text-orange-700 text-sm rounded">
            部分请求失败，已降级
          </span>
        )}
      </div>
      
      {allFailed ? (
        <div className="bg-red-50 text-red-600 p-4 rounded text-center">
          <p className="font-bold">{fallbackTitle}</p>
          <p className="text-sm mt-1">请稍后刷新重试</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {data.map((item) => (
            <div
              key={item.id}
              className={`p-3 rounded border ${
                item.status === 'failed'
                  ? 'bg-red-50 border-red-200'
                  : 'bg-white border-gray-200'
              }`}
            >
              {item.status === 'failed' ? (
                <div className="text-red-600">
                  <p className="font-medium">数据 #{item.id} 加载失败</p>
                  <p className="text-sm mt-1">错误: {item.error}</p>
                  <p className="text-xs mt-2 text-gray-500">使用缓存或降级数据</p>
                </div>
              ) : (
                <p className="text-sm truncate">{item.title}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (context) => {
  const startTime = Date.now();
  const requestId = Math.random().toString(36).substring(7);

  console.log(`[${requestId}] Starting getServerSideProps for ${context.resolvedUrl}`);

  const endpoints = [
    { url: 'https://jsonplaceholder.typicode.com/posts?_limit=3', name: 'posts' },
    { url: 'https://jsonplaceholder.typicode.com/users?_limit=3', name: 'users' },
    { url: 'https://jsonplaceholder.typicode.com/comments?_limit=3', name: 'comments' },
  ];

  const fetchWithTimeout = async (url: string, name: string, timeout = 5000) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      console.log(`[${requestId}] Fetching ${name}...`);
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timeoutId);

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }

      const data = await res.json();
      console.log(`[${requestId}] ${name} fetched successfully`);
      return { name, data, status: 'success' as const };
    } catch (error) {
      clearTimeout(timeoutId);
      const errorMessage = error instanceof Error 
        ? error.name === 'AbortError' 
          ? '请求超时' 
          : error.message 
        : '未知错误';
      
      console.error(`[${requestId}] ${name} failed:`, errorMessage);
      return { name, error: errorMessage, status: 'failed' as const };
    }
  };

  const results = await Promise.allSettled(
    endpoints.map(ep => fetchWithTimeout(ep.url, ep.name))
  );

  const processResults = (results: PromiseSettledResult<{ name: string; data?: any; error?: string; status: 'success' | 'failed' }>[]) => {
    const data: Record<string, DataItem[]> = {
      posts: [],
      users: [],
      comments: [],
    };

    let successCount = 0;
    let failedCount = 0;

    results.forEach((result, index) => {
      const endpoint = endpoints[index];
      
      if (result.status === 'fulfilled') {
        const fetchResult = result.value;
        
        if (fetchResult.status === 'success' && fetchResult.data) {
          const items = fetchResult.data.map((item: any) => ({
            id: item.id,
            title: item.title || item.name || item.body,
            status: 'success' as const,
          }));
          data[fetchResult.name as keyof typeof data] = items;
          successCount++;
        } else {
          data[fetchResult.name as keyof typeof data] = [
            {
              id: 1,
              title: '',
              status: 'failed' as const,
              error: fetchResult.error || '请求失败',
            },
          ];
          failedCount++;
        }
      } else {
        console.error(`[${requestId}] Promise rejected for ${endpoint.name}:`, result.reason);
        data[endpoint.name as keyof typeof data] = [
          {
            id: 1,
            title: '',
            status: 'failed' as const,
            error: result.reason instanceof Error ? result.reason.message : 'Promise rejected',
          },
        ];
        failedCount++;
      }
    });

    return { data, successCount, failedCount };
  };

  const { data, successCount, failedCount } = processResults(results);

  const duration = Date.now() - startTime;
  console.log(`[${requestId}] Completed in ${duration}ms. Success: ${successCount}, Failed: ${failedCount}`);

  return {
    props: {
      posts: data.posts,
      users: data.users,
      comments: data.comments,
      summary: {
        total: endpoints.length,
        success: successCount,
        failed: failedCount,
      },
    },
  };
};
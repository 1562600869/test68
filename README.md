# Next.js 常见问题修复 Demo

这个项目展示了 Next.js 生产环境中常见的三个问题及其修复方案。

## 问题列表

### 1. getServerSideProps 中未处理的 Promise Rejection

**问题：**
- 异步代码中没有 try/catch 导致未处理的 Promise rejection
- 偶发 500 错误但日志中看不到具体原因
- HTTP 非 200 状态码没有处理

**修复方案：**
- 使用 try/catch 包裹所有异步代码
- 检查 HTTP 响应状态 (res.ok)
- 记录详细错误日志（包含时间戳和请求 URL）
- 返回错误作为 props 而不是抛出异常
- 渲染友好的错误 UI 而不是 500 页面

**文件：**
- `app/issue1-bad/page.tsx` - 错误示例
- `app/issue1-fixed/page.tsx` - App Router 修复示例
- `pages/issue1-pages-fixed.tsx` - Pages Router 修复示例

---

### 2. useEffect 中组件卸载后的 setState 导致内存泄漏

**问题：**
- 组件卸载后，异步请求回调仍然调用 setState
- React 控制台出现内存泄漏警告
- "Can't perform a React state update on an unmounted component"

**修复方案：**
- 使用 `useRef` 跟踪组件挂载状态
- 在 useEffect cleanup 函数中设置 `mountedRef.current = false`
- 调用 setState 前检查 mountedRef
- 使用 `AbortController` 取消未完成的 fetch 请求
- 捕获 AbortError 避免污染日志

**文件：**
- `app/issue2-bad/page.tsx` - 错误示例
- `app/issue2-fixed/page.tsx` - 修复示例

---

### 3. next/image 缺少 sizes 属性导致移动端性能问题

**问题：**
- 缺少 sizes 属性时，next/image 默认使用 100vw
- 移动端加载桌面尺寸的大图（如 1200px）
- 浪费带宽，影响 LCP (Largest Contentful Paint) 性能

**修复方案：**
- 添加 sizes 属性，根据断点设置不同的显示宽度
- 格式：`sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"`
- 告诉浏览器图片在不同屏幕尺寸下的实际显示大小
- Next.js 根据 sizes 生成合适的 srcset，浏览器自动选择最佳尺寸的图片

**最佳实践：**
- 移动端：100vw（全屏宽度）
- 平板：50vw（半屏宽度）
- 桌面：33vw（三分之一屏宽，三列布局）

**文件：**
- `app/issue3-bad/page.tsx` - 错误示例
- `app/issue3-fixed/page.tsx` - 修复示例

---

## 运行项目

```bash
npm install
npm run dev
```

访问 http://localhost:3000 查看示例。

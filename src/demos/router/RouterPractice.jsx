// React Router 综合练习：迷你博客应用
import { useState } from 'react'
import {
  MemoryRouter, Routes, Route, NavLink, Link,
  useParams, useNavigate, Outlet
} from 'react-router-dom'

// ========== 模拟数据 ==========
const posts = [
  { id: 1, title: 'React Router 入门', content: '学习如何在 React 中实现路由...', author: '张三', date: '2024-01-15', tags: ['React', 'Router'] },
  { id: 2, title: 'useParams 的妙用', content: '动态路由参数让页面更灵活...', author: '李四', date: '2024-01-20', tags: ['Hooks', 'Router'] },
  { id: 3, title: '嵌套路由实战', content: '复杂页面布局离不开嵌套路由...', author: '王五', date: '2024-02-01', tags: ['Router', '实战'] },
  { id: 4, title: '从 Vue Router 迁移', content: '对比两个框架的路由差异...', author: '张三', date: '2024-02-10', tags: ['Vue', 'React'] },
]

// ========== 页面组件 ==========
function BlogLayout() {
  return (
    <div>
      <header style={headerStyle}>
        <h4 style={{ margin: 0 }}>Mini Blog</h4>
        <nav style={{ display: 'flex', gap: 12 }}>
          <NavLink to="/" end style={({ isActive }) => isActive ? activeNavStyle : navItemStyle}>
            首页
          </NavLink>
          <NavLink to="/posts" style={({ isActive }) => isActive ? activeNavStyle : navItemStyle}>
            文章
          </NavLink>
          <NavLink to="/about" style={({ isActive }) => isActive ? activeNavStyle : navItemStyle}>
            关于
          </NavLink>
        </nav>
      </header>
      <main style={mainStyle}>
        <Outlet />
      </main>
    </div>
  )
}

function HomePage() {
  return (
    <div>
      <h4>欢迎来到 Mini Blog</h4>
      <p>这是一个用 React Router 构建的迷你博客应用。</p>
      <h5>最新文章</h5>
      {posts.slice(0, 2).map(post => (
        <div key={post.id} style={cardStyle}>
          <Link to={`/posts/${post.id}`} style={{ color: '#1890ff', textDecoration: 'none', fontWeight: 'bold' }}>
            {post.title}
          </Link>
          <p style={{ margin: '4px 0 0', fontSize: 12, color: '#999' }}>
            {post.author} · {post.date}
          </p>
        </div>
      ))}
      <Link to="/posts" style={linkBtnStyle}>查看全部文章 &rarr;</Link>
    </div>
  )
}

function PostList() {
  return (
    <div>
      <h4>全部文章（{posts.length} 篇）</h4>
      {posts.map(post => (
        <div key={post.id} style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Link to={`/posts/${post.id}`} style={{ color: '#1890ff', textDecoration: 'none', fontWeight: 'bold' }}>
              {post.title}
            </Link>
            <span style={{ fontSize: 12, color: '#999' }}>{post.date}</span>
          </div>
          <p style={{ margin: '4px 0', fontSize: 13, color: '#666' }}>
            {post.content.slice(0, 30)}...
          </p>
          <div style={{ display: 'flex', gap: 4 }}>
            {post.tags.map(tag => (
              <span key={tag} style={tagStyle}>{tag}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function PostDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const post = posts.find(p => p.id === Number(id))

  if (!post) {
    return (
      <div style={{ textAlign: 'center', padding: 24 }}>
        <h4>文章不存在</h4>
        <button onClick={() => navigate('/posts')} style={btnStyle}>返回文章列表</button>
      </div>
    )
  }

  return (
    <div>
      <button onClick={() => navigate('/posts')} style={{ ...btnStyle, marginBottom: 12 }}>
        &larr; 返回列表
      </button>
      <h4 style={{ margin: '0 0 8px' }}>{post.title}</h4>
      <p style={{ fontSize: 12, color: '#999', margin: '0 0 12px' }}>
        作者：{post.author} · 发布于 {post.date}
      </p>
      <div style={{ display: 'flex', gap: 4, marginBottom: 12 }}>
        {post.tags.map(tag => (
          <span key={tag} style={tagStyle}>{tag}</span>
        ))}
      </div>
      <p style={{ lineHeight: 1.8 }}>{post.content}</p>
      <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
        {post.id > 1 && (
          <button onClick={() => navigate(`/posts/${post.id - 1}`)} style={btnStyle}>
            &larr; 上一篇
          </button>
        )}
        {post.id < posts.length && (
          <button onClick={() => navigate(`/posts/${post.id + 1}`)} style={btnStyle}>
            下一篇 &rarr;
          </button>
        )}
      </div>
    </div>
  )
}

function AboutPage() {
  return (
    <div>
      <h4>关于 Mini Blog</h4>
      <p>这个 demo 演示了 React Router 的综合运用：</p>
      <ul style={{ lineHeight: 2 }}>
        <li>嵌套路由（BlogLayout + Outlet）实现共享导航</li>
        <li>动态路由（/posts/:id）展示文章详情</li>
        <li>useParams 获取文章 ID</li>
        <li>useNavigate 实现上一篇/下一篇切换</li>
        <li>NavLink 高亮当前导航项</li>
      </ul>
    </div>
  )
}

// ========== 主组件 ==========
function RouterPractice() {
  const [key, setKey] = useState(0)

  return (
    <div>
      <h3>综合练习：Mini Blog 应用</h3>
      <p style={tipStyle}>完整的博客路由：首页、文章列表、文章详情、关于页</p>

      <div style={{ border: '2px solid #f0f0f0', borderRadius: 8, overflow: 'hidden' }}>
        <MemoryRouter key={key}>
          <Routes>
            <Route path="/" element={<BlogLayout />}>
              <Route index element={<HomePage />} />
              <Route path="posts" element={<PostList />} />
              <Route path="posts/:id" element={<PostDetail />} />
              <Route path="about" element={<AboutPage />} />
            </Route>
          </Routes>
        </MemoryRouter>
      </div>
      <button onClick={() => setKey(k => k + 1)} style={{ ...btnStyle, marginTop: 8 }}>
        重置路由状态
      </button>

      <h3 style={{ marginTop: 24 }}>本 Demo 用到的 Router API 总结</h3>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>API</th>
            <th style={thStyle}>用途</th>
            <th style={thStyle}>本 Demo 使用场景</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={tdStyle}>MemoryRouter</td>
            <td style={tdStyle}>内存路由（不操作浏览器 URL）</td>
            <td style={tdStyle}>Demo 自包含，不影响外层应用</td>
          </tr>
          <tr>
            <td style={tdStyle}>Routes + Route</td>
            <td style={tdStyle}>路由配置与匹配</td>
            <td style={tdStyle}>定义所有页面的路径映射</td>
          </tr>
          <tr>
            <td style={tdStyle}>Outlet</td>
            <td style={tdStyle}>嵌套路由子路由出口</td>
            <td style={tdStyle}>BlogLayout 中渲染子页面</td>
          </tr>
          <tr>
            <td style={tdStyle}>NavLink</td>
            <td style={tdStyle}>带激活状态的导航链接</td>
            <td style={tdStyle}>顶部导航高亮当前页</td>
          </tr>
          <tr>
            <td style={tdStyle}>Link</td>
            <td style={tdStyle}>声明式导航</td>
            <td style={tdStyle}>文章标题点击跳转详情</td>
          </tr>
          <tr>
            <td style={tdStyle}>useParams</td>
            <td style={tdStyle}>获取动态路由参数</td>
            <td style={tdStyle}>PostDetail 中取文章 ID</td>
          </tr>
          <tr>
            <td style={tdStyle}>useNavigate</td>
            <td style={tdStyle}>编程式导航</td>
            <td style={tdStyle}>上一篇/下一篇、返回列表</td>
          </tr>
          <tr>
            <td style={tdStyle}>Route index</td>
            <td style={tdStyle}>默认子路由</td>
            <td style={tdStyle}>/ 路径渲染 HomePage</td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

// --- 样式 ---
const headerStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 16px', background: '#001529', color: '#fff' }
const mainStyle = { padding: 16, minHeight: 150 }
const navItemStyle = { color: 'rgba(255,255,255,0.65)', textDecoration: 'none', padding: '4px 8px', borderRadius: 4 }
const activeNavStyle = { color: '#fff', textDecoration: 'none', padding: '4px 8px', borderRadius: 4, background: 'rgba(255,255,255,0.15)' }
const cardStyle = { padding: 12, border: '1px solid #f0f0f0', borderRadius: 4, marginBottom: 8 }
const tagStyle = { fontSize: 11, background: '#f0f5ff', color: '#1890ff', padding: '2px 6px', borderRadius: 3 }
const linkBtnStyle = { display: 'inline-block', marginTop: 8, color: '#1890ff', textDecoration: 'none', fontSize: 13 }
const btnStyle = { padding: '4px 12px', cursor: 'pointer', background: '#1890ff', color: '#fff', border: 'none', borderRadius: 4, fontSize: 13 }
const tipStyle = { color: '#999', fontSize: 12 }
const tableStyle = { borderCollapse: 'collapse', fontSize: 13, width: '100%' }
const thStyle = { border: '1px solid #ccc', padding: '4px 10px', background: '#fafafa', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 10px' }

const code = `// React Router 综合练习：迷你博客应用
import { useState } from 'react'
import {
  MemoryRouter, Routes, Route, NavLink, Link,
  useParams, useNavigate, Outlet
} from 'react-router-dom'

// ========== 模拟数据 ==========
const posts = [
  { id: 1, title: 'React Router 入门', content: '学习如何在 React 中实现路由...', author: '张三', date: '2024-01-15', tags: ['React', 'Router'] },
  { id: 2, title: 'useParams 的妙用', content: '动态路由参数让页面更灵活...', author: '李四', date: '2024-01-20', tags: ['Hooks', 'Router'] },
  { id: 3, title: '嵌套路由实战', content: '复杂页面布局离不开嵌套路由...', author: '王五', date: '2024-02-01', tags: ['Router', '实战'] },
  { id: 4, title: '从 Vue Router 迁移', content: '对比两个框架的路由差异...', author: '张三', date: '2024-02-10', tags: ['Vue', 'React'] },
]

// ========== 页面组件 ==========
function BlogLayout() {
  return (
    <div>
      <header style={headerStyle}>
        <h4 style={{ margin: 0 }}>Mini Blog</h4>
        <nav>
          <NavLink to="/" end style={({ isActive }) => isActive ? activeNavStyle : navItemStyle}>
            首页
          </NavLink>
          <NavLink to="/posts" style={({ isActive }) => isActive ? activeNavStyle : navItemStyle}>
            文章
          </NavLink>
          <NavLink to="/about" style={({ isActive }) => isActive ? activeNavStyle : navItemStyle}>
            关于
          </NavLink>
        </nav>
      </header>
      <main style={mainStyle}>
        {/* Outlet 渲染子路由 */}
        <Outlet />
      </main>
    </div>
  )
}

function HomePage() {
  return (
    <div>
      <h4>欢迎来到 Mini Blog</h4>
      <p>最新文章：</p>
      {posts.slice(0, 2).map(post => (
        <div key={post.id} style={cardStyle}>
          <Link to={\`/posts/\${post.id}\`}>{post.title}</Link>
          <p>{post.author} · {post.date}</p>
        </div>
      ))}
      <Link to="/posts">查看全部文章</Link>
    </div>
  )
}

function PostList() {
  return (
    <div>
      <h4>全部文章</h4>
      {posts.map(post => (
        <div key={post.id} style={cardStyle}>
          <Link to={\`/posts/\${post.id}\`}>{post.title}</Link>
          <p>{post.content.slice(0, 30)}...</p>
        </div>
      ))}
    </div>
  )
}

function PostDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const post = posts.find(p => p.id === Number(id))

  if (!post) return <div><h4>文章不存在</h4></div>

  return (
    <div>
      <button onClick={() => navigate('/posts')}>返回列表</button>
      <h4>{post.title}</h4>
      <p>{post.author} · {post.date}</p>
      <p>{post.content}</p>
      <div>
        {post.id > 1 && (
          <button onClick={() => navigate(\`/posts/\${post.id - 1}\`)}>上一篇</button>
        )}
        {post.id < posts.length && (
          <button onClick={() => navigate(\`/posts/\${post.id + 1}\`)}>下一篇</button>
        )}
      </div>
    </div>
  )
}

function AboutPage() {
  return (
    <div>
      <h4>关于 Mini Blog</h4>
      <p>React Router 综合运用 Demo</p>
    </div>
  )
}

// ========== 路由配置 ==========
function RouterPractice() {
  const [key, setKey] = useState(0)
  return (
    <div>
      <MemoryRouter key={key}>
        <Routes>
          <Route path="/" element={<BlogLayout />}>
            <Route index element={<HomePage />} />
            <Route path="posts" element={<PostList />} />
            <Route path="posts/:id" element={<PostDetail />} />
            <Route path="about" element={<AboutPage />} />
          </Route>
        </Routes>
      </MemoryRouter>
      <button onClick={() => setKey(k => k + 1)}>重置路由状态</button>
    </div>
  )
}

// 学习笔记：
// 本 Demo 综合运用了 React Router 的核心功能：
// 1. 嵌套路由 — BlogLayout 作为父路由，所有页面共享顶部导航
// 2. 动态路由 — /posts/:id 配合 useParams() 获取文章 ID
// 3. 编程式导航 — useNavigate() 实现上一篇/下一篇
// 4. NavLink — 导航高亮当前页面，end 属性控制精确匹配
// 5. Route index — 默认子路由，访问 / 时渲染首页
//
// 项目实战建议：
// - 真实项目用 BrowserRouter（操作浏览器 URL）
// - 大型应用可用 lazy() + Suspense 实现路由级代码分割
// - 需要路由守卫（鉴权）时，可封装 ProtectedRoute 组件包裹 <Outlet />
// - Vue 的 beforeEach 全局守卫 → React 中用 loader 或在 Layout 组件中判断`

export { RouterPractice, code }

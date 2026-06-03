// React Router 基础：路由导航与页面切换（类比 Vue Router）
import { useState } from 'react'
import { MemoryRouter, Routes, Route, Link, NavLink, useNavigate } from 'react-router-dom'

// --- 页面组件 ---
function HomePage() {
  const navigate = useNavigate()
  return (
    <div style={pageStyle}>
      <h4>首页</h4>
      <p>欢迎来到 React Router 学习 Demo！</p>
      <p style={tipStyle}>
        useNavigate() 编程式导航（类比 Vue 的 this.$router.push）
      </p>
      <button onClick={() => navigate('/about')} style={btnStyle}>
        编程式跳转到「关于」
      </button>
      <button onClick={() => navigate(-1)} style={{ ...btnStyle, marginLeft: 8 }}>
        后退（navigate(-1)）
      </button>
    </div>
  )
}

function AboutPage() {
  return (
    <div style={pageStyle}>
      <h4>关于页</h4>
      <p>这是关于页面，通过路由导航到达。</p>
    </div>
  )
}

function ContactPage() {
  const navigate = useNavigate()
  return (
    <div style={pageStyle}>
      <h4>联系我们</h4>
      <p>Email: demo@react-router.com</p>
      <button onClick={() => navigate('/', { replace: true })} style={btnStyle}>
        replace 方式回首页（不留历史记录）
      </button>
    </div>
  )
}

// --- 导航布局 ---
function AppLayout() {
  return (
    <div>
      {/* Link 组件：声明式导航（类比 Vue 的 <router-link>） */}
      <nav style={navStyle}>
        {/* NavLink 比 Link 多一个 active 状态的样式能力 */}
        <NavLink to="/" style={({ isActive }) => isActive ? activeLinkStyle : linkStyle}>
          首页
        </NavLink>
        <NavLink to="/about" style={({ isActive }) => isActive ? activeLinkStyle : linkStyle}>
          关于
        </NavLink>
        <NavLink to="/contact" style={({ isActive }) => isActive ? activeLinkStyle : linkStyle}>
          联系
        </NavLink>
      </nav>

      {/* Routes + Route：路由出口（类比 Vue 的 <router-view>） */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </div>
  )
}

// --- 主组件：用 MemoryRouter 包裹使 demo 自包含 ---
function RouterBasic() {
  const [key, setKey] = useState(0)

  return (
    <div>
      <h3>1. Link / NavLink 声明式导航</h3>
      <p style={tipStyle}>
        Link 就是 a 标签的替代，NavLink 能感知当前激活状态加样式
      </p>

      {/* key 变化会重建 MemoryRouter，相当于重置路由状态 */}
      <MemoryRouter key={key}>
        <AppLayout />
      </MemoryRouter>
      <button onClick={() => setKey(k => k + 1)} style={{ ...btnStyle, marginTop: 8 }}>
        重置路由状态
      </button>

      <h3 style={{ marginTop: 24 }}>2. 核心概念对比</h3>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Vue Router</th>
            <th style={thStyle}>React Router</th>
            <th style={thStyle}>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={tdStyle}>&lt;router-link to="/about"&gt;</td>
            <td style={tdStyle}>&lt;Link to="/about"&gt;</td>
            <td style={tdStyle}>声明式导航</td>
          </tr>
          <tr>
            <td style={tdStyle}>&lt;router-link&gt; active-class</td>
            <td style={tdStyle}>&lt;NavLink&gt; isActive</td>
            <td style={tdStyle}>激活状态样式</td>
          </tr>
          <tr>
            <td style={tdStyle}>&lt;router-view&gt;</td>
            <td style={tdStyle}>&lt;Routes&gt; + &lt;Route&gt;</td>
            <td style={tdStyle}>路由出口</td>
          </tr>
          <tr>
            <td style={tdStyle}>this.$router.push('/x')</td>
            <td style={tdStyle}>navigate('/x')</td>
            <td style={tdStyle}>编程式导航</td>
          </tr>
          <tr>
            <td style={tdStyle}>this.$router.replace('/x')</td>
            <td style={tdStyle}>navigate('/x', {'{ replace: true }'})</td>
            <td style={tdStyle}>替换不留历史</td>
          </tr>
          <tr>
            <td style={tdStyle}>this.$router.go(-1)</td>
            <td style={tdStyle}>navigate(-1)</td>
            <td style={tdStyle}>前进/后退</td>
          </tr>
        </tbody>
      </table>

      <h3 style={{ marginTop: 24 }}>3. 语法速查</h3>
      <pre style={codeBlockStyle}>{`// 1. 引入
import { MemoryRouter, Routes, Route, Link, NavLink, useNavigate } from 'react-router-dom'

// 2. 路由配置（JSX 声明式，类比 Vue 的 routes 数组）
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
</Routes>

// 3. 导航
<Link to="/about">跳转</Link>          // 声明式
<NavLink to="/" style={({ isActive }) => ...}>  // 带激活样式

// 4. 编程式导航（在组件内）
const navigate = useNavigate()
navigate('/about')           // push
navigate('/about', { replace: true })  // replace
navigate(-1)                 // 后退`}</pre>
    </div>
  )
}

// --- 样式 ---
const navStyle = { display: 'flex', gap: 12, padding: '8px 12px', background: '#f5f5f5', borderRadius: 4, marginBottom: 12 }
const linkStyle = { color: '#1890ff', textDecoration: 'none', padding: '4px 8px', borderRadius: 4 }
const activeLinkStyle = { ...linkStyle, background: '#1890ff', color: '#fff' }
const pageStyle = { padding: 12, border: '1px solid #eee', borderRadius: 4, minHeight: 80 }
const tipStyle = { color: '#999', fontSize: 12 }
const btnStyle = { padding: '4px 12px', cursor: 'pointer', background: '#1890ff', color: '#fff', border: 'none', borderRadius: 4 }
const tableStyle = { borderCollapse: 'collapse', fontSize: 13, width: '100%' }
const thStyle = { border: '1px solid #ccc', padding: '4px 10px', background: '#fafafa', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 10px' }
const codeBlockStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 12, overflow: 'auto' }

const code = `// React Router 基础：路由导航与页面切换（类比 Vue Router）
import { useState } from 'react'
import { MemoryRouter, Routes, Route, Link, NavLink, useNavigate } from 'react-router-dom'

// --- 页面组件 ---
function HomePage() {
  const navigate = useNavigate()
  return (
    <div style={pageStyle}>
      <h4>首页</h4>
      <p>欢迎来到 React Router 学习 Demo！</p>
      <button onClick={() => navigate('/about')} style={btnStyle}>
        编程式跳转到「关于」
      </button>
      <button onClick={() => navigate(-1)} style={btnStyle}>
        后退（navigate(-1)）
      </button>
    </div>
  )
}

function AboutPage() {
  return (
    <div style={pageStyle}>
      <h4>关于页</h4>
      <p>这是关于页面，通过路由导航到达。</p>
    </div>
  )
}

function ContactPage() {
  const navigate = useNavigate()
  return (
    <div style={pageStyle}>
      <h4>联系我们</h4>
      <p>Email: demo@react-router.com</p>
      <button onClick={() => navigate('/', { replace: true })} style={btnStyle}>
        replace 方式回首页（不留历史记录）
      </button>
    </div>
  )
}

// --- 导航布局 ---
function AppLayout() {
  return (
    <div>
      {/* NavLink 比 Link 多一个 isActive 判断 */}
      <nav style={navStyle}>
        <NavLink to="/" style={({ isActive }) => isActive ? activeLinkStyle : linkStyle}>
          首页
        </NavLink>
        <NavLink to="/about" style={({ isActive }) => isActive ? activeLinkStyle : linkStyle}>
          关于
        </NavLink>
        <NavLink to="/contact" style={({ isActive }) => isActive ? activeLinkStyle : linkStyle}>
          联系
        </NavLink>
      </nav>

      {/* Routes 是路由出口，类比 Vue 的 <router-view> */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </div>
  )
}

// --- 主组件：MemoryRouter 包裹，demo 自包含不影响外层 ---
function RouterBasic() {
  const [key, setKey] = useState(0)
  return (
    <div>
      <MemoryRouter key={key}>
        <AppLayout />
      </MemoryRouter>
      <button onClick={() => setKey(k => k + 1)}>重置路由状态</button>
    </div>
  )
}

// 学习笔记：
// 1. React Router 没有全局 router 实例，路由能力通过 Hooks 获取（useNavigate 等）
// 2. <Routes> 相当于 Vue 的 <router-view>，<Route> 相当于 routes 数组中的每条配置
// 3. <Link> 防止页面刷新（SPA），<NavLink> 额外提供 isActive 属性
// 4. useNavigate() 返回一个函数，调用它等同于 Vue 的 this.$router.push/replace/go
// 5. MemoryRouter 适合测试和嵌入场景，不操作浏览器 URL
//
// Vue Router 对比：
// new VueRouter({ routes: [...] })  →  <Routes><Route .../></Routes>（JSX 声明式）
// <router-link to="/x">            →  <Link to="/x"> 或 <NavLink to="/x">
// <router-view>                     →  <Routes>...</Routes>
// this.$router.push('/x')           →  navigate('/x')
// this.$router.replace('/x')        →  navigate('/x', { replace: true })
// this.$router.go(-1)               →  navigate(-1)`

export { RouterBasic, code }

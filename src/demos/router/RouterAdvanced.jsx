// React Router 进阶：动态路由、嵌套路由、重定向、404
import { useState } from 'react'
import {
  MemoryRouter, Routes, Route, Link, NavLink,
  useParams, useSearchParams, useNavigate,
  Outlet, Navigate
} from 'react-router-dom'

// ========== 1. 动态路由参数 useParams ==========
function UserList() {
  const users = [
    { id: 1, name: '张三' },
    { id: 2, name: '李四' },
    { id: 3, name: '王五' },
  ]
  return (
    <div style={pageStyle}>
      <h4>用户列表</h4>
      <p style={tipStyle}>点击用户名跳转到动态路由 /user/:id</p>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {users.map(u => (
          <li key={u.id} style={{ marginBottom: 4 }}>
            <Link to={`/user/${u.id}`} style={linkStyle}>
              {u.name}（ID: {u.id}）
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function UserDetail() {
  // useParams() 获取动态路由参数（类比 Vue 的 this.$route.params）
  const { id } = useParams()
  const navigate = useNavigate()
  const userMap = { '1': '张三', '2': '李四', '3': '王五' }

  return (
    <div style={pageStyle}>
      <h4>用户详情</h4>
      <p>用户 ID：<strong>{id}</strong></p>
      <p>用户名：<strong>{userMap[id] || '未知用户'}</strong></p>
      <p style={tipStyle}>useParams() 从 URL 中取出 :id 参数</p>
      <button onClick={() => navigate(-1)} style={btnStyle}>返回列表</button>
    </div>
  )
}

// ========== 2. 查询参数 useSearchParams ==========
function SearchPage() {
  // useSearchParams 类比 Vue 的 this.$route.query
  const [searchParams, setSearchParams] = useSearchParams()
  const keyword = searchParams.get('q') || ''
  const page = searchParams.get('page') || '1'

  return (
    <div style={pageStyle}>
      <h4>搜索页（useSearchParams）</h4>
      <p style={tipStyle}>
        类比 Vue 的 this.$route.query，用于读写 URL 查询参数
      </p>
      <div style={{ marginBottom: 8 }}>
        <input
          value={keyword}
          onChange={(e) => setSearchParams({ q: e.target.value, page })}
          placeholder="输入关键词..."
          style={inputStyle}
        />
      </div>
      <p>当前参数：q="{keyword}", page={page}</p>
      <div style={{ display: 'flex', gap: 4 }}>
        {[1, 2, 3].map(p => (
          <button
            key={p}
            onClick={() => setSearchParams({ q: keyword, page: String(p) })}
            style={{ ...btnStyle, background: String(p) === page ? '#1890ff' : '#ccc' }}
          >
            第 {p} 页
          </button>
        ))}
      </div>
    </div>
  )
}

// ========== 3. 嵌套路由 + Outlet ==========
function DashboardLayout() {
  return (
    <div style={pageStyle}>
      <h4>仪表盘（嵌套路由父组件）</h4>
      <nav style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <NavLink to="/dashboard" end style={({ isActive }) => isActive ? activeTabStyle : tabStyle}>
          概览
        </NavLink>
        <NavLink to="/dashboard/settings" style={({ isActive }) => isActive ? activeTabStyle : tabStyle}>
          设置
        </NavLink>
        <NavLink to="/dashboard/profile" style={({ isActive }) => isActive ? activeTabStyle : tabStyle}>
          个人信息
        </NavLink>
      </nav>
      {/* Outlet 渲染子路由（类比 Vue 嵌套 <router-view>） */}
      <div style={{ padding: 8, border: '1px dashed #d9d9d9', borderRadius: 4 }}>
        <Outlet />
      </div>
    </div>
  )
}

function DashboardHome() {
  return <p>仪表盘概览：今日活跃用户 128 人</p>
}

function DashboardSettings() {
  return <p>系统设置页面内容...</p>
}

function DashboardProfile() {
  return <p>个人信息：React 学习者</p>
}

// ========== 4. 404 页面 ==========
function NotFound() {
  const navigate = useNavigate()
  return (
    <div style={{ ...pageStyle, textAlign: 'center' }}>
      <h4 style={{ fontSize: 48, margin: '8px 0', color: '#ccc' }}>404</h4>
      <p>页面未找到</p>
      <button onClick={() => navigate('/')} style={btnStyle}>回到首页</button>
    </div>
  )
}

// ========== 主路由布局 ==========
function MainNav() {
  return (
    <div>
      <nav style={navStyle}>
        <NavLink to="/" end style={({ isActive }) => isActive ? activeNavStyle : navLinkStyle}>
          用户列表
        </NavLink>
        <NavLink to="/search" style={({ isActive }) => isActive ? activeNavStyle : navLinkStyle}>
          搜索
        </NavLink>
        <NavLink to="/dashboard" style={({ isActive }) => isActive ? activeNavStyle : navLinkStyle}>
          仪表盘
        </NavLink>
        <NavLink to="/old-page" style={({ isActive }) => isActive ? activeNavStyle : navLinkStyle}>
          旧页面(重定向)
        </NavLink>
        <NavLink to="/xyz" style={({ isActive }) => isActive ? activeNavStyle : navLinkStyle}>
          不存在(404)
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/user/:id" element={<UserDetail />} />
        <Route path="/search" element={<SearchPage />} />

        {/* 嵌套路由：父 Route 包含子 Route */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="settings" element={<DashboardSettings />} />
          <Route path="profile" element={<DashboardProfile />} />
        </Route>

        {/* Navigate 组件重定向（类比 Vue 的 redirect 配置） */}
        <Route path="/old-page" element={<Navigate to="/dashboard" replace />} />

        {/* path="*" 通配符匹配所有未定义路由 → 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

// --- 主组件 ---
function RouterAdvanced() {
  const [key, setKey] = useState(0)

  return (
    <div>
      <h3>React Router 进阶功能</h3>

      <MemoryRouter key={key}>
        <MainNav />
      </MemoryRouter>
      <button onClick={() => setKey(k => k + 1)} style={{ ...btnStyle, marginTop: 8 }}>
        重置路由状态
      </button>

      <h3 style={{ marginTop: 24 }}>核心 API 对比表</h3>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>功能</th>
            <th style={thStyle}>Vue Router</th>
            <th style={thStyle}>React Router</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={tdStyle}>动态参数</td>
            <td style={tdStyle}>this.$route.params.id</td>
            <td style={tdStyle}>useParams().id</td>
          </tr>
          <tr>
            <td style={tdStyle}>查询参数</td>
            <td style={tdStyle}>this.$route.query.q</td>
            <td style={tdStyle}>useSearchParams().get('q')</td>
          </tr>
          <tr>
            <td style={tdStyle}>嵌套路由出口</td>
            <td style={tdStyle}>子 &lt;router-view&gt;</td>
            <td style={tdStyle}>&lt;Outlet /&gt;</td>
          </tr>
          <tr>
            <td style={tdStyle}>重定向</td>
            <td style={tdStyle}>redirect: '/new'</td>
            <td style={tdStyle}>&lt;Navigate to="/new" /&gt;</td>
          </tr>
          <tr>
            <td style={tdStyle}>404 兜底</td>
            <td style={tdStyle}>path: '*'</td>
            <td style={tdStyle}>path="*"（放最后）</td>
          </tr>
          <tr>
            <td style={tdStyle}>嵌套路由配置</td>
            <td style={tdStyle}>children: [...]</td>
            <td style={tdStyle}>&lt;Route&gt; 嵌套 &lt;Route&gt;</td>
          </tr>
        </tbody>
      </table>

      <h3 style={{ marginTop: 24 }}>语法速查</h3>
      <pre style={codeBlockStyle}>{`// 1. 动态路由
<Route path="/user/:id" element={<UserDetail />} />
// 组件内取参数：
const { id } = useParams()

// 2. 查询参数
const [searchParams, setSearchParams] = useSearchParams()
searchParams.get('q')           // 读取 ?q=xxx
setSearchParams({ q: 'hello' }) // 设置参数

// 3. 嵌套路由
<Route path="/dashboard" element={<Layout />}>
  <Route index element={<Home />} />       {/* 默认子路由 */}
  <Route path="settings" element={<Settings />} />
</Route>
// Layout 组件内用 <Outlet /> 渲染子路由

// 4. 重定向
<Route path="/old" element={<Navigate to="/new" replace />} />

// 5. 404
<Route path="*" element={<NotFound />} />`}</pre>
    </div>
  )
}

// --- 样式 ---
const pageStyle = { padding: 12, border: '1px solid #eee', borderRadius: 4, minHeight: 80 }
const tipStyle = { color: '#999', fontSize: 12 }
const linkStyle = { color: '#1890ff', textDecoration: 'none' }
const btnStyle = { padding: '4px 12px', cursor: 'pointer', background: '#1890ff', color: '#fff', border: 'none', borderRadius: 4 }
const inputStyle = { padding: '4px 8px', fontSize: 14, border: '1px solid #d9d9d9', borderRadius: 4 }
const navStyle = { display: 'flex', gap: 8, padding: '8px 12px', background: '#f5f5f5', borderRadius: 4, marginBottom: 12, flexWrap: 'wrap' }
const navLinkStyle = { color: '#1890ff', textDecoration: 'none', padding: '4px 8px', borderRadius: 4, fontSize: 13 }
const activeNavStyle = { ...navLinkStyle, background: '#1890ff', color: '#fff' }
const tabStyle = { padding: '4px 10px', background: '#f0f0f0', borderRadius: 4, textDecoration: 'none', color: '#333', fontSize: 13 }
const activeTabStyle = { ...tabStyle, background: '#1890ff', color: '#fff' }
const tableStyle = { borderCollapse: 'collapse', fontSize: 13, width: '100%' }
const thStyle = { border: '1px solid #ccc', padding: '4px 10px', background: '#fafafa', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 10px' }
const codeBlockStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 12, overflow: 'auto' }

const code = `// React Router 进阶：动态路由、嵌套路由、重定向、404
import { useState } from 'react'
import {
  MemoryRouter, Routes, Route, Link, NavLink,
  useParams, useSearchParams, useNavigate,
  Outlet, Navigate
} from 'react-router-dom'

// ========== 1. 动态路由参数 useParams ==========
function UserList() {
  const users = [
    { id: 1, name: '张三' },
    { id: 2, name: '李四' },
    { id: 3, name: '王五' },
  ]
  return (
    <div style={pageStyle}>
      <h4>用户列表</h4>
      <ul>
        {users.map(u => (
          <li key={u.id}>
            <Link to={\`/user/\${u.id}\`}>{u.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function UserDetail() {
  // useParams() 获取动态路由参数（类比 Vue 的 this.$route.params）
  const { id } = useParams()
  return (
    <div style={pageStyle}>
      <h4>用户详情</h4>
      <p>用户 ID：{id}</p>
    </div>
  )
}

// ========== 2. 查询参数 useSearchParams ==========
function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const keyword = searchParams.get('q') || ''
  return (
    <div style={pageStyle}>
      <h4>搜索页</h4>
      <input
        value={keyword}
        onChange={(e) => setSearchParams({ q: e.target.value })}
        placeholder="输入关键词..."
      />
      <p>当前搜索：{keyword}</p>
    </div>
  )
}

// ========== 3. 嵌套路由 + Outlet ==========
function DashboardLayout() {
  return (
    <div style={pageStyle}>
      <h4>仪表盘</h4>
      <nav>
        <NavLink to="/dashboard" end>概览</NavLink>
        <NavLink to="/dashboard/settings">设置</NavLink>
      </nav>
      {/* Outlet 渲染子路由（类比 Vue 嵌套 <router-view>） */}
      <Outlet />
    </div>
  )
}

function DashboardHome() {
  return <p>仪表盘概览</p>
}

function DashboardSettings() {
  return <p>系统设置</p>
}

// ========== 4. 404 页面 ==========
function NotFound() {
  return <div style={pageStyle}><h4>404</h4><p>页面未找到</p></div>
}

// ========== 路由配置 ==========
function MainNav() {
  return (
    <div>
      <nav style={navStyle}>
        <NavLink to="/">用户列表</NavLink>
        <NavLink to="/search">搜索</NavLink>
        <NavLink to="/dashboard">仪表盘</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<UserList />} />
        <Route path="/user/:id" element={<UserDetail />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="settings" element={<DashboardSettings />} />
        </Route>
        {/* 重定向 */}
        <Route path="/old-page" element={<Navigate to="/dashboard" replace />} />
        {/* 404 兜底 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

function RouterAdvanced() {
  const [key, setKey] = useState(0)
  return (
    <div>
      <MemoryRouter key={key}>
        <MainNav />
      </MemoryRouter>
      <button onClick={() => setKey(k => k + 1)}>重置路由状态</button>
    </div>
  )
}

// 学习笔记：
// 1. useParams() — 获取 URL 动态参数（:id），类比 Vue 的 this.$route.params
// 2. useSearchParams() — 读写查询参数（?q=xxx），类比 Vue 的 this.$route.query
// 3. <Outlet /> — 嵌套路由的子路由出口，类比 Vue 嵌套页面中的 <router-view>
// 4. <Navigate to="/x" replace /> — 声明式重定向组件，类比 Vue 路由配置中的 redirect
// 5. path="*" — 通配符路由，兜底所有未匹配路径，用于 404 页面
// 6. <Route index> — 默认子路由，当父路径精确匹配时渲染
// 7. NavLink 的 end 属性 — 精确匹配（不让 / 始终高亮）
//
// Vue Router 嵌套路由对比：
// Vue:   { path: '/dashboard', component: Layout, children: [{ path: '', component: Home }] }
// React: <Route path="/dashboard" element={<Layout />}><Route index element={<Home />} /></Route>`

export { RouterAdvanced, code }

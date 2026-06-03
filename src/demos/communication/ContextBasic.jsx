// Context 跨层级通信（类比 Vue 的 provide/inject）
// 解决 props 逐层传递（prop drilling）的问题
import { createContext, useContext, useState } from 'react'

// 第一步：创建 Context（类比 Vue 的 provide 的 key）
const ThemeContext = createContext('light')
const UserContext = createContext(null)

// ===== 示例 1：主题切换 =====
function ThemedButton() {
  // 第三步：子组件用 useContext 读取（类比 Vue 的 inject）
  const theme = useContext(ThemeContext)
  return (
    <button style={{
      background: theme === 'dark' ? '#333' : '#fff',
      color: theme === 'dark' ? '#fff' : '#333',
      border: '1px solid #ccc',
      padding: '6px 16px',
      borderRadius: 4,
    }}>
      当前主题：{theme}
    </button>
  )
}

function Toolbar() {
  return (
    <div style={{ padding: 12, border: '1px dashed #ccc', borderRadius: 4 }}>
      <p style={{ color: '#999', fontSize: 12, margin: '0 0 8px' }}>
        Toolbar 组件（中间层，不需要 theme prop）
      </p>
      <ThemedButton />
    </div>
  )
}

// ===== 示例 2：用户信息跨层传递 =====
function UserAvatar() {
  const user = useContext(UserContext)
  if (!user) return <span>未登录</span>
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={avatarStyle}>{user.name[0]}</div>
      <span>{user.name}</span>
    </div>
  )
}

function NavBar() {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, background: '#f5f5f5', borderRadius: 4 }}>
      <strong>我的应用</strong>
      <UserAvatar />
    </div>
  )
}

function PageContent() {
  const user = useContext(UserContext)
  return (
    <div style={{ padding: 12 }}>
      <p>{user ? `欢迎回来，${user.name}！` : '请登录'}</p>
    </div>
  )
}

// 主 Demo 组件
function ContextBasic() {
  const [theme, setTheme] = useState('light')
  const [user, setUser] = useState({ name: '张三', role: 'admin' })

  return (
    <div>
      <h3>1. 问题：Props 逐层传递（Prop Drilling）</h3>
      <pre style={codeStyle}>{`// 不用 Context 时，要一层层传：
<App>          ← 有 theme 数据
  <Layout>     ← 要传 theme prop（自己不用）
    <Sidebar>  ← 要传 theme prop（自己不用）
      <Button> ← 真正需要 theme 的组件

// 中间层白白接收了不需要的 props！`}</pre>

      <h3>2. 解决方案：Context</h3>

      {/* 第二步：Provider 提供值（类比 Vue 的 provide） */}
      <ThemeContext.Provider value={theme}>
        <div style={{ margin: '12px 0' }}>
          <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            切换主题：{theme}
          </button>
          <div style={{ marginTop: 8 }}>
            <p style={tipStyle}>
              Toolbar → ThemedButton，中间层不需要传 theme prop
            </p>
            <Toolbar />
          </div>
        </div>
      </ThemeContext.Provider>

      <h3>3. 传对象（用户信息）</h3>
      <UserContext.Provider value={user}>
        <NavBar />
        <PageContent />
      </UserContext.Provider>
      <button
        onClick={() => setUser(user ? null : { name: '张三', role: 'admin' })}
        style={{ marginTop: 8 }}
      >
        切换登录状态
      </button>

      <h3>4. 三步走</h3>
      <pre style={codeStyle}>{`// 1. 创建 Context
const ThemeContext = createContext('默认值')

// 2. Provider 包裹（提供数据）
<ThemeContext.Provider value={theme}>
  <子组件树 />
</ThemeContext.Provider>

// 3. 子组件用 useContext 读取
function DeepChild() {
  const theme = useContext(ThemeContext)
  return <p>{theme}</p>
}`}</pre>

      <h3>5. Vue 对比</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            <th style={thStyle}>Vue 2/3</th>
            <th style={thStyle}>React</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>provide: {'{ theme: this.theme }'}</td><td style={tdStyle}>{'<ThemeContext.Provider value={theme}>'}</td></tr>
          <tr><td style={tdStyle}>inject: ['theme']</td><td style={tdStyle}>const theme = useContext(ThemeContext)</td></tr>
          <tr><td style={tdStyle}>自动响应式</td><td style={tdStyle}>Provider 的 value 变了，消费者自动重渲染</td></tr>
        </tbody>
      </table>

      <h3>6. 什么时候用 Context？</h3>
      <ul style={{ fontSize: 13, color: '#666' }}>
        <li>主题色、语言设置（全局配置）</li>
        <li>当前登录用户信息</li>
        <li>超过 2-3 层的 props 传递</li>
      </ul>
      <p style={warnStyle}>
        不要滥用！只传 1-2 层的 props 直接传就行，别为了"看起来高级"而用 Context。<br />
        Context 让数据流变隐式，调试时更难追踪。
      </p>
    </div>
  )
}

const avatarStyle = { width: 32, height: 32, borderRadius: '50%', background: '#1890ff', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }
const tipStyle = { color: '#999', fontSize: 12 }
const warnStyle = { color: '#d4380d', fontSize: 13, background: '#fff2e8', padding: 8, borderRadius: 4 }
const codeStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 13 }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// Context 跨层级通信（类比 Vue 的 provide/inject）
import { createContext, useContext, useState } from 'react'

// 第一步：创建 Context
const ThemeContext = createContext('light')
const UserContext = createContext(null)

// 深层子组件：用 useContext 读取
function ThemedButton() {
  const theme = useContext(ThemeContext)
  return (
    <button style={{
      background: theme === 'dark' ? '#333' : '#fff',
      color: theme === 'dark' ? '#fff' : '#333',
    }}>
      当前主题：{theme}
    </button>
  )
}

// 中间层：不需要接收 theme prop
function Toolbar() {
  return (
    <div>
      <ThemedButton />
    </div>
  )
}

function UserAvatar() {
  const user = useContext(UserContext)
  return <span>{user ? user.name : '未登录'}</span>
}

// 顶层：Provider 提供值
function ContextBasic() {
  const [theme, setTheme] = useState('light')
  const [user, setUser] = useState({ name: '张三' })

  return (
    <div>
      {/* 第二步：Provider 包裹子组件树 */}
      <ThemeContext.Provider value={theme}>
        <Toolbar />  {/* 中间层不用传 props */}
      </ThemeContext.Provider>

      <UserContext.Provider value={user}>
        <UserAvatar />
      </UserContext.Provider>
    </div>
  )
}

// 三步走：
// 1. createContext(默认值)  ← 创建
// 2. <Ctx.Provider value={}>  ← 提供
// 3. useContext(Ctx)          ← 消费
//
// Vue 对比：
// provide → <Context.Provider value={}>
// inject  → useContext(Context)
//
// 使用时机：主题/语言/用户信息等全局数据
// 不要滥用：1-2 层直接传 props 更清晰`

export { ContextBasic, code }

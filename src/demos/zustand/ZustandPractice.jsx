// Zustand 综合实践：主题 + 认证 + 通知系统
// 多 Store 协作 + 中间件（persist, devtools）+ 选择器优化
import { useState, useEffect } from 'react'

function ZustandPractice() {
  // 模拟 Theme Store
  const [theme, setTheme] = useState('light')
  // 模拟 Auth Store
  const [user, setUser] = useState(null)
  const [loginInput, setLoginInput] = useState('')
  // 模拟 Notification Store
  const [notifications, setNotifications] = useState([])
  const [nextId, setNextId] = useState(1)

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light')

  const login = () => {
    if (loginInput.trim()) {
      setUser({ name: loginInput, role: 'admin' })
      addNotification(`${loginInput} 登录成功`, 'success')
      setLoginInput('')
    }
  }

  const logout = () => {
    addNotification(`${user?.name} 已退出`, 'info')
    setUser(null)
  }

  const addNotification = (message, type = 'info') => {
    const id = nextId
    setNextId(n => n + 1)
    setNotifications(prev => [...prev, { id, message, type, time: Date.now() }])
  }

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  // 自动清除 3 秒前的通知
  useEffect(() => {
    const timer = setInterval(() => {
      setNotifications(prev =>
        prev.filter(n => Date.now() - n.time < 5000)
      )
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const isDark = theme === 'dark'
  const containerStyle = {
    ...demoBox,
    background: isDark ? '#1a1a2e' : '#f0f7ff',
    color: isDark ? '#eee' : '#333',
  }

  return (
    <div>
      <h3>1. 综合实践：多 Store 协作</h3>
      <p style={tipStyle}>
        实际项目中，经常需要多个 store 互相配合。这里用 useState 模拟三个 Zustand store 的协作效果。
      </p>

      <div style={containerStyle}>
        <h4>主题控制（ThemeStore）</h4>
        <p>当前主题：<strong>{theme}</strong></p>
        <button style={btnStyle} onClick={toggleTheme}>切换主题</button>

        <h4 style={{ marginTop: 16 }}>用户认证（AuthStore）</h4>
        {user ? (
          <div>
            <p>已登录：{user.name}（{user.role}）</p>
            <button style={btnStyle} onClick={logout}>退出</button>
          </div>
        ) : (
          <div>
            <input
              style={inputStyle}
              value={loginInput}
              onChange={e => setLoginInput(e.target.value)}
              placeholder="输入用户名"
              onKeyDown={e => e.key === 'Enter' && login()}
            />
            <button style={{ ...btnStyle, marginLeft: 8 }} onClick={login}>登录</button>
          </div>
        )}

        <h4 style={{ marginTop: 16 }}>通知列表（NotificationStore）</h4>
        <button style={btnStyle} onClick={() => addNotification('测试通知', 'info')}>
          添加通知
        </button>
        {notifications.length === 0 && <p style={tipStyle}>暂无通知（5秒后自动消失）</p>}
        {notifications.map(n => (
          <div key={n.id} style={{ ...notifStyle, borderLeftColor: n.type === 'success' ? '#4caf50' : '#2196f3' }}>
            <span>{n.message}</span>
            <button style={closeBtnStyle} onClick={() => removeNotification(n.id)}>x</button>
          </div>
        ))}
      </div>

      <h3>2. Zustand Store 定义（对应上面的模拟）</h3>
      <pre style={codeStyle}>{`// stores/useThemeStore.js
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useThemeStore = create(
  persist(
    (set) => ({
      theme: 'light',
      toggleTheme: () => set((s) => ({
        theme: s.theme === 'light' ? 'dark' : 'light'
      })),
    }),
    { name: 'theme-storage' } // localStorage key
  )
)

// stores/useAuthStore.js
const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      login: (name, role) => set({ user: { name, role } }),
      logout: () => set({ user: null }),
    }),
    { name: 'auth-storage' }
  )
)

// stores/useNotificationStore.js
const useNotificationStore = create((set) => ({
  notifications: [],
  nextId: 1,
  add: (message, type = 'info') => set((s) => ({
    notifications: [...s.notifications, {
      id: s.nextId, message, type, time: Date.now()
    }],
    nextId: s.nextId + 1,
  })),
  remove: (id) => set((s) => ({
    notifications: s.notifications.filter(n => n.id !== id)
  })),
  clearOld: () => set((s) => ({
    notifications: s.notifications.filter(
      n => Date.now() - n.time < 5000
    )
  })),
}))`}</pre>

      <h3>3. 中间件：persist（本地存储）</h3>
      <pre style={codeStyle}>{`import { create } from 'zustand'
import { persist, devtools } from 'zustand/middleware'

const useStore = create(
  devtools(          // 开启 Redux DevTools 支持
    persist(         // 自动同步到 localStorage
      (set) => ({
        count: 0,
        increment: () => set(
          (s) => ({ count: s.count + 1 }),
          false,
          'increment'  // devtools 中显示的 action 名称
        ),
      }),
      {
        name: 'my-store',        // localStorage key
        partialize: (state) => ({ // 只持久化部分字段
          count: state.count
        }),
      }
    )
  )
)

// persist 选项：
// name: localStorage key（必填）
// partialize: 选择哪些字段需要持久化
// storage: 自定义存储（默认 localStorage）
// version: 版本号（用于数据迁移）`}</pre>

      <h3>4. 选择器（Selector）性能优化</h3>
      <pre style={codeStyle}>{`// 不推荐：订阅整个 store（任何字段变化都会重渲染）
const { count, name, todos } = useStore()

// 推荐：只选择需要的字段
const count = useStore((state) => state.count)

// 选择多个字段：用 shallow 比较
import { shallow } from 'zustand/shallow'

const { count, name } = useStore(
  (state) => ({ count: state.count, name: state.name }),
  shallow  // 浅比较，避免不必要的重渲染
)

// 派生数据（类似 Vue 的 computed）
const totalPrice = useCartStore(
  (state) => state.items.reduce((sum, i) => sum + i.price, 0)
)`}</pre>

      <h3>5. Store 之间互相调用</h3>
      <pre style={codeStyle}>{`// store 之间可以直接调用对方
const useAuthStore = create((set) => ({
  user: null,
  login: (name) => {
    set({ user: { name } })
    // 直接调用另一个 store 的方法！
    useNotificationStore.getState().add(name + ' 已登录', 'success')
  },
}))

// getState() 可以在 store 外部获取当前状态
// 这是 Zustand 独有的能力，Redux 做不到这么简洁`}</pre>

      <h3>6. 何时用 Zustand vs Redux vs Context</h3>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>场景</th>
            <th style={thStyle}>推荐方案</th>
            <th style={thStyle}>原因</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>简单的局部状态</td><td style={tdStyle}>useState</td><td style={tdStyle}>最简单，不需要外部库</td></tr>
          <tr><td style={tdStyle}>跨 2-3 层组件共享</td><td style={tdStyle}>Context</td><td style={tdStyle}>React 原生方案</td></tr>
          <tr><td style={tdStyle}>中小型全局状态</td><td style={tdStyle}>Zustand</td><td style={tdStyle}>极简、高性能、无 Provider</td></tr>
          <tr><td style={tdStyle}>大型复杂应用</td><td style={tdStyle}>Redux Toolkit</td><td style={tdStyle}>成熟生态、DevTools、规范约束</td></tr>
          <tr><td style={tdStyle}>服务端状态（API 缓存）</td><td style={tdStyle}>TanStack Query</td><td style={tdStyle}>专注异步数据，自动缓存/重试</td></tr>
          <tr><td style={tdStyle}>表单状态</td><td style={tdStyle}>React Hook Form</td><td style={tdStyle}>专注表单，高性能</td></tr>
        </tbody>
      </table>
      <p style={tipStyle}>
        经验法则：先用 useState，不够用就 Context，再不够用就 Zustand。Redux 留给大团队大项目。
      </p>
    </div>
  )
}

const tipStyle = { color: '#666', fontSize: 13, lineHeight: 1.6 }
const codeStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 13, overflow: 'auto' }
const demoBox = { padding: 16, borderRadius: 8, marginBottom: 12, border: '1px solid #e0e0e0' }
const btnStyle = { padding: '4px 12px', cursor: 'pointer', borderRadius: 4 }
const inputStyle = { padding: '4px 8px', fontSize: 14, borderRadius: 4, border: '1px solid #ccc' }
const notifStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 10px', margin: '6px 0', background: '#fff', borderLeft: '3px solid #2196f3', borderRadius: 4, fontSize: 13 }
const closeBtnStyle = { background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, color: '#999' }
const tableStyle = { borderCollapse: 'collapse', fontSize: 13, width: '100%' }
const thStyle = { border: '1px solid #ccc', padding: '6px 10px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '6px 10px' }

const code = `// Zustand 综合实践：多 Store + 中间件 + 选择器
import { create } from 'zustand'
import { persist, devtools } from 'zustand/middleware'
import { shallow } from 'zustand/shallow'

// ====== 1. ThemeStore（带 persist 持久化）======
const useThemeStore = create(
  persist(
    (set) => ({
      theme: 'light',
      toggleTheme: () => set((s) => ({
        theme: s.theme === 'light' ? 'dark' : 'light'
      })),
    }),
    { name: 'theme-storage' }
  )
)

// ====== 2. AuthStore（带 persist + devtools）======
const useAuthStore = create(
  devtools(
    persist(
      (set) => ({
        user: null,
        login: (name, role = 'user') => {
          set({ user: { name, role } }, false, 'auth/login')
          // 跨 store 调用
          useNotificationStore.getState().add(name + ' 登录成功', 'success')
        },
        logout: () => {
          const name = useAuthStore.getState().user?.name
          set({ user: null }, false, 'auth/logout')
          useNotificationStore.getState().add(name + ' 已退出', 'info')
        },
      }),
      { name: 'auth-storage' }
    ),
    { name: 'AuthStore' }
  )
)

// ====== 3. NotificationStore ======
const useNotificationStore = create((set) => ({
  notifications: [],
  nextId: 1,
  add: (message, type = 'info') => set((s) => ({
    notifications: [...s.notifications, {
      id: s.nextId, message, type, time: Date.now()
    }],
    nextId: s.nextId + 1,
  })),
  remove: (id) => set((s) => ({
    notifications: s.notifications.filter(n => n.id !== id)
  })),
}))

// ====== 4. 组件中使用选择器 ======
function App() {
  // 只订阅需要的字段
  const theme = useThemeStore((s) => s.theme)
  const toggleTheme = useThemeStore((s) => s.toggleTheme)
  const user = useAuthStore((s) => s.user)

  // shallow 选择多个字段
  const { notifications, remove } = useNotificationStore(
    (s) => ({ notifications: s.notifications, remove: s.remove }),
    shallow
  )

  return (
    <div style={{ background: theme === 'dark' ? '#1a1a2e' : '#fff' }}>
      <button onClick={toggleTheme}>切换主题</button>
      {user ? <p>欢迎 {user.name}</p> : <p>请登录</p>}
      {notifications.map(n => (
        <div key={n.id}>
          {n.message}
          <button onClick={() => remove(n.id)}>x</button>
        </div>
      ))}
    </div>
  )
}

// ====== 学习笔记 ======
// 1. persist 中间件：自动保存到 localStorage，刷新不丢失
// 2. devtools 中间件：Redux DevTools 中可以看到 action 历史
// 3. 选择器 (selector)：只订阅需要的字段，减少不必要渲染
// 4. shallow：选择多个字段时做浅比较
// 5. getState()：在 store 外部读取/调用其他 store
//
// 何时选择 Zustand：
// - 中小项目的全局状态管理
// - 不想写 Provider 嵌套
// - 想要极简 API + 好的 TS 支持
// - Redux 太重但 Context 性能不够时`

export { ZustandPractice, code }

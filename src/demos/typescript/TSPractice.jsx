// TypeScript 综合实践：完整示例 + 常用模式 + 迁移指南
// 注意：本文件是 .jsx 教学展示，TS 代码在 pre 块中展示

function TSPractice() {
  return (
    <div>
      <h3>1. 完整示例：用户管理组件（TypeScript 版）</h3>
      <p style={tipStyle}>
        下面是一个真实项目中的典型 TS React 组件，包含 API 请求、表单、自定义 Hook。
      </p>
      <pre style={codeStyle}>{`// types/user.ts — 集中管理类型定义
export interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'user' | 'guest'
  createdAt: string
}

// API 响应的通用类型
export interface ApiResponse<T> {
  data: T
  message: string
  code: number
}

export type UserListResponse = ApiResponse<{
  users: User[]
  total: number
  page: number
}>

// 创建用户时不需要 id 和 createdAt
export type CreateUserDTO = Omit<User, 'id' | 'createdAt'>

// 更新用户时所有字段可选
export type UpdateUserDTO = Partial<CreateUserDTO>`}</pre>

      <h3>2. Typed 自定义 Hook</h3>
      <pre style={codeStyle}>{`// hooks/useUsers.ts
import { useState, useEffect, useCallback } from 'react'
import type { User, CreateUserDTO } from '../types/user'

interface UseUsersReturn {
  users: User[]
  loading: boolean
  error: string | null
  addUser: (data: CreateUserDTO) => Promise<void>
  deleteUser: (id: number) => Promise<void>
  refresh: () => void
}

function useUsers(): UseUsersReturn {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchUsers = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/users')
      const data: User[] = await res.json()
      setUsers(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : '未知错误')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchUsers() }, [fetchUsers])

  const addUser = async (data: CreateUserDTO) => {
    const res = await fetch('/api/users', {
      method: 'POST',
      body: JSON.stringify(data),
    })
    const newUser: User = await res.json()
    setUsers(prev => [...prev, newUser])
  }

  const deleteUser = async (id: number) => {
    await fetch(\`/api/users/\${id}\`, { method: 'DELETE' })
    setUsers(prev => prev.filter(u => u.id !== id))
  }

  return { users, loading, error, addUser, deleteUser, refresh: fetchUsers }
}`}</pre>

      <h3>3. Typed 表单组件</h3>
      <pre style={codeStyle}>{`// components/UserForm.tsx
import type { CreateUserDTO } from '../types/user'

interface UserFormProps {
  onSubmit: (data: CreateUserDTO) => Promise<void>
  initialValues?: Partial<CreateUserDTO>
  submitLabel?: string
}

function UserForm({
  onSubmit,
  initialValues = {},
  submitLabel = '提交'
}: UserFormProps) {
  const [form, setForm] = useState<CreateUserDTO>({
    name: initialValues.name ?? '',
    email: initialValues.email ?? '',
    role: initialValues.role ?? 'user',
  })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await onSubmit(form)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={form.name} onChange={handleChange} />
      <input name="email" value={form.email} onChange={handleChange} />
      <select name="role" value={form.role} onChange={handleChange}>
        <option value="user">用户</option>
        <option value="admin">管理员</option>
        <option value="guest">访客</option>
      </select>
      <button type="submit" disabled={submitting}>
        {submitting ? '提交中...' : submitLabel}
      </button>
    </form>
  )
}`}</pre>

      <h3>4. 常用 TS + React 模式</h3>
      <pre style={codeStyle}>{`// 模式1：条件渲染的类型保护
interface AdminPanelProps {
  user: User
}
function AdminPanel({ user }: AdminPanelProps) {
  if (user.role !== 'admin') return <p>无权限</p>
  // 此处 TS 知道 user.role === 'admin'
  return <div>管理面板</div>
}

// 模式2：多态组件（as prop）
interface BoxProps<T extends React.ElementType = 'div'> {
  as?: T
  children: React.ReactNode
}
function Box<T extends React.ElementType = 'div'>({
  as, children, ...rest
}: BoxProps<T> & React.ComponentPropsWithoutRef<T>) {
  const Component = as || 'div'
  return <Component {...rest}>{children}</Component>
}
// <Box as="section" id="main">...</Box>

// 模式3：区分联合类型（Discriminated Union）
type AlertProps =
  | { type: 'success'; message: string }
  | { type: 'error'; message: string; retry: () => void }
  | { type: 'loading' }

function Alert(props: AlertProps) {
  switch (props.type) {
    case 'success': return <p style={{ color: 'green' }}>{props.message}</p>
    case 'error': return (
      <div>
        <p style={{ color: 'red' }}>{props.message}</p>
        <button onClick={props.retry}>重试</button>
      </div>
    )
    case 'loading': return <p>加载中...</p>
  }
}

// 模式4：Context 的类型
interface ThemeContextType {
  theme: 'light' | 'dark'
  toggleTheme: () => void
}
const ThemeContext = createContext<ThemeContextType | null>(null)

function useTheme(): ThemeContextType {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be within ThemeProvider')
  return ctx  // TS 知道这里不是 null
}`}</pre>

      <h3>5. JS 项目迁移到 TS 的步骤</h3>
      <div style={stepBox}>
        <p><strong>第 1 步：安装依赖</strong></p>
        <pre style={codeStyle}>{`npm install -D typescript @types/react @types/react-dom
npx tsc --init  # 生成 tsconfig.json`}</pre>
      </div>
      <div style={stepBox}>
        <p><strong>第 2 步：配置 tsconfig.json</strong></p>
        <pre style={codeStyle}>{`{
  "compilerOptions": {
    "target": "ES2020",
    "jsx": "react-jsx",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,           // 开启严格模式
    "noUncheckedIndexedAccess": true,
    "esModuleInterop": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}`}</pre>
      </div>
      <div style={stepBox}>
        <p><strong>第 3 步：逐步迁移（推荐策略）</strong></p>
        <pre style={codeStyle}>{`// 1. 先把入口文件改为 .tsx
//    index.js → index.tsx
//    App.js → App.tsx

// 2. 新文件直接用 .tsx

// 3. 旧文件逐个迁移（先改后缀，再修类型错误）
//    先从叶子组件开始（没有依赖的小组件）
//    再到容器组件（有很多 import 的大组件）

// 4. 可以混用 .js 和 .tsx（渐进迁移）

// 5. 利用 any 临时绕过，后续再补类型
//    （不推荐长期用 any，但迁移初期可以接受）`}</pre>
      </div>

      <h3>6. 学习资源推荐</h3>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>资源</th>
            <th style={thStyle}>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={tdStyle}>React TypeScript Cheatsheet</td>
            <td style={tdStyle}>最全的 React+TS 速查表（GitHub 44k+ stars）</td>
          </tr>
          <tr>
            <td style={tdStyle}>TypeScript 官方手册</td>
            <td style={tdStyle}>typescriptlang.org/docs/handbook</td>
          </tr>
          <tr>
            <td style={tdStyle}>Total TypeScript (Matt Pocock)</td>
            <td style={tdStyle}>进阶 TS 技巧，YouTube 免费教程</td>
          </tr>
          <tr>
            <td style={tdStyle}>Type Challenges</td>
            <td style={tdStyle}>GitHub 上的 TS 类型体操练习</td>
          </tr>
          <tr>
            <td style={tdStyle}>ts-reset</td>
            <td style={tdStyle}>让 TS 内置类型更合理的小库</td>
          </tr>
        </tbody>
      </table>

      <h3>7. 常见 TS 错误及解决</h3>
      <pre style={codeStyle}>{`// 错误1: Object is possibly 'null'
// 原因：值可能是 null，需要判空
const inputRef = useRef<HTMLInputElement>(null)
inputRef.current?.focus()       // 用 ?. 可选链
if (inputRef.current) {         // 或者 if 判断
  inputRef.current.focus()
}

// 错误2: Type 'string' is not assignable to type '"a" | "b"'
// 原因：变量被推断为宽泛的 string，但需要窄类型
const theme = 'light'                        // 推断为 string
const theme = 'light' as const               // 推断为 'light'
const theme: 'light' | 'dark' = 'light'      // 明确标注

// 错误3: Property 'xxx' does not exist on type '{}'
// 原因：对象类型没有定义该属性
// 解决：定义 interface 或用 Record<string, unknown>

// 错误4: Argument of type 'X' is not assignable to 'Y'
// 原因：类型不匹配
// 解决：检查 X 和 Y 的定义，补齐缺失字段`}</pre>
    </div>
  )
}

const tipStyle = { color: '#666', fontSize: 13, lineHeight: 1.6 }
const codeStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 13, overflow: 'auto' }
const stepBox = { background: '#f9f9f9', padding: '8px 14px', borderRadius: 4, marginBottom: 8, borderLeft: '3px solid #1976d2' }
const tableStyle = { borderCollapse: 'collapse', fontSize: 13, width: '100%', marginBottom: 8 }
const thStyle = { border: '1px solid #ccc', padding: '6px 10px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '6px 10px' }

const code = `// TypeScript 综合实践：完整的 React + TS 示例
// 本文件是 .jsx 教学展示，实际 TS 项目用 .tsx

// ====== 1. 类型定义（通常放 types/ 目录）======
interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'user' | 'guest'
}

interface ApiResponse<T> {
  data: T
  message: string
}

type CreateUserDTO = Omit<User, 'id'>
type UpdateUserDTO = Partial<CreateUserDTO>

// ====== 2. Typed 自定义 Hook ======
function useUsers() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/users')
      const data: User[] = await res.json()
      setUsers(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : '未知错误')
    } finally {
      setLoading(false)
    }
  }

  return { users, loading, error, fetchUsers }
}

// ====== 3. Typed 表单组件 ======
interface UserFormProps {
  onSubmit: (data: CreateUserDTO) => Promise<void>
  initialValues?: Partial<CreateUserDTO>
}

function UserForm({ onSubmit, initialValues = {} }: UserFormProps) {
  const [form, setForm] = useState<CreateUserDTO>({
    name: initialValues.name ?? '',
    email: initialValues.email ?? '',
    role: initialValues.role ?? 'user',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return <form onSubmit={(e) => { e.preventDefault(); onSubmit(form) }}>...</form>
}

// ====== 4. 常见模式 ======
// 区分联合类型
type AlertProps =
  | { type: 'success'; message: string }
  | { type: 'error'; message: string; retry: () => void }
  | { type: 'loading' }

// Typed Context
const ThemeContext = createContext<ThemeContextType | null>(null)

// ====== 学习笔记 ======
// 1. 类型集中放 types/ 目录，用 import type 导入
// 2. Omit/Partial/Pick 避免重复定义
// 3. Hook 的返回值类型通常可以自动推断
// 4. 表单事件用 React.ChangeEvent / React.FormEvent
// 5. 区分联合类型让 switch/if 自动收窄
//
// 迁移 JS → TS：
// 1. npm install -D typescript @types/react @types/react-dom
// 2. 生成 tsconfig.json
// 3. 从叶子组件开始，逐个改后缀 .jsx → .tsx
// 4. 新文件直接用 .tsx，旧文件可以慢慢迁`

export { TSPractice, code }

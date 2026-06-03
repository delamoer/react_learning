// TypeScript 与 React 组件：给 Props、Hooks、事件加类型
// 注意：本文件是 .jsx 教学展示，TS 代码在 pre 块中展示

function TSComponents() {
  return (
    <div>
      <h3>1. 给 Props 加类型（最常用）</h3>
      <pre style={codeStyle}>{`// 方式一：interface 定义 props（推荐）
interface ButtonProps {
  label: string
  onClick: () => void
  variant?: 'primary' | 'secondary'  // 可选 prop
  disabled?: boolean
}

function Button({ label, onClick, variant = 'primary', disabled }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  )
}

// 使用时，TS 会检查：
<Button label="提交" onClick={handleClick} />       // 正确
<Button label={123} />          // 错误：label 必须是 string
<Button />                      // 错误：缺少必选的 label 和 onClick
<Button label="提交" onClick={handleClick} color="red" /> // 错误：没有 color 属性`}</pre>
      <p style={tipStyle}>
        Vue 2 对比：Vue 用 props: {'{ label: String, onClick: Function }'} 做运行时校验，
        TS 是编译时校验，更早发现问题。
      </p>

      <h3>2. 给 useState 加类型</h3>
      <pre style={codeStyle}>{`// 简单类型：自动推断，不用写
const [count, setCount] = useState(0)        // 推断为 number
const [name, setName] = useState('小明')      // 推断为 string

// 复杂类型：需要手动指定
interface User {
  id: number
  name: string
  email: string
}

// 初始值可能是 null（未登录时）
const [user, setUser] = useState<User | null>(null)

// 使用时需要判空
if (user) {
  console.log(user.name)  // TS 知道这里 user 不是 null
}
// 或者用可选链
console.log(user?.name)

// 数组类型
const [todos, setTodos] = useState<string[]>([])
const [users, setUsers] = useState<User[]>([])

// 联合类型状态
type Status = 'idle' | 'loading' | 'success' | 'error'
const [status, setStatus] = useState<Status>('idle')
setStatus('loading')    // 正确
setStatus('unknown')    // 错误：不在联合类型中`}</pre>

      <h3>3. 给 useRef 加类型</h3>
      <pre style={codeStyle}>{`// DOM 引用（最常见）
const inputRef = useRef<HTMLInputElement>(null)
const divRef = useRef<HTMLDivElement>(null)
const buttonRef = useRef<HTMLButtonElement>(null)

// 使用时
function handleClick() {
  inputRef.current?.focus()      // ?. 因为 current 可能是 null
  inputRef.current?.value        // TS 知道有 value 属性
}

// 存值（不触发渲染的值）
const timerRef = useRef<number>(0)
const prevCountRef = useRef<number | null>(null)

// 常见 HTML 元素类型：
// HTMLInputElement, HTMLDivElement, HTMLButtonElement
// HTMLFormElement, HTMLSelectElement, HTMLTextAreaElement
// HTMLCanvasElement, HTMLVideoElement, HTMLImageElement`}</pre>

      <h3>4. 给事件处理器加类型</h3>
      <pre style={codeStyle}>{`// React 事件类型（不是原生 DOM 事件！）

// input onChange
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  console.log(e.target.value)  // TS 知道 value 是 string
}

// form onSubmit
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault()
}

// button onClick
const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  console.log(e.clientX, e.clientY)
}

// 键盘事件
const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (e.key === 'Enter') { /* ... */ }
}

// 在 JSX 中使用
<input onChange={handleChange} onKeyDown={handleKeyDown} />
<form onSubmit={handleSubmit}>...</form>
<button onClick={handleClick}>点击</button>

// 常用事件类型速查：
// React.ChangeEvent<HTMLInputElement>     - onChange
// React.FormEvent<HTMLFormElement>         - onSubmit
// React.MouseEvent<HTMLButtonElement>      - onClick
// React.KeyboardEvent<HTMLInputElement>    - onKeyDown/onKeyUp
// React.FocusEvent<HTMLInputElement>       - onFocus/onBlur
// React.DragEvent<HTMLDivElement>          - onDrag`}</pre>

      <h3>5. 给 children 加类型</h3>
      <pre style={codeStyle}>{`// React.ReactNode：接受任何可渲染内容（最常用）
interface CardProps {
  title: string
  children: React.ReactNode  // 字符串、JSX、数组都行
}

function Card({ title, children }: CardProps) {
  return (
    <div>
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  )
}

// 使用
<Card title="标题">
  <p>任何内容都可以</p>
  <button>按钮也行</button>
</Card>

// React.ReactElement：只接受 JSX 元素（不含字符串/数字）
interface LayoutProps {
  header: React.ReactElement  // 必须是 JSX
  children: React.ReactNode   // 灵活
}

// PropsWithChildren：快捷方式，自动加 children
import { PropsWithChildren } from 'react'
type WrapperProps = PropsWithChildren<{ className?: string }>`}</pre>

      <h3>6. 泛型组件</h3>
      <pre style={codeStyle}>{`// 泛型组件：一个组件处理多种数据类型
interface ListProps<T> {
  items: T[]
  renderItem: (item: T) => React.ReactNode
  keyExtractor: (item: T) => string
}

function List<T>({ items, renderItem, keyExtractor }: ListProps<T>) {
  return (
    <ul>
      {items.map(item => (
        <li key={keyExtractor(item)}>{renderItem(item)}</li>
      ))}
    </ul>
  )
}

// 使用时 TS 自动推断 T 的类型
<List
  items={[{ id: 1, name: '苹果' }, { id: 2, name: '香蕉' }]}
  renderItem={(item) => <span>{item.name}</span>}  // item 自动推断
  keyExtractor={(item) => String(item.id)}
/>

// 泛型 Select 组件
interface SelectProps<T> {
  options: T[]
  value: T
  onChange: (value: T) => void
  getLabel: (option: T) => string
}`}</pre>

      <h3>7. useEffect 的类型</h3>
      <pre style={codeStyle}>{`// useEffect 本身不需要额外类型标注
// 但 fetch 数据时，给 response 加类型很重要

interface ApiResponse {
  data: User[]
  total: number
  page: number
}

useEffect(() => {
  const fetchData = async () => {
    const res = await fetch('/api/users')
    const json: ApiResponse = await res.json()
    // json.data 自动推断为 User[]
    setUsers(json.data)
  }
  fetchData()
}, [])

// 清理函数的返回值也有类型检查
useEffect(() => {
  const timer = window.setInterval(() => {}, 1000)
  return () => clearInterval(timer)  // 必须返回 void
}, [])`}</pre>
    </div>
  )
}

const tipStyle = { color: '#666', fontSize: 13, lineHeight: 1.6 }
const codeStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 13, overflow: 'auto' }

const code = `// TypeScript 与 React 组件：Props、Hooks、事件的类型标注
// 本文件是 .jsx 教学展示，实际 TS 项目用 .tsx

// ====== 1. Props 类型 ======
interface ButtonProps {
  label: string
  onClick: () => void
  variant?: 'primary' | 'secondary'
  disabled?: boolean
}

function Button({ label, onClick, variant = 'primary' }: ButtonProps) {
  return <button onClick={onClick}>{label}</button>
}

// ====== 2. useState 类型 ======
const [count, setCount] = useState(0)                    // 自动推断
const [user, setUser] = useState<User | null>(null)      // 手动指定
const [status, setStatus] = useState<Status>('idle')     // 联合类型

// ====== 3. useRef 类型 ======
const inputRef = useRef<HTMLInputElement>(null)           // DOM 引用
const timerRef = useRef<number>(0)                        // 存值

// ====== 4. 事件类型 ======
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  console.log(e.target.value)
}
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault()
}

// ====== 5. children 类型 ======
interface CardProps {
  title: string
  children: React.ReactNode  // 接受任何可渲染内容
}

// ====== 6. 泛型组件 ======
interface ListProps<T> {
  items: T[]
  renderItem: (item: T) => React.ReactNode
}
function List<T>({ items, renderItem }: ListProps<T>) {
  return <ul>{items.map((item, i) => <li key={i}>{renderItem(item)}</li>)}</ul>
}

// ====== 学习笔记 ======
// 1. Props 用 interface 定义，? 表示可选 prop
// 2. useState 简单值自动推断，复杂类型手动写泛型
// 3. useRef<HTMLXxxElement>(null) 用于 DOM 引用
// 4. 事件用 React.XxxEvent<HTMLXxxElement>，不是原生事件
// 5. children 类型用 React.ReactNode（最灵活）
// 6. 泛型组件 <T> 让一个组件适用于多种数据类型
//
// 记忆口诀：
// Props → interface，State → 泛型，Ref → 元素类型，Event → React事件`

export { TSComponents, code }

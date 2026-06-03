// TypeScript 基础：为什么 React 项目需要 TypeScript
// 注意：本文件是 .jsx，TS 代码仅作为教学展示

function TSBasic() {
  return (
    <div>
      <h3>1. 为什么 React 需要 TypeScript？</h3>
      <div style={highlightBox}>
        <p style={{ margin: 0 }}><strong>TypeScript = JavaScript + 类型系统</strong></p>
        <p style={{ margin: '8px 0 0', fontSize: 13 }}>
          编写时多花 10% 时间写类型，换来 90% 的 bug 提前发现 + IDE 全自动补全
        </p>
      </div>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>优势</th>
            <th style={thStyle}>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>类型安全</td><td style={tdStyle}>编译期就发现 props 传错、字段拼错</td></tr>
          <tr><td style={tdStyle}>IDE 支持</td><td style={tdStyle}>自动补全、跳转定义、重构一键完成</td></tr>
          <tr><td style={tdStyle}>团队协作</td><td style={tdStyle}>类型就是文档，看 interface 就知道怎么用</td></tr>
          <tr><td style={tdStyle}>重构信心</td><td style={tdStyle}>改一个字段，所有引用处立刻报错提示</td></tr>
        </tbody>
      </table>

      <h3>2. 基础类型</h3>
      <pre style={codeStyle}>{`// 基本类型
let name: string = '小明'
let age: number = 25
let isStudent: boolean = true

// 数组
let scores: number[] = [90, 85, 92]
let names: Array<string> = ['小明', '小红']

// 对象（用 interface 或 type 定义形状）
interface User {
  name: string
  age: number
  email?: string  // ? 表示可选
}

let user: User = { name: '小明', age: 25 }

// 联合类型
let status: 'loading' | 'success' | 'error' = 'loading'
let id: string | number = 123`}</pre>

      <h3>3. Interface vs Type</h3>
      <pre style={codeStyle}>{`// Interface：描述对象的形状（推荐用于 props、API 响应）
interface UserProps {
  name: string
  age: number
  onClick: () => void
}

// Interface 可以继承
interface AdminProps extends UserProps {
  role: 'admin' | 'superadmin'
  permissions: string[]
}

// Type：更灵活（联合类型、交叉类型、工具类型）
type Status = 'idle' | 'loading' | 'success' | 'error'
type Theme = 'light' | 'dark'

type ButtonProps = {
  label: string
  variant: 'primary' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
}

// 交叉类型（合并）
type AdminUser = User & { role: string }

// 实际建议：
// - Props 用 interface（团队规范统一）
// - 联合类型、工具类型用 type
// - 都行的时候随便选，别纠结`}</pre>

      <h3>4. 函数类型</h3>
      <pre style={codeStyle}>{`// 函数参数 + 返回值
function add(a: number, b: number): number {
  return a + b
}

// 箭头函数
const multiply = (a: number, b: number): number => a * b

// 回调函数类型
interface Props {
  onChange: (value: string) => void
  onSubmit: (data: FormData) => Promise<void>
  formatter?: (input: string) => string  // 可选
}

// 泛型函数（处理多种类型）
function getFirst<T>(arr: T[]): T | undefined {
  return arr[0]
}
getFirst<number>([1, 2, 3])  // 返回 number
getFirst<string>(['a', 'b']) // 返回 string`}</pre>

      <h3>5. Vue 对比：类型支持差异</h3>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>方面</th>
            <th style={thStyle}>Vue 2/3</th>
            <th style={thStyle}>React + TS</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={tdStyle}>Props 类型</td>
            <td style={tdStyle}>defineProps&lt;{'{}'}&gt;（Vue3）/ props 验证（Vue2）</td>
            <td style={tdStyle}>interface Props + FC&lt;Props&gt;</td>
          </tr>
          <tr>
            <td style={tdStyle}>模板类型检查</td>
            <td style={tdStyle}>Volar 插件提供</td>
            <td style={tdStyle}>JSX 天然支持（就是 TS 代码）</td>
          </tr>
          <tr>
            <td style={tdStyle}>状态类型</td>
            <td style={tdStyle}>ref&lt;number&gt;(0)</td>
            <td style={tdStyle}>useState&lt;number&gt;(0)</td>
          </tr>
          <tr>
            <td style={tdStyle}>emit 类型</td>
            <td style={tdStyle}>defineEmits&lt;{'{}'}&gt;</td>
            <td style={tdStyle}>回调函数 props（天然有类型）</td>
          </tr>
          <tr>
            <td style={tdStyle}>生态 TS 支持</td>
            <td style={tdStyle}>近年改善很多</td>
            <td style={tdStyle}>生态成熟，几乎所有库都有类型</td>
          </tr>
        </tbody>
      </table>
      <p style={tipStyle}>
        React 的 JSX 本身就是 JS/TS 代码，所以 TypeScript 支持是天然的，不需要额外插件。
        Vue 的 template 是独立语法，需要 Volar 等工具做桥接。
      </p>

      <h3>6. 常用工具类型（Utility Types）</h3>
      <pre style={codeStyle}>{`// Partial：所有字段变可选
type PartialUser = Partial<User>
// { name?: string; age?: number; email?: string }

// Required：所有字段变必选
type RequiredUser = Required<User>

// Pick：选取部分字段
type UserName = Pick<User, 'name' | 'email'>

// Omit：排除部分字段
type UserWithoutEmail = Omit<User, 'email'>

// Record：键值对映射
type UserMap = Record<string, User>

// 实际场景：
// 编辑表单：Partial<User>（所有字段可选）
// API 列表参数：Pick<User, 'name'>（只要搜索字段）
// 创建时：Omit<User, 'id'>（排除自动生成的 id）`}</pre>

      <h3>7. 快速开始 TS React 项目</h3>
      <pre style={codeStyle}>{`# 新项目（用 Vite，推荐）
npm create vite@latest my-app -- --template react-ts

# 新项目（用 CRA）
npx create-react-app my-app --template typescript

# 现有项目添加 TS
npm install typescript @types/react @types/react-dom
# 然后把 .jsx 文件改为 .tsx 即可（逐步迁移）`}</pre>
    </div>
  )
}

const tipStyle = { color: '#666', fontSize: 13, lineHeight: 1.6 }
const codeStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 13, overflow: 'auto' }
const highlightBox = { background: '#e3f2fd', padding: '10px 14px', borderRadius: 4, marginBottom: 8 }
const tableStyle = { borderCollapse: 'collapse', fontSize: 13, width: '100%', marginBottom: 8 }
const thStyle = { border: '1px solid #ccc', padding: '6px 10px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '6px 10px' }

const code = `// TypeScript 基础：为什么 React 项目需要 TypeScript
// 本文件是 .jsx 教学展示，实际 TS 项目用 .tsx

// ====== 1. 基础类型 ======
let name: string = '小明'
let age: number = 25
let isStudent: boolean = true
let scores: number[] = [90, 85, 92]

// ====== 2. Interface 定义对象形状 ======
interface User {
  name: string
  age: number
  email?: string  // ? 可选
}

// 继承
interface AdminUser extends User {
  role: 'admin' | 'superadmin'
}

// ====== 3. Type 更灵活 ======
type Status = 'idle' | 'loading' | 'success' | 'error'
type Theme = 'light' | 'dark'
type AdminUser2 = User & { role: string }  // 交叉类型

// ====== 4. 函数类型 ======
function add(a: number, b: number): number {
  return a + b
}
const greet = (name: string): string => \`Hello \${name}\`

// ====== 5. 泛型 ======
function getFirst<T>(arr: T[]): T | undefined {
  return arr[0]
}

// ====== 6. 工具类型 ======
type PartialUser = Partial<User>      // 所有可选
type UserName = Pick<User, 'name'>    // 选取字段
type NoEmail = Omit<User, 'email'>    // 排除字段

// ====== 学习笔记 ======
// 1. TS = JS + 类型，编译后变回 JS，运行时无开销
// 2. interface 用于 props/对象形状，type 用于联合/工具类型
// 3. ? 表示可选，| 表示联合（或），& 表示交叉（且）
// 4. 泛型 <T> = 类型参数，让函数/组件适用于多种类型
// 5. 工具类型（Partial/Pick/Omit）减少重复定义
//
// Vue 对比：
// Vue3 的 defineProps<{ name: string }>() 类似 React 的 interface Props
// 但 React+TS 的类型覆盖更全面（JSX 本身就是 TS 代码）`

export { TSBasic, code }

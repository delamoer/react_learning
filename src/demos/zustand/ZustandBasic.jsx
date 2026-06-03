// Zustand 基础：轻量级状态管理（对比 Redux）
// Zustand = 德语"状态"，极简 API，无需 Provider 包裹
import { useState } from 'react'

function ZustandBasic() {
  // 模拟 Zustand store 的使用方式（因为项目未安装 zustand）
  const [count, setCount] = useState(0)
  const [bears, setBears] = useState(0)

  return (
    <div>
      <h3>1. 什么是 Zustand？</h3>
      <p style={tipStyle}>
        Zustand 是一个极简的 React 状态管理库，只有 1KB 大小。
        不需要 Provider、不需要 Context、不需要 reducer —— 直接用 Hook！
      </p>
      <div style={highlightBox}>
        <strong>核心理念：</strong>一个 create 函数搞定一切
      </div>

      <h3>2. 创建 Store（state + actions 合一）</h3>
      <pre style={codeStyle}>{`import { create } from 'zustand'

// 创建 store：state 和 actions 写在一起
const useCountStore = create((set) => ({
  // state
  count: 0,
  // actions（用 set 修改 state）
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}))

// Vue 对比：
// Vuex: state/mutations/actions 分三块
// Pinia: 也是合在一起，但需要 defineStore + 安装插件
// Zustand: 一个 create 搞定，无需任何配置`}</pre>

      <h3>3. 在组件中使用（像普通 Hook 一样）</h3>
      <pre style={codeStyle}>{`function Counter() {
  // 直接调用 store hook，取出需要的值和方法
  const count = useCountStore((state) => state.count)
  const increment = useCountStore((state) => state.increment)

  // 也可以解构（但会订阅所有字段，性能略差）
  // const { count, increment } = useCountStore()

  return (
    <div>
      <p>{count}</p>
      <button onClick={increment}>+1</button>
    </div>
  )
}`}</pre>

      <h3>4. 模拟效果（这里用 useState 模拟）</h3>
      <div style={demoBox}>
        <p>计数器：{count}</p>
        <button style={btnStyle} onClick={() => setCount(c => c + 1)}>+1</button>{' '}
        <button style={btnStyle} onClick={() => setCount(c => c - 1)}>-1</button>{' '}
        <button style={btnStyle} onClick={() => setCount(0)}>重置</button>
      </div>
      <div style={demoBox}>
        <p>熊的数量：{bears}</p>
        <button style={btnStyle} onClick={() => setBears(b => b + 1)}>加一只熊</button>{' '}
        <button style={btnStyle} onClick={() => setBears(0)}>清空</button>
      </div>
      <p style={tipStyle}>
        实际项目中，这两个状态会在各自的 store 里，任何组件都能直接 import 使用，无需 Provider 嵌套。
      </p>

      <h3>5. 不需要 Provider！</h3>
      <pre style={codeStyle}>{`// Redux 需要：
<Provider store={store}>
  <App />
</Provider>

// Zustand 不需要！直接用：
function App() {
  const count = useCountStore((state) => state.count)
  return <div>{count}</div>
}

// 这是 Zustand 最大的卖点之一
// 不需要在顶层包 Provider，任何组件 import store 就能用`}</pre>

      <h3>6. 多 Store 模式</h3>
      <pre style={codeStyle}>{`// 推荐：按领域拆分多个 store
const useUserStore = create((set) => ({
  user: null,
  login: (user) => set({ user }),
  logout: () => set({ user: null }),
}))

const useCartStore = create((set) => ({
  items: [],
  addItem: (item) => set((state) => ({
    items: [...state.items, item]
  })),
  clear: () => set({ items: [] }),
}))

// 对比 Redux：
// Redux 推荐单一 store + slice 切分
// Zustand 推荐多个独立 store（更灵活，按需加载）`}</pre>

      <h3>7. Redux RTK vs Zustand 对比</h3>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>对比项</th>
            <th style={thStyle}>Redux Toolkit</th>
            <th style={thStyle}>Zustand</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>包大小</td><td style={tdStyle}>~12KB</td><td style={tdStyle}>~1KB</td></tr>
          <tr><td style={tdStyle}>需要 Provider</td><td style={tdStyle}>是</td><td style={tdStyle}>否</td></tr>
          <tr><td style={tdStyle}>样板代码</td><td style={tdStyle}>中等（slice + configureStore）</td><td style={tdStyle}>极少（一个 create）</td></tr>
          <tr><td style={tdStyle}>学习曲线</td><td style={tdStyle}>中等</td><td style={tdStyle}>极低</td></tr>
          <tr><td style={tdStyle}>DevTools</td><td style={tdStyle}>内置</td><td style={tdStyle}>通过 middleware</td></tr>
          <tr><td style={tdStyle}>异步处理</td><td style={tdStyle}>createAsyncThunk</td><td style={tdStyle}>直接在 action 里 async/await</td></tr>
          <tr><td style={tdStyle}>适用场景</td><td style={tdStyle}>大型项目、团队协作</td><td style={tdStyle}>中小项目、快速开发</td></tr>
          <tr><td style={tdStyle}>TypeScript</td><td style={tdStyle}>良好</td><td style={tdStyle}>优秀（类型推断更简单）</td></tr>
        </tbody>
      </table>

      <h3>8. 安装使用</h3>
      <pre style={codeStyle}>{`npm install zustand

// 就这一行，没有其他配置文件
// 不需要 store/index.js、configureStore、Provider...`}</pre>
    </div>
  )
}

const tipStyle = { color: '#666', fontSize: 13, lineHeight: 1.6 }
const codeStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 13, overflow: 'auto' }
const highlightBox = { background: '#e8f5e9', padding: '8px 12px', borderRadius: 4, marginBottom: 8 }
const demoBox = { background: '#f0f7ff', padding: 12, borderRadius: 4, marginBottom: 8 }
const btnStyle = { padding: '4px 12px', cursor: 'pointer' }
const tableStyle = { borderCollapse: 'collapse', fontSize: 13, width: '100%' }
const thStyle = { border: '1px solid #ccc', padding: '6px 10px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '6px 10px' }

const code = `// Zustand 基础：轻量级状态管理
// 安装：npm install zustand
import { create } from 'zustand'

// ====== 1. 创建 Store ======
// state + actions 写在一起，一个 create 搞定
const useCountStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}))

// ====== 2. 组件中使用 ======
// 不需要 Provider！直接 import store 就能用
function Counter() {
  // 选择器：只订阅需要的字段（性能优化）
  const count = useCountStore((state) => state.count)
  const increment = useCountStore((state) => state.increment)

  return (
    <div>
      <p>{count}</p>
      <button onClick={increment}>+1</button>
    </div>
  )
}

// ====== 3. 多 Store 模式 ======
const useUserStore = create((set) => ({
  user: null,
  login: (user) => set({ user }),
  logout: () => set({ user: null }),
}))

const useCartStore = create((set) => ({
  items: [],
  addItem: (item) => set((s) => ({ items: [...s.items, item] })),
  clear: () => set({ items: [] }),
}))

// ====== 学习笔记 ======
// 1. Zustand 核心：create 创建 store，返回一个 hook
// 2. 不需要 Provider，不需要 Context
// 3. set 函数用来修改 state（类似 setState）
// 4. 推荐用选择器取值：useStore(state => state.xxx)
// 5. 多 store 按领域拆分，各自独立
//
// Vue 对比：
// Vuex/Pinia 需要 app.use() 安装 → Zustand 不需要
// Vuex 的 mutations + actions → Zustand 直接在 create 里写
// Pinia 的 defineStore → Zustand 的 create，更简洁`

export { ZustandBasic, code }

// Redux Toolkit 基础：全局状态管理（类比 Vue 的 Vuex）
// 解决的问题：当 Context 管理复杂状态变得困难时，Redux 提供可预测的状态管理方案
import { configureStore, createSlice } from '@reduxjs/toolkit'
import { Provider, useSelector, useDispatch } from 'react-redux'

// ===== 第一步：创建 Slice（类比 Vuex 的一个 module） =====
// Slice = state + reducers 的集合，自动生成 action
const counterSlice = createSlice({
  name: 'counter', // 命名空间（类比 Vuex module 的 name）
  initialState: {   // 初始状态（类比 Vuex 的 state）
    value: 0,
    step: 1,
  },
  reducers: {       // 修改状态的方法（类比 Vuex 的 mutations）
    // RTK 内部用 Immer，可以直接"修改" state（实际不可变）
    increment: (state) => {
      state.value += state.step
    },
    decrement: (state) => {
      state.value -= state.step
    },
    // action.payload：传递的参数（类比 mutation 的 payload）
    incrementByAmount: (state, action) => {
      state.value += action.payload
    },
    reset: (state) => {
      state.value = 0
    },
    setStep: (state, action) => {
      state.step = action.payload
    },
  },
})

// createSlice 自动生成 action creators
const { increment, decrement, incrementByAmount, reset, setStep } = counterSlice.actions

// ===== 第二步：创建 Store（类比 Vuex.Store） =====
const store = configureStore({
  reducer: {
    counter: counterSlice.reducer, // 注册 slice（类比 modules）
  },
})

// ===== 展示组件：计数器显示 =====
function CounterDisplay() {
  // useSelector：从 store 中读取数据（类比 Vuex 的 mapState / this.$store.state）
  const count = useSelector((state) => state.counter.value)
  const step = useSelector((state) => state.counter.step)

  return (
    <div style={displayStyle}>
      <div style={{ fontSize: 48, fontWeight: 'bold', color: '#1890ff' }}>
        {count}
      </div>
      <div style={{ color: '#999', fontSize: 12 }}>步长：{step}</div>
    </div>
  )
}

// ===== 操作组件：按钮区 =====
function CounterControls() {
  // useDispatch：获取 dispatch 函数（类比 this.$store.commit / this.$store.dispatch）
  const dispatch = useDispatch()
  const step = useSelector((state) => state.counter.step)

  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
      <button style={btnStyle} onClick={() => dispatch(decrement())}>
        -{step}
      </button>
      <button style={btnStyle} onClick={() => dispatch(increment())}>
        +{step}
      </button>
      <button style={btnStyle} onClick={() => dispatch(incrementByAmount(10))}>
        +10
      </button>
      <button style={{ ...btnStyle, background: '#ff4d4f' }} onClick={() => dispatch(reset())}>
        重置
      </button>
      <span style={{ fontSize: 13, color: '#666' }}>步长：</span>
      {[1, 5, 10].map((s) => (
        <button
          key={s}
          style={{
            ...btnStyle,
            background: step === s ? '#52c41a' : '#d9d9d9',
            color: step === s ? '#fff' : '#333',
          }}
          onClick={() => dispatch(setStep(s))}
        >
          {s}
        </button>
      ))}
    </div>
  )
}

// ===== 主 Demo 组件 =====
function ReduxBasic() {
  return (
    // 第三步：Provider 包裹（类比 Vue 的 new Vue({ store })）
    <Provider store={store}>
      <div>
        <h3>1. Redux 解决什么问题？</h3>
        <pre style={codeStyle}>{`// 问题场景：多个不相关组件需要共享/修改同一份数据
//
// Context 的局限：
// - 多个 Context 嵌套 → Provider 地狱
// - 没有规范的修改流程 → 状态变化难追踪
// - 无中间件支持 → 异步逻辑难组织
//
// Redux 的解决方案：
// - 单一数据源（一个 Store 管所有状态）
// - 状态只读（只能通过 dispatch action 修改）
// - 纯函数修改（reducer 是纯函数，可预测、可测试）`}</pre>

        <h3>2. 核心概念对照</h3>
        <table style={{ borderCollapse: 'collapse', fontSize: 14, width: '100%' }}>
          <thead>
            <tr>
              <th style={thStyle}>概念</th>
              <th style={thStyle}>Vuex</th>
              <th style={thStyle}>Redux Toolkit</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={tdStyle}>状态容器</td>
              <td style={tdStyle}>new Vuex.Store()</td>
              <td style={tdStyle}>configureStore()</td>
            </tr>
            <tr>
              <td style={tdStyle}>状态定义</td>
              <td style={tdStyle}>state: {'{ count: 0 }'}</td>
              <td style={tdStyle}>initialState: {'{ value: 0 }'}</td>
            </tr>
            <tr>
              <td style={tdStyle}>同步修改</td>
              <td style={tdStyle}>mutations</td>
              <td style={tdStyle}>reducers（在 Slice 里）</td>
            </tr>
            <tr>
              <td style={tdStyle}>异步操作</td>
              <td style={tdStyle}>actions</td>
              <td style={tdStyle}>createAsyncThunk</td>
            </tr>
            <tr>
              <td style={tdStyle}>触发修改</td>
              <td style={tdStyle}>commit('mutation')</td>
              <td style={tdStyle}>dispatch(actionCreator())</td>
            </tr>
            <tr>
              <td style={tdStyle}>读取状态</td>
              <td style={tdStyle}>this.$store.state / mapState</td>
              <td style={tdStyle}>useSelector(state =&gt; ...)</td>
            </tr>
            <tr>
              <td style={tdStyle}>模块化</td>
              <td style={tdStyle}>modules</td>
              <td style={tdStyle}>多个 Slice</td>
            </tr>
          </tbody>
        </table>

        <h3>3. 实战：计数器</h3>
        <CounterDisplay />
        <CounterControls />
        <p style={tipStyle}>
          CounterDisplay 和 CounterControls 是兄弟组件，不需要传 props，各自从 store 读写数据
        </p>

        <h3>4. 数据流</h3>
        <pre style={codeStyle}>{`// Redux 单向数据流（和 Vuex 一样强调单向）：
//
// UI 触发 → dispatch(action) → reducer 处理 → state 更新 → UI 重渲染
//
// 用户点击 "+1" 按钮
//   ↓
// dispatch(increment())    // 派发 action
//   ↓
// counterSlice.reducer     // reducer 处理，state.value += 1
//   ↓
// store 中 state 更新      // { counter: { value: 1 } }
//   ↓
// useSelector 感知变化     // 组件重新渲染`}</pre>

        <h3>5. 代码结构三步走</h3>
        <pre style={codeStyle}>{`// 第一步：创建 Slice
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1 },
    // RTK 用 Immer，可以直接 "修改" state！
    // 底层仍然是不可变更新，但写法简单多了
  },
})

// 第二步：创建 Store
const store = configureStore({
  reducer: { counter: counterSlice.reducer },
})

// 第三步：组件中使用
function App() {
  return (
    <Provider store={store}>  {/* 注入 store */}
      <子组件 />
    </Provider>
  )
}

function 子组件() {
  const value = useSelector(s => s.counter.value) // 读
  const dispatch = useDispatch()                   // 写
  dispatch(increment())
}`}</pre>

        <h3>6. 和 Vue 写法对比</h3>
        <pre style={codeStyle}>{`// === Vue 2 + Vuex ===
// store.js
export default new Vuex.Store({
  state: { count: 0 },
  mutations: {
    increment(state) { state.count++ },
    incrementBy(state, amount) { state.count += amount },
  },
})

// 组件中
this.$store.commit('increment')
this.$store.commit('incrementBy', 10)
this.$store.state.count

// === React + RTK ===
// slice
const slice = createSlice({
  name: 'counter',
  initialState: { count: 0 },
  reducers: {
    increment: (state) => { state.count++ },
    incrementBy: (state, action) => { state.count += action.payload },
  },
})

// 组件中
dispatch(increment())
dispatch(incrementBy(10))
useSelector(s => s.counter.count)

// 核心区别：
// - Vuex 用字符串 'increment' → RTK 用函数 increment()
// - Vuex 分 mutations/actions → RTK 都写在 reducers 里
// - RTK 的 Slice 同时生成了 reducer + action creator`}</pre>
      </div>
    </Provider>
  )
}

// ===== 样式 =====
const displayStyle = {
  textAlign: 'center',
  padding: 20,
  background: '#fafafa',
  borderRadius: 8,
  margin: '12px 0',
}
const btnStyle = {
  padding: '6px 16px',
  border: 'none',
  borderRadius: 4,
  background: '#1890ff',
  color: '#fff',
  cursor: 'pointer',
  fontSize: 14,
}
const tipStyle = { color: '#999', fontSize: 12 }
const codeStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 13, overflow: 'auto' }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// Redux Toolkit 基础：全局状态管理（类比 Vue 的 Vuex）
import { configureStore, createSlice } from '@reduxjs/toolkit'
import { Provider, useSelector, useDispatch } from 'react-redux'

// ===== 第一步：创建 Slice（类比 Vuex 的一个 module） =====
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0, step: 1 },
  reducers: {
    // RTK 内部用 Immer，可以直接"修改" state（底层仍是不可变更新）
    increment: (state) => { state.value += state.step },
    decrement: (state) => { state.value -= state.step },
    // action.payload：传递的参数（类比 Vuex mutation 的 payload）
    incrementByAmount: (state, action) => {
      state.value += action.payload
    },
    reset: (state) => { state.value = 0 },
    setStep: (state, action) => { state.step = action.payload },
  },
})

// createSlice 自动生成 action creators
const { increment, decrement, incrementByAmount, reset, setStep } = counterSlice.actions

// ===== 第二步：创建 Store（类比 Vuex.Store） =====
const store = configureStore({
  reducer: { counter: counterSlice.reducer },
})

// ===== 展示组件 =====
function CounterDisplay() {
  // useSelector：从 store 读取数据（类比 this.$store.state.counter.value）
  const count = useSelector((state) => state.counter.value)
  const step = useSelector((state) => state.counter.step)
  return (
    <div style={{ textAlign: 'center', padding: 20 }}>
      <div style={{ fontSize: 48, fontWeight: 'bold', color: '#1890ff' }}>{count}</div>
      <div style={{ color: '#999', fontSize: 12 }}>步长：{step}</div>
    </div>
  )
}

// ===== 操作组件 =====
function CounterControls() {
  // useDispatch：获取 dispatch（类比 this.$store.commit）
  const dispatch = useDispatch()
  const step = useSelector((state) => state.counter.step)
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <button onClick={() => dispatch(decrement())}>-{step}</button>
      <button onClick={() => dispatch(increment())}>+{step}</button>
      <button onClick={() => dispatch(incrementByAmount(10))}>+10</button>
      <button onClick={() => dispatch(reset())}>重置</button>
      {[1, 5, 10].map((s) => (
        <button key={s} onClick={() => dispatch(setStep(s))}>
          步长{s}
        </button>
      ))}
    </div>
  )
}

// ===== 主组件：Provider 包裹（类比 new Vue({ store })） =====
function ReduxBasic() {
  return (
    <Provider store={store}>
      <CounterDisplay />
      <CounterControls />
    </Provider>
  )
}

// ========== 学习笔记 ==========
//
// 核心三步走：
// 1. createSlice → 定义 state + reducers，自动生成 actions
// 2. configureStore → 组合所有 slice 的 reducer
// 3. Provider + useSelector + useDispatch → 组件中读写 store
//
// 数据流（单向）：
// UI 触发 → dispatch(action) → reducer 处理 → state 更新 → UI 重渲染
//
// 和 Vuex 的核心区别：
// - Vuex 字符串 commit('increment') → RTK 函数调用 dispatch(increment())
// - Vuex 分 mutations(同步)/actions(异步) → RTK 的 reducers 只管同步，异步用 createAsyncThunk
// - RTK 用 Immer 库让你"直接修改" state，写法比手动 {...state, value: state.value+1} 简单
// - createSlice 一次性生成 reducer + action creator，不用手写 action type 字符串
//
// 什么时候用 Redux？
// - 多个不相关组件共享状态（Context 会嵌套地狱）
// - 需要可预测的状态变化（DevTools 时间旅行调试）
// - 复杂的异步逻辑（createAsyncThunk + extraReducers）`

export { ReduxBasic, code }

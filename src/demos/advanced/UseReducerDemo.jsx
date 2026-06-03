// useReducer：复杂状态管理（类比 Vuex mutations，但局部使用）
import { useReducer, useState } from 'react'

// ===== Reducer 函数：纯函数，接收 state + action，返回新 state =====
// 类比 Vuex 的 mutations：根据 type 决定怎么改状态
const formReducer = (state, action) => {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value }
    case 'SET_ERROR':
      return { ...state, errors: { ...state.errors, [action.field]: action.message } }
    case 'CLEAR_ERROR':
      return { ...state, errors: { ...state.errors, [action.field]: '' } }
    case 'RESET':
      return initialFormState
    case 'SUBMIT_START':
      return { ...state, isSubmitting: true }
    case 'SUBMIT_END':
      return { ...state, isSubmitting: false }
    default:
      return state
  }
}

const initialFormState = {
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  isSubmitting: false,
  errors: {
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  }
}

// ===== 简单计数器的 reducer（对比 useState）=====
const counterReducer = (state, action) => {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 }
    case 'DECREMENT':
      return { count: state.count - 1 }
    case 'ADD':
      return { count: state.count + action.payload }
    case 'RESET':
      return { count: 0 }
    default:
      return state
  }
}

function UseReducerDemo() {
  // ===== 1. 简单例子：计数器 =====
  const [counterState, counterDispatch] = useReducer(counterReducer, { count: 0 })

  // ===== 2. 复杂例子：表单 =====
  const [formState, dispatch] = useReducer(formReducer, initialFormState)
  const [submitResult, setSubmitResult] = useState('')

  const validateField = (field, value) => {
    switch (field) {
      case 'username':
        if (value.length < 2) dispatch({ type: 'SET_ERROR', field, message: '用户名至少2个字符' })
        else dispatch({ type: 'CLEAR_ERROR', field })
        break
      case 'email':
        if (!value.includes('@')) dispatch({ type: 'SET_ERROR', field, message: '请输入有效邮箱' })
        else dispatch({ type: 'CLEAR_ERROR', field })
        break
      case 'password':
        if (value.length < 6) dispatch({ type: 'SET_ERROR', field, message: '密码至少6位' })
        else dispatch({ type: 'CLEAR_ERROR', field })
        break
      case 'confirmPassword':
        if (value !== formState.password) dispatch({ type: 'SET_ERROR', field, message: '两次密码不一致' })
        else dispatch({ type: 'CLEAR_ERROR', field })
        break
      default:
        break
    }
  }

  const handleFieldChange = (field, value) => {
    dispatch({ type: 'SET_FIELD', field, value })
    validateField(field, value)
  }

  const handleSubmit = () => {
    dispatch({ type: 'SUBMIT_START' })
    setTimeout(() => {
      dispatch({ type: 'SUBMIT_END' })
      setSubmitResult(`提交成功！用户名：${formState.username}，邮箱：${formState.email}`)
    }, 1000)
  }

  const hasErrors = Object.values(formState.errors).some(e => e !== '')
  const isEmpty = !formState.username || !formState.email || !formState.password || !formState.confirmPassword

  return (
    <div>
      <h3>1. useReducer 基础 — 计数器（对比 useState）</h3>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
        <button onClick={() => counterDispatch({ type: 'DECREMENT' })} style={btnStyle}>-1</button>
        <span style={{ fontSize: 18, fontWeight: 'bold', minWidth: 30, textAlign: 'center' }}>
          {counterState.count}
        </span>
        <button onClick={() => counterDispatch({ type: 'INCREMENT' })} style={btnStyle}>+1</button>
        <button onClick={() => counterDispatch({ type: 'ADD', payload: 10 })} style={btnStyle}>+10</button>
        <button onClick={() => counterDispatch({ type: 'RESET' })} style={btnStyle}>重置</button>
      </div>
      <pre style={codeStyle}>{`// useState 版本：
const [count, setCount] = useState(0)
setCount(count + 1)       // 直接改
setCount(count + 10)      // 逻辑散落各处

// useReducer 版本：
const [state, dispatch] = useReducer(reducer, { count: 0 })
dispatch({ type: 'INCREMENT' })   // 意图清晰
dispatch({ type: 'ADD', payload: 10 })  // 行为集中在 reducer`}</pre>
      <p style={tipStyle}>
        简单状态用 useState 就够了，useReducer 在状态逻辑复杂时更有优势
      </p>

      <h3>2. useReducer 实战 — 注册表单</h3>
      <p style={tipStyle}>4 个字段 + 4 个错误状态 + 提交状态 = 用 useState 要写 9 个，用 useReducer 只需 1 个</p>
      <div style={{ maxWidth: 400 }}>
        {[
          { field: 'username', label: '用户名', type: 'text', placeholder: '至少2个字符' },
          { field: 'email', label: '邮箱', type: 'email', placeholder: 'xxx@example.com' },
          { field: 'password', label: '密码', type: 'password', placeholder: '至少6位' },
          { field: 'confirmPassword', label: '确认密码', type: 'password', placeholder: '再输一次' },
        ].map(({ field, label, type, placeholder }) => (
          <div key={field} style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', fontSize: 13, marginBottom: 4 }}>{label}</label>
            <input
              type={type}
              value={formState[field]}
              onChange={(e) => handleFieldChange(field, e.target.value)}
              placeholder={placeholder}
              style={{ ...inputStyle, width: '100%', boxSizing: 'border-box' }}
            />
            {formState.errors[field] && (
              <span style={{ color: '#ff4d4f', fontSize: 12 }}>{formState.errors[field]}</span>
            )}
          </div>
        ))}
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={handleSubmit}
            disabled={hasErrors || isEmpty || formState.isSubmitting}
            style={{ ...btnStyle, background: '#1890ff', color: '#fff', opacity: (hasErrors || isEmpty) ? 0.5 : 1 }}
          >
            {formState.isSubmitting ? '提交中...' : '注册'}
          </button>
          <button onClick={() => dispatch({ type: 'RESET' })} style={btnStyle}>重置</button>
        </div>
      </div>
      {submitResult && <p style={{ color: '#52c41a', marginTop: 8 }}>{submitResult}</p>}

      <h3>3. dispatch + action 模式详解</h3>
      <pre style={codeStyle}>{`// action 的结构：{ type: '做什么', ...附加数据 }
dispatch({ type: 'SET_FIELD', field: 'username', value: '张三' })
dispatch({ type: 'SET_ERROR', field: 'email', message: '格式不对' })
dispatch({ type: 'RESET' })

// reducer 是纯函数：(旧state, action) => 新state
// 所有状态变化逻辑集中在 reducer 里，容易调试和测试`}</pre>

      <h3>4. useState vs useReducer 选择指南</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 13, width: '100%' }}>
        <thead>
          <tr>
            <th style={thStyle}>场景</th>
            <th style={thStyle}>推荐</th>
            <th style={thStyle}>原因</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>单个布尔/数字/字符串</td><td style={tdStyle}>useState</td><td style={tdStyle}>简单直接</td></tr>
          <tr><td style={tdStyle}>多个相关联的状态</td><td style={tdStyle}>useReducer</td><td style={tdStyle}>一个 dispatch 改多个值</td></tr>
          <tr><td style={tdStyle}>状态变化逻辑复杂</td><td style={tdStyle}>useReducer</td><td style={tdStyle}>逻辑集中，好维护</td></tr>
          <tr><td style={tdStyle}>下一个状态依赖上一个状态</td><td style={tdStyle}>useReducer</td><td style={tdStyle}>reducer 参数就是当前 state</td></tr>
          <tr><td style={tdStyle}>需要 Context 全局共享</td><td style={tdStyle}>useReducer</td><td style={tdStyle}>dispatch 比 setState 更适合传递</td></tr>
        </tbody>
      </table>

      <h3>5. Vue 对比</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr>
            <th style={thStyle}>React useReducer</th>
            <th style={thStyle}>Vue 2 (Vuex)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>reducer(state, action)</td><td style={tdStyle}>mutations(state, payload)</td></tr>
          <tr><td style={tdStyle}>dispatch({'{type, payload}'})</td><td style={tdStyle}>commit('TYPE', payload)</td></tr>
          <tr><td style={tdStyle}>组件内局部使用</td><td style={tdStyle}>全局 store</td></tr>
          <tr><td style={tdStyle}>可配合 Context 做全局</td><td style={tdStyle}>天然全局</td></tr>
        </tbody>
      </table>
      <p style={tipStyle}>
        关键区别：Vuex 是全局状态管理，useReducer 默认是组件内局部的，但配合 Context 可以变成全局方案
      </p>
    </div>
  )
}

const tipStyle = { color: '#999', fontSize: 12 }
const inputStyle = { padding: '6px 12px', fontSize: 14, border: '1px solid #d9d9d9', borderRadius: 4 }
const btnStyle = { border: '1px solid #d9d9d9', padding: '4px 12px', borderRadius: 4, cursor: 'pointer', background: '#fff' }
const codeStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 13, overflow: 'auto' }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// useReducer：复杂状态管理（类比 Vuex mutations，但局部使用）
import { useReducer, useState } from 'react'

// Reducer 函数：纯函数，(state, action) => newState
// 类比 Vuex 的 mutations
const formReducer = (state, action) => {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value }
    case 'SET_ERROR':
      return { ...state, errors: { ...state.errors, [action.field]: action.message } }
    case 'CLEAR_ERROR':
      return { ...state, errors: { ...state.errors, [action.field]: '' } }
    case 'RESET':
      return initialFormState
    case 'SUBMIT_START':
      return { ...state, isSubmitting: true }
    case 'SUBMIT_END':
      return { ...state, isSubmitting: false }
    default:
      return state
  }
}

const initialFormState = {
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  isSubmitting: false,
  errors: { username: '', email: '', password: '', confirmPassword: '' }
}

function UseReducerDemo() {
  const [formState, dispatch] = useReducer(formReducer, initialFormState)

  const handleFieldChange = (field, value) => {
    dispatch({ type: 'SET_FIELD', field, value })
    // 验证逻辑...
  }

  const handleSubmit = () => {
    dispatch({ type: 'SUBMIT_START' })
    setTimeout(() => {
      dispatch({ type: 'SUBMIT_END' })
    }, 1000)
  }

  return (
    <div>
      <input
        value={formState.username}
        onChange={e => handleFieldChange('username', e.target.value)}
      />
      {formState.errors.username && <span>{formState.errors.username}</span>}
      <button onClick={handleSubmit}>
        {formState.isSubmitting ? '提交中...' : '注册'}
      </button>
      <button onClick={() => dispatch({ type: 'RESET' })}>重置</button>
    </div>
  )
}

// ===== 学习笔记 =====
//
// 1. useReducer 语法：
//    const [state, dispatch] = useReducer(reducer, initialState)
//    - state：当前状态
//    - dispatch：发送 action 的函数
//    - reducer：(state, action) => newState 的纯函数
//
// 2. action 的结构：
//    { type: '做什么', ...附加数据 }
//    dispatch({ type: 'SET_FIELD', field: 'email', value: 'a@b.com' })
//
// 3. useState vs useReducer：
//    - 单个值 → useState
//    - 多个相关状态 + 复杂逻辑 → useReducer
//    - 表单（多字段+验证+提交）是 useReducer 的经典场景
//
// 4. 与 Vuex 的对比：
//    React: dispatch({ type: 'SET_FIELD', field: 'name', value: '张三' })
//    Vuex:  commit('SET_FIELD', { field: 'name', value: '张三' })
//    区别：useReducer 是组件级的，Vuex 是全局的
//    但 useReducer + Context 可以实现全局状态管理
//
// 5. 为什么 reducer 必须是纯函数：
//    - 相同输入必须返回相同输出
//    - 不能有副作用（不能发请求、不能改外部变量）
//    - 好处：可预测、可测试、可时间旅行调试`

export { UseReducerDemo, code }

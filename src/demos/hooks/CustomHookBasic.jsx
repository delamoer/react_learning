// 自定义 Hook：把组件中可复用的逻辑抽离成函数
// 规则：函数名必须以 use 开头，内部可以调用其他 Hook
import { useState } from 'react'

// ===== 自定义 Hook：计数器逻辑 =====
function useCounter(initialValue = 0, step = 1) {
  const [count, setCount] = useState(initialValue)

  const increment = () => setCount(prev => prev + step)
  const decrement = () => setCount(prev => prev - step)
  const reset = () => setCount(initialValue)

  return { count, increment, decrement, reset }
}

// ===== 自定义 Hook：开关状态 =====
function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue)

  const toggle = () => setValue(prev => !prev)
  const setTrue = () => setValue(true)
  const setFalse = () => setValue(false)

  return { value, toggle, setTrue, setFalse }
}

// ===== 自定义 Hook：表单输入 =====
function useInput(initialValue = '') {
  const [value, setValue] = useState(initialValue)

  const onChange = (e) => setValue(e.target.value)
  const reset = () => setValue(initialValue)

  // 返回的对象可以直接展开到 input 上
  return { value, onChange, reset }
}

// 主 Demo
function CustomHookBasic() {
  // 使用自定义 Hook（跟用 useState 一样自然）
  const counter1 = useCounter(0, 1)
  const counter2 = useCounter(100, 10)
  const modal = useToggle(false)
  const darkMode = useToggle(false)
  const nameInput = useInput('')
  const emailInput = useInput('')

  return (
    <div>
      <h3>1. 什么是自定义 Hook？</h3>
      <p style={tipStyle}>
        就是一个以 <strong>use</strong> 开头的函数，里面可以用 useState、useEffect 等。<br />
        目的：把可复用的逻辑从组件中抽出来，多个组件共享。
      </p>

      <h3>2. useCounter — 计数器逻辑复用</h3>
      <div style={{ display: 'flex', gap: 24 }}>
        <div>
          <p>计数器1（步长1）：{counter1.count}</p>
          <button onClick={counter1.increment}>+1</button>{' '}
          <button onClick={counter1.decrement}>-1</button>{' '}
          <button onClick={counter1.reset}>重置</button>
        </div>
        <div>
          <p>计数器2（步长10，初始100）：{counter2.count}</p>
          <button onClick={counter2.increment}>+10</button>{' '}
          <button onClick={counter2.decrement}>-10</button>{' '}
          <button onClick={counter2.reset}>重置</button>
        </div>
      </div>
      <p style={tipStyle}>同一个 Hook 用两次，各自独立互不影响</p>

      <h3>3. useToggle — 开关逻辑复用</h3>
      <div style={{ marginBottom: 8 }}>
        <button onClick={modal.toggle}>
          {modal.value ? '关闭弹窗' : '打开弹窗'}
        </button>
        {modal.value && (
          <div style={modalStyle}>
            <p>我是弹窗内容！</p>
            <button onClick={modal.setFalse}>关闭</button>
          </div>
        )}
      </div>
      <div>
        <button onClick={darkMode.toggle}>
          深色模式：{darkMode.value ? '开' : '关'}
        </button>
      </div>

      <h3>4. useInput — 表单逻辑复用</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <input {...nameInput} placeholder="姓名" style={inputStyle} />
        <input {...emailInput} placeholder="邮箱" style={inputStyle} />
        <p style={tipStyle}>
          {'{ ...nameInput }'} 展开后等于 value={'{nameInput.value}'} onChange={'{nameInput.onChange}'}
        </p>
        <button onClick={() => { nameInput.reset(); emailInput.reset() }}>重置表单</button>
      </div>

      <h3>5. 自定义 Hook 的规则</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            <th style={thStyle}>规则</th>
            <th style={thStyle}>原因</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>必须以 use 开头</td><td style={tdStyle}>React 靠命名判断是不是 Hook</td></tr>
          <tr><td style={tdStyle}>内部可以调用其他 Hook</td><td style={tdStyle}>普通函数不行</td></tr>
          <tr><td style={tdStyle}>每次调用状态独立</td><td style={tdStyle}>useCounter() 两次 = 两个独立的 count</td></tr>
          <tr><td style={tdStyle}>不能在条件/循环里调用</td><td style={tdStyle}>跟所有 Hook 规则一样</td></tr>
        </tbody>
      </table>

      <h3>6. Vue 对比</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            <th style={thStyle}>Vue 2</th>
            <th style={thStyle}>Vue 3</th>
            <th style={thStyle}>React</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>Mixin（有命名冲突）</td><td style={tdStyle}>Composable（useXxx）</td><td style={tdStyle}>自定义 Hook（useXxx）</td></tr>
        </tbody>
      </table>
      <p style={tipStyle}>
        Vue 3 的 Composable 和 React 自定义 Hook 几乎是一个思路，
        都是"把逻辑抽成 use 开头的函数"。
      </p>
    </div>
  )
}

const tipStyle = { color: '#999', fontSize: 12 }
const inputStyle = { padding: '6px 12px', fontSize: 14, border: '1px solid #d9d9d9', borderRadius: 4, width: 200 }
const modalStyle = { marginTop: 8, padding: 16, border: '1px solid #e8e8e8', borderRadius: 8, background: '#fafafa', width: 'fit-content' }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// 自定义 Hook：把可复用的逻辑抽离成函数
import { useState } from 'react'

// 自定义 Hook：计数器
function useCounter(initialValue = 0, step = 1) {
  const [count, setCount] = useState(initialValue)
  const increment = () => setCount(prev => prev + step)
  const decrement = () => setCount(prev => prev - step)
  const reset = () => setCount(initialValue)
  return { count, increment, decrement, reset }
}

// 自定义 Hook：开关
function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue)
  const toggle = () => setValue(prev => !prev)
  const setTrue = () => setValue(true)
  const setFalse = () => setValue(false)
  return { value, toggle, setTrue, setFalse }
}

// 自定义 Hook：表单输入
function useInput(initialValue = '') {
  const [value, setValue] = useState(initialValue)
  const onChange = (e) => setValue(e.target.value)
  const reset = () => setValue(initialValue)
  return { value, onChange, reset }
}

// 使用
function CustomHookBasic() {
  const counter = useCounter(0, 1)
  const modal = useToggle(false)
  const nameInput = useInput('')

  return (
    <div>
      <p>{counter.count}</p>
      <button onClick={counter.increment}>+1</button>

      <button onClick={modal.toggle}>弹窗</button>
      {modal.value && <div>弹窗内容</div>}

      {/* 展开直接用 */}
      <input {...nameInput} placeholder="姓名" />
    </div>
  )
}

// 规则：
// 1. 必须 use 开头
// 2. 内部可调用其他 Hook
// 3. 每次调用状态独立
//
// Vue 对比：
// Vue 2 Mixin → 有命名冲突
// Vue 3 Composable（useXxx） → 跟 React 自定义 Hook 思路一致`

export { CustomHookBasic, code }

// useRef 存值：跨渲染保持数据但不触发重新渲染
import { useRef, useState } from 'react'

function UseRefValue() {
  const [count, setCount] = useState(0)

  // useRef 也能存普通值（不仅仅是 DOM）
  // 和 useState 的区别：改 ref 不会触发重新渲染
  const renderCount = useRef(0)
  const prevCount = useRef(0)
  const timerRef = useRef(null)
  const [isRunning, setIsRunning] = useState(false)

  // 每次渲染时记录渲染次数
  renderCount.current += 1

  // 记录上一次的 count 值
  const handleAdd = () => {
    prevCount.current = count
    setCount(count + 1)
  }

  // 定时器示例：用 ref 保存 timer id
  const handleStart = () => {
    if (timerRef.current) return
    setIsRunning(true)
    timerRef.current = setInterval(() => {
      setCount(prev => prev + 1)
    }, 1000)
  }

  const handleStop = () => {
    clearInterval(timerRef.current)
    timerRef.current = null
    setIsRunning(false)
  }

  return (
    <div>
      <h3>1. 记录渲染次数</h3>
      <p>组件已渲染 <strong>{renderCount.current}</strong> 次</p>
      <button onClick={() => setCount(count)}>触发渲染（不改值）</button>
      <p style={tipStyle}>
        如果用 useState 存渲染次数，修改它又会导致新的渲染 → 死循环！<br />
        useRef 修改 .current 不会触发渲染，所以安全
      </p>

      <h3>2. 记录上一次的值</h3>
      <p>当前 count：{count}，上一次：{prevCount.current}</p>
      <button onClick={handleAdd}>count + 1</button>
      <p style={tipStyle}>
        ref 在渲染之间保持值，但改它不会导致页面更新
      </p>

      <h3>3. 保存定时器 ID（最实用的场景）</h3>
      <p>自动计数：{count}</p>
      <button onClick={handleStart} disabled={isRunning} style={isRunning ? disabledBtn : normalBtn}>
        开始
      </button>{' '}
      <button onClick={handleStop} disabled={!isRunning} style={!isRunning ? disabledBtn : normalBtn}>
        停止
      </button>{' '}
      <button onClick={() => { handleStop(); setCount(0) }}>重置</button>
      <p style={tipStyle}>
        定时器 ID 存在 ref 里，停止时才能正确 clearInterval。<br />
        不能用 useState，因为 set 后拿不到最新值（异步更新的坑）
      </p>

      <h3>4. useState vs useRef 对比</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            <th style={thStyle}></th>
            <th style={thStyle}>useState</th>
            <th style={thStyle}>useRef</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>修改后</td><td style={tdStyle}>触发重新渲染</td><td style={tdStyle}>不触发渲染</td></tr>
          <tr><td style={tdStyle}>读取方式</td><td style={tdStyle}>直接读变量</td><td style={tdStyle}>读 .current</td></tr>
          <tr><td style={tdStyle}>适合存</td><td style={tdStyle}>要显示在页面上的数据</td><td style={tdStyle}>DOM引用、定时器ID、上一次的值</td></tr>
          <tr><td style={tdStyle}>Vue 类比</td><td style={tdStyle}>data</td><td style={tdStyle}>没有直接对应（类似不在 data 里的实例属性）</td></tr>
        </tbody>
      </table>

      <h3>5. 一句话判断用哪个</h3>
      <p style={warnStyle}>
        数据变了要不要更新页面？<br />
        <strong>要更新</strong> → useState<br />
        <strong>不更新</strong> → useRef
      </p>
    </div>
  )
}

const tipStyle = { color: '#999', fontSize: 12 }
const warnStyle = { color: '#1890ff', fontSize: 14, background: '#e6f7ff', padding: 12, borderRadius: 4 }
const normalBtn = { padding: '4px 12px', cursor: 'pointer' }
const disabledBtn = { padding: '4px 12px', cursor: 'not-allowed', opacity: 0.5 }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// useRef 存值：跨渲染保持数据但不触发重新渲染
import { useRef, useState } from 'react'

function UseRefValue() {
  const [count, setCount] = useState(0)

  // 存渲染次数（用 useState 会死循环）
  const renderCount = useRef(0)
  renderCount.current += 1

  // 存上一次的值
  const prevCount = useRef(0)
  const handleAdd = () => {
    prevCount.current = count  // 先记住旧值
    setCount(count + 1)
  }

  // 存定时器 ID（最实用）
  const timerRef = useRef(null)
  const handleStart = () => {
    timerRef.current = setInterval(() => {
      setCount(prev => prev + 1)
    }, 1000)
  }
  const handleStop = () => {
    clearInterval(timerRef.current)
    timerRef.current = null
  }

  return (
    <div>
      <p>渲染次数：{renderCount.current}</p>
      <p>当前：{count}，上一次：{prevCount.current}</p>
      <button onClick={handleAdd}>+1</button>
      <button onClick={handleStart}>开始</button>
      <button onClick={handleStop}>停止</button>
    </div>
  )
}

// useState vs useRef：
// useState → 改了会重新渲染（用于页面上要显示的数据）
// useRef   → 改了不渲染（用于 DOM、定时器ID、上次值等）
//
// 判断标准：数据变了要不要更新页面？
// 要 → useState
// 不要 → useRef`

export { UseRefValue, code }

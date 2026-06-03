// 兄弟组件通信：状态提升（Lifting State Up）
// 两个兄弟组件不能直接通信，解决方法是把共享状态提升到它们的共同父组件
import { useState } from 'react'

// 兄弟组件 A：温度输入（摄氏度）
function CelsiusInput({ value, onChange }) {
  return (
    <div style={inputGroup}>
      <label>摄氏度 (°C)</label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={inputStyle}
      />
    </div>
  )
}

// 兄弟组件 B：温度输入（华氏度）
function FahrenheitInput({ value, onChange }) {
  return (
    <div style={inputGroup}>
      <label>华氏度 (°F)</label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={inputStyle}
      />
    </div>
  )
}

// 兄弟组件 C：温度展示
function TemperatureDisplay({ celsius }) {
  const c = parseFloat(celsius)
  let message = ''
  if (isNaN(c)) {
    message = '请输入温度'
  } else if (c >= 100) {
    message = '🔥 水会沸腾！'
  } else if (c <= 0) {
    message = '🧊 水会结冰！'
  } else {
    message = '💧 水是液态的'
  }
  return <p style={{ fontSize: 18 }}>{message}</p>
}

// 父组件：持有共享状态，分发给兄弟们
function LiftStateUp() {
  // 状态提升到父组件：这是唯一的数据源
  const [celsius, setCelsius] = useState('')

  // 转换函数
  const toFahrenheit = (c) => {
    const num = parseFloat(c)
    if (isNaN(num)) return ''
    return ((num * 9 / 5) + 32).toFixed(1)
  }

  const fromFahrenheit = (f) => {
    const num = parseFloat(f)
    if (isNaN(num)) return ''
    return ((num - 32) * 5 / 9).toFixed(1)
  }

  return (
    <div>
      <h3>场景：两个输入框同步</h3>
      <p style={tipStyle}>
        摄氏度和华氏度要联动——改一个另一个跟着变。<br />
        两个 input 是兄弟组件，不能直接通信。
      </p>

      <div style={{ display: 'flex', gap: 24, margin: '16px 0' }}>
        <CelsiusInput
          value={celsius}
          onChange={(val) => setCelsius(val)}
        />
        <FahrenheitInput
          value={toFahrenheit(celsius)}
          onChange={(val) => setCelsius(fromFahrenheit(val))}
        />
      </div>

      <TemperatureDisplay celsius={celsius} />

      <h3>原理图</h3>
      <pre style={codeStyle}>{`        ┌─ 父组件（持有 celsius state）─┐
        │                                │
        │  celsius      toFahrenheit()   │
        │    ↓                ↓          │
   ┌────┴────┐        ┌──────┴──────┐   │
   │ 摄氏输入 │        │  华氏输入   │   │
   └────┬────┘        └──────┬──────┘   │
        │                    │           │
    onChange              onChange        │
    setCelsius()     setCelsius(转换)    │
        │                    │           │
        └────────→ 父组件 ←──┘           │
                     │                   │
                     ↓                   │
              TemperatureDisplay          │
              （读取 celsius）            │
        └────────────────────────────────┘

兄弟之间不直接通信！
所有数据流经父组件，单向数据流。`}</pre>

      <h3>核心模式</h3>
      <p style={warnStyle}>
        <strong>状态提升 = 把兄弟组件要共享的 state 放到它们的最近公共父组件里</strong><br /><br />
        然后通过 props 往下传数据，通过回调函数往上传修改。
      </p>

      <h3>Vue 对比</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            <th style={thStyle}>Vue 2 方案</th>
            <th style={thStyle}>React 方案</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>EventBus（$emit + $on）</td><td style={tdStyle}>状态提升到父组件</td></tr>
          <tr><td style={tdStyle}>Vuex store</td><td style={tdStyle}>Redux / Context（复杂场景）</td></tr>
          <tr><td style={tdStyle}>父组件做中间人</td><td style={tdStyle}>一样，但 React 更推荐这种方式</td></tr>
        </tbody>
      </table>
      <p style={tipStyle}>
        React 没有 EventBus，官方推荐的方式就是状态提升。<br />
        只有组件层级太深时才考虑用 Context 或 Redux。
      </p>
    </div>
  )
}

const inputGroup = { display: 'flex', flexDirection: 'column', gap: 4 }
const inputStyle = { padding: '6px 12px', fontSize: 16, width: 120 }
const tipStyle = { color: '#999', fontSize: 12 }
const warnStyle = { color: '#1890ff', fontSize: 14, background: '#e6f7ff', padding: 12, borderRadius: 4 }
const codeStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 12, lineHeight: 1.5 }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// 兄弟组件通信：状态提升（Lifting State Up）
import { useState } from 'react'

// 兄弟组件 A：摄氏度输入
function CelsiusInput({ value, onChange }) {
  return (
    <div>
      <label>摄氏度 (°C)</label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

// 兄弟组件 B：华氏度输入
function FahrenheitInput({ value, onChange }) {
  return (
    <div>
      <label>华氏度 (°F)</label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

// 兄弟组件 C：状态展示
function TemperatureDisplay({ celsius }) {
  const c = parseFloat(celsius)
  if (c >= 100) return <p>🔥 水会沸腾！</p>
  if (c <= 0) return <p>🧊 水会结冰！</p>
  return <p>💧 水是液态的</p>
}

// 父组件：持有共享状态
function LiftStateUp() {
  const [celsius, setCelsius] = useState('')

  const toFahrenheit = (c) => ((parseFloat(c) * 9 / 5) + 32).toFixed(1)
  const fromFahrenheit = (f) => ((parseFloat(f) - 32) * 5 / 9).toFixed(1)

  return (
    <div>
      <CelsiusInput
        value={celsius}
        onChange={(val) => setCelsius(val)}
      />
      <FahrenheitInput
        value={toFahrenheit(celsius)}
        onChange={(val) => setCelsius(fromFahrenheit(val))}
      />
      <TemperatureDisplay celsius={celsius} />
    </div>
  )
}

// 状态提升 = 共享 state 放到最近公共父组件
// 数据通过 props 往下流，修改通过回调往上传
//
// Vue 对比：
// Vue 用 EventBus 或 Vuex 做兄弟通信
// React 推荐状态提升，复杂场景用 Context/Redux`

export { LiftStateUp, code }

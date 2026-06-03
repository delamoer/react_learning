// useRef 基础：获取 DOM 元素（类比 Vue 的 this.$refs）
import { useRef } from 'react'

function UseRefBasic() {
  // 1. 创建 ref 对象
  const inputRef = useRef(null)
  const pRef = useRef(null)

  // 2. 通过 ref.current 访问真实 DOM
  const handleFocus = () => {
    inputRef.current.focus()
  }

  const handleChangeColor = () => {
    pRef.current.style.color = 'red'
    pRef.current.style.fontWeight = 'bold'
  }

  const handleGetValue = () => {
    alert('输入框的值：' + inputRef.current.value)
  }

  return (
    <div>
      <h3>1. 获取 DOM 元素</h3>
      <input ref={inputRef} type="text" placeholder="试试下面的按钮" style={inputStyle} />
      <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
        <button onClick={handleFocus}>聚焦输入框</button>
        <button onClick={handleGetValue}>获取输入框的值</button>
      </div>
      <p style={tipStyle}>
        useRef(null) 创建引用 → ref={'{inputRef}'} 挂到 DOM → inputRef.current 就是真实 DOM 节点
      </p>

      <h3>2. 操作 DOM 样式</h3>
      <p ref={pRef}>这段文字会变红</p>
      <button onClick={handleChangeColor}>变红加粗</button>
      <p style={tipStyle}>
        ref.current 就是原生 DOM 元素，可以调用任何原生 API
      </p>

      <h3>3. useRef 三步走</h3>
      <pre style={codeStyle}>{`// 第一步：创建
const inputRef = useRef(null)

// 第二步：挂载到 JSX 元素上
<input ref={inputRef} />

// 第三步：通过 .current 使用
inputRef.current.focus()
inputRef.current.value
inputRef.current.style.color = 'red'`}</pre>

      <h3>4. Vue 对比</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            <th style={thStyle}>Vue 2</th>
            <th style={thStyle}>React</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>{'<input ref="myInput" />'}</td><td style={tdStyle}>{'<input ref={myInputRef} />'}</td></tr>
          <tr><td style={tdStyle}>this.$refs.myInput</td><td style={tdStyle}>myInputRef.current</td></tr>
          <tr><td style={tdStyle}>字符串引用</td><td style={tdStyle}>对象引用（.current 属性）</td></tr>
        </tbody>
      </table>

      <h3>5. 什么时候用 useRef 获取 DOM？</h3>
      <ul style={{ fontSize: 13, color: '#666' }}>
        <li>聚焦输入框（最常见）</li>
        <li>滚动到某个位置</li>
        <li>测量元素尺寸</li>
        <li>集成第三方 DOM 库（如图表库）</li>
      </ul>
      <p style={warnStyle}>
        大部分场景不需要直接操作 DOM！React 的核心思想是用 state 驱动 UI。<br />
        只有 state 做不到的事情（如聚焦、滚动）才用 ref。
      </p>
    </div>
  )
}

const inputStyle = { padding: '6px 12px', fontSize: 14, width: 240 }
const tipStyle = { color: '#999', fontSize: 12 }
const warnStyle = { color: '#d4380d', fontSize: 13, background: '#fff2e8', padding: 8, borderRadius: 4 }
const codeStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 13 }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// useRef 基础：获取 DOM 元素（类比 Vue 的 this.$refs）
import { useRef } from 'react'

function UseRefBasic() {
  // 1. 创建 ref 对象
  const inputRef = useRef(null)
  const pRef = useRef(null)

  // 2. 通过 ref.current 访问真实 DOM
  const handleFocus = () => {
    inputRef.current.focus()
  }

  const handleChangeColor = () => {
    pRef.current.style.color = 'red'
    pRef.current.style.fontWeight = 'bold'
  }

  const handleGetValue = () => {
    alert('输入框的值：' + inputRef.current.value)
  }

  return (
    <div>
      <h3>1. 获取 DOM 元素</h3>
      <input ref={inputRef} type="text" placeholder="试试下面的按钮" />
      <button onClick={handleFocus}>聚焦输入框</button>
      <button onClick={handleGetValue}>获取输入框的值</button>

      <h3>2. 操作 DOM 样式</h3>
      <p ref={pRef}>这段文字会变红</p>
      <button onClick={handleChangeColor}>变红加粗</button>
    </div>
  )
}

// 三步走：
// 1. const ref = useRef(null)     ← 创建
// 2. <input ref={ref} />          ← 挂载
// 3. ref.current.focus()          ← 使用
//
// Vue 对比：
// <input ref="myInput" />  +  this.$refs.myInput
// → <input ref={myRef} />  +  myRef.current
//
// 注意：大部分场景用 state 驱动 UI，
// 只有聚焦、滚动、测量尺寸等才需要 ref 操作 DOM`

export { UseRefBasic, code }

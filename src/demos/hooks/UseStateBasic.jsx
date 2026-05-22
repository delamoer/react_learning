// useState 基础：让组件拥有自己的状态（类比 Vue 的 data）
import { useState } from 'react'

function UseStateBasic() {
  // useState(初始值) 返回 [当前值, 修改函数]
  // 类比 Vue：data() { return { count: 0 } }
  const [count, setCount] = useState(0)
  const [name, setName] = useState('小明')
  const [isShow, setIsShow] = useState(true)

  return (
    <div>
      <h3>1. 计数器（最经典的 useState 例子）</h3>
      <p>当前计数：{count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>{' '}
      <button onClick={() => setCount(count - 1)}>-1</button>{' '}
      <button onClick={() => setCount(0)}>重置</button>
      <p style={tipStyle}>
        调用 setCount → state 变化 → 组件重新渲染 → 页面更新
      </p>

      <h3>2. 字符串状态</h3>
      <p>姓名：{name}</p>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={inputStyle}
      />
      <p style={tipStyle}>
        input 的 value 绑定 state，onChange 更新 state（类比 Vue 的 v-model）
      </p>

      <h3>3. 布尔值状态（显示/隐藏）</h3>
      <button onClick={() => setIsShow(!isShow)}>
        {isShow ? '隐藏' : '显示'}
      </button>
      {isShow && <p style={{ color: 'green' }}>我出现了！</p>}
      <p style={tipStyle}>
        Vue 用 v-show / v-if，React 用 state + 条件渲染
      </p>

      <h3>4. useState 语法拆解</h3>
      <pre style={codeStyle}>{`const [count, setCount] = useState(0)
//      ↑        ↑                  ↑
//    当前值   修改函数           初始值

// 修改方式：
setCount(5)           // 直接设新值
setCount(count + 1)   // 基于当前值计算`}</pre>

      <h3>5. Vue 对比</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            <th style={thStyle}>Vue 2</th>
            <th style={thStyle}>React</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>data() {'{return {count: 0}}'}</td><td style={tdStyle}>const [count, setCount] = useState(0)</td></tr>
          <tr><td style={tdStyle}>this.count = 5</td><td style={tdStyle}>setCount(5)</td></tr>
          <tr><td style={tdStyle}>this.count++</td><td style={tdStyle}>setCount(count + 1)</td></tr>
          <tr><td style={tdStyle}>v-model="name"</td><td style={tdStyle}>value={'{name}'} onChange={'{(e) => setName(e.target.value)}'}</td></tr>
        </tbody>
      </table>
    </div>
  )
}

const tipStyle = { color: '#999', fontSize: 12 }
const inputStyle = { padding: '4px 8px', fontSize: 14 }
const codeStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 13 }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// useState 基础：让组件拥有自己的状态（类比 Vue 的 data）
import { useState } from 'react'

function UseStateBasic() {
  // useState(初始值) 返回 [当前值, 修改函数]
  // 类比 Vue：data() { return { count: 0 } }
  const [count, setCount] = useState(0)
  const [name, setName] = useState('小明')
  const [isShow, setIsShow] = useState(true)

  return (
    <div>
      <h3>1. 计数器</h3>
      <p>当前计数：{count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count - 1)}>-1</button>
      <button onClick={() => setCount(0)}>重置</button>

      <h3>2. 字符串状态</h3>
      <p>姓名：{name}</p>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {/* value + onChange = Vue 的 v-model */}

      <h3>3. 布尔值（显示/隐藏）</h3>
      <button onClick={() => setIsShow(!isShow)}>
        {isShow ? '隐藏' : '显示'}
      </button>
      {isShow && <p>我出现了！</p>}
    </div>
  )
}

// useState 语法：
// const [值, set函数] = useState(初始值)
//
// 核心：调用 set 函数 → state 变化 → 组件重新渲染
//
// Vue 对比：
// data() { return { count: 0 } }  →  useState(0)
// this.count = 5                   →  setCount(5)
// v-model="name"                   →  value={name} + onChange`

export { UseStateBasic, code }

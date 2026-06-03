// useEffect 基础：在组件渲染后执行副作用
// 类比 Vue 的 mounted + watch + beforeDestroy 的合体
import { useEffect, useState } from 'react'

function UseEffectBasic() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('React')

  // 1. 每次渲染后都执行（没有依赖数组）
  // 类比 Vue 的 updated，很少用
  useEffect(() => {
    console.log('【无依赖】每次渲染都执行，count =', count)
  })

  // 2. 只在首次渲染后执行一次（空数组 []）
  // 类比 Vue 的 mounted
  useEffect(() => {
    console.log('【空数组】只执行一次，组件挂载了！')
  }, [])

  // 3. 依赖项变化时执行（类比 Vue 的 watch）
  useEffect(() => {
    console.log('【依赖 count】count 变了：', count)
    document.title = `计数：${count}`
  }, [count])

  return (
    <div>
      <h3>1. 三种用法（打开控制台 F12 看 log）</h3>
      <p>count: {count}</p>
      <button onClick={() => setCount(count + 1)}>count + 1</button>{' '}
      <input value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />

      <p style={tipStyle}>
        点击按钮和输入框，观察控制台三种 useEffect 的触发时机
      </p>

      <h3>2. 三种依赖数组对比</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            <th style={thStyle}>写法</th>
            <th style={thStyle}>执行时机</th>
            <th style={thStyle}>Vue 类比</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={tdStyle}>useEffect(fn)</td>
            <td style={tdStyle}>每次渲染后</td>
            <td style={tdStyle}>updated（很少用）</td>
          </tr>
          <tr>
            <td style={tdStyle}>useEffect(fn, [])</td>
            <td style={tdStyle}>只在挂载时执行一次</td>
            <td style={tdStyle}>mounted</td>
          </tr>
          <tr>
            <td style={tdStyle}>useEffect(fn, [a, b])</td>
            <td style={tdStyle}>a 或 b 变化时执行</td>
            <td style={tdStyle}>watch: {'{ a() {}, b() {} }'}</td>
          </tr>
        </tbody>
      </table>

      <h3>3. useEffect 的执行顺序</h3>
      <pre style={codeStyle}>{`函数组件执行（渲染）
    ↓
JSX 输出到页面（DOM 更新）
    ↓
useEffect 回调执行（在渲染之后！）

// 所以 useEffect 里能安全地访问 DOM
// 因为执行时 DOM 已经存在了`}</pre>

      <h3>4. 语法模板</h3>
      <pre style={codeStyle}>{`useEffect(() => {
  // 这里写副作用代码
  // 发请求、操作 DOM、设置定时器、订阅事件等
}, [依赖1, 依赖2])
//  ↑ 这些值变了才重新执行`}</pre>
    </div>
  )
}

const inputStyle = { padding: '4px 8px', fontSize: 14 }
const tipStyle = { color: '#999', fontSize: 12 }
const codeStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 13 }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// useEffect 基础：在组件渲染后执行副作用
import { useEffect, useState } from 'react'

function UseEffectBasic() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('React')

  // 1. 每次渲染后都执行（没有依赖数组）
  useEffect(() => {
    console.log('每次渲染都执行')
  })

  // 2. 只在首次渲染后执行一次（空数组 []）
  // 类比 Vue 的 mounted
  useEffect(() => {
    console.log('组件挂载了！只执行一次')
  }, [])

  // 3. 依赖项变化时执行（类比 Vue 的 watch）
  useEffect(() => {
    console.log('count 变了：', count)
    document.title = \`计数：\${count}\`
  }, [count])

  return (
    <div>
      <p>count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <input value={name} onChange={(e) => setName(e.target.value)} />
    </div>
  )
}

// 三种依赖数组：
// useEffect(fn)         → 每次渲染后执行
// useEffect(fn, [])     → 挂载时执行一次（mounted）
// useEffect(fn, [a, b]) → a 或 b 变了才执行（watch）
//
// 执行顺序：渲染 → DOM 更新 → useEffect 回调
// 所以 useEffect 里可以安全访问 DOM`

export { UseEffectBasic, code }

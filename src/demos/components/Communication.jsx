// 组件通信：子传父用回调函数（类比 Vue 的 $emit）
import { useState } from 'react'

// 子组件：通过调用父组件传来的函数，把数据"传"上去
function Counter({ count, onAdd, onSubtract }) {
  return (
    <div style={rowStyle}>
      <button onClick={onSubtract}>-</button>
      <span style={{ margin: '0 16px', fontSize: 18 }}>{count}</span>
      <button onClick={onAdd}>+</button>
    </div>
  )
}

// 子组件：输入框，把值传给父组件
function SearchBox({ onSearch }) {
  const handleKeyUp = (e) => {
    if (e.key === 'Enter') {
      onSearch(e.target.value)
    }
  }

  return (
    <input
      type="text"
      placeholder="输入后按回车搜索"
      onKeyUp={handleKeyUp}
      style={inputStyle}
    />
  )
}

// 子组件：选择颜色
function ColorPicker({ colors, selected, onSelect }) {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      {colors.map(color => (
        <div
          key={color}
          onClick={() => onSelect(color)}
          style={{
            width: 32, height: 32, borderRadius: '50%',
            background: color, cursor: 'pointer',
            border: selected === color ? '3px solid #333' : '3px solid transparent',
          }}
        />
      ))}
    </div>
  )
}

// 主 Demo 组件（父组件）
function Communication() {
  const [count, setCount] = useState(0)
  const [keyword, setKeyword] = useState('')
  const [color, setColor] = useState('#1890ff')

  return (
    <div>
      <h3>1. 子传父：回调函数（类比 Vue 的 $emit）</h3>
      <Counter
        count={count}
        onAdd={() => setCount(count + 1)}
        onSubtract={() => setCount(count - 1)}
      />
      <p style={tipStyle}>
        父组件把函数传给子组件 → 子组件调用函数 → 父组件的 state 更新 → 重新渲染
      </p>

      <h3>2. 子传父：传递数据</h3>
      <SearchBox onSearch={(val) => setKeyword(val)} />
      {keyword && <p>搜索关键词：<strong>{keyword}</strong></p>}
      <p style={tipStyle}>
        子组件调 onSearch(value)，把输入值传给父组件
      </p>

      <h3>3. 综合：父子双向配合</h3>
      <p>选择主题色：</p>
      <ColorPicker
        colors={['#1890ff', '#52c41a', '#ff4d4f', '#faad14', '#722ed1']}
        selected={color}
        onSelect={(c) => setColor(c)}
      />
      <p style={{ color: color, fontSize: 18, fontWeight: 'bold' }}>
        当前选中：{color}
      </p>
      <p style={tipStyle}>
        父 → 子：selected 传当前值 | 子 → 父：onSelect 传新值
      </p>

      <h3>4. 通信方式总结</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            <th style={thStyle}>方向</th>
            <th style={thStyle}>Vue</th>
            <th style={thStyle}>React</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>父 → 子</td><td style={tdStyle}>:value="data"</td><td style={tdStyle}>value={'{data}'}</td></tr>
          <tr><td style={tdStyle}>子 → 父</td><td style={tdStyle}>$emit('change', val)</td><td style={tdStyle}>onChange(val)（调 props 传来的函数）</td></tr>
          <tr><td style={tdStyle}>兄弟组件</td><td style={tdStyle}>EventBus / Vuex</td><td style={tdStyle}>状态提升到共同父组件（后面学 Redux）</td></tr>
        </tbody>
      </table>
    </div>
  )
}

const rowStyle = { display: 'flex', alignItems: 'center' }
const inputStyle = { padding: '6px 12px', fontSize: 14, width: 240 }
const tipStyle = { color: '#999', fontSize: 12 }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// 组件通信：子传父用回调函数（类比 Vue 的 $emit）
import { useState } from 'react'

// 子组件：通过调用父组件传来的函数，把数据"传"上去
function Counter({ count, onAdd, onSubtract }) {
  return (
    <div>
      <button onClick={onSubtract}>-</button>
      <span>{count}</span>
      <button onClick={onAdd}>+</button>
    </div>
  )
}

// 子组件：输入框，把值传给父组件
function SearchBox({ onSearch }) {
  const handleKeyUp = (e) => {
    if (e.key === 'Enter') {
      onSearch(e.target.value)
    }
  }
  return <input onKeyUp={handleKeyUp} placeholder="按回车搜索" />
}

// 子组件：选择颜色
function ColorPicker({ colors, selected, onSelect }) {
  return (
    <div>
      {colors.map(color => (
        <div
          key={color}
          onClick={() => onSelect(color)}
          style={{
            width: 32, height: 32, borderRadius: '50%',
            background: color, cursor: 'pointer',
            border: selected === color ? '3px solid #333' : '3px solid transparent',
          }}
        />
      ))}
    </div>
  )
}

// 父组件：管理状态，把函数传给子组件
function Communication() {
  const [count, setCount] = useState(0)
  const [keyword, setKeyword] = useState('')
  const [color, setColor] = useState('#1890ff')

  return (
    <div>
      <Counter
        count={count}
        onAdd={() => setCount(count + 1)}
        onSubtract={() => setCount(count - 1)}
      />

      <SearchBox onSearch={(val) => setKeyword(val)} />
      {keyword && <p>搜索：{keyword}</p>}

      <ColorPicker
        colors={['#1890ff', '#52c41a', '#ff4d4f']}
        selected={color}
        onSelect={(c) => setColor(c)}
      />
    </div>
  )
}

// 核心模式：
// 父 → 子：props 传数据
// 子 → 父：props 传函数，子组件调用时带上数据
//
// Vue 对比：
// this.$emit('change', val)
// → 直接调 props.onChange(val)，更直接`

export { Communication, code }

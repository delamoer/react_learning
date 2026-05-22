// useState 对象和数组：必须创建新引用才能触发更新
import { useState } from 'react'

function UseStateObject() {
  // 对象类型的 state
  const [user, setUser] = useState({
    name: '张三',
    age: 25,
    city: '北京',
  })

  // 数组类型的 state
  const [todos, setTodos] = useState([
    { id: 1, text: '学 React', done: false },
    { id: 2, text: '学 useState', done: true },
    { id: 3, text: '学 useEffect', done: false },
  ])

  const [inputVal, setInputVal] = useState('')

  // 修改对象的某个属性：展开旧对象 + 覆盖属性
  const handleChangeName = () => {
    setUser({ ...user, name: '李四' })
    // ✗ 错误：user.name = '李四'（直接改不会触发渲染）
  }

  const handleAgeUp = () => {
    setUser({ ...user, age: user.age + 1 })
  }

  // 数组：添加
  const handleAdd = () => {
    if (!inputVal.trim()) return
    setTodos([...todos, {
      id: Date.now(),
      text: inputVal,
      done: false,
    }])
    setInputVal('')
  }

  // 数组：删除
  const handleDelete = (id) => {
    setTodos(todos.filter(item => item.id !== id))
  }

  // 数组：切换完成状态
  const handleToggle = (id) => {
    setTodos(todos.map(item =>
      item.id === id ? { ...item, done: !item.done } : item
    ))
  }

  return (
    <div>
      <h3>1. 修改对象 state</h3>
      <p>姓名：{user.name}，年龄：{user.age}，城市：{user.city}</p>
      <button onClick={handleChangeName}>改名叫李四</button>{' '}
      <button onClick={handleAgeUp}>年龄+1</button>
      <p style={warnStyle}>
        ✗ user.name = '李四' — 直接改不会重新渲染！<br />
        ✓ setUser({'{ ...user, name: "李四" }'}) — 必须创建新对象
      </p>
      <p style={tipStyle}>
        Vue 2 的 this.user.name = '李四' 能响应（因为有 getter/setter 劫持），
        React 没有这层魔法，必须给一个新对象引用
      </p>

      <h3>2. 数组操作</h3>
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <input
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyUp={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="输入待办事项"
          style={inputStyle}
        />
        <button onClick={handleAdd}>添加</button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(item => (
          <li key={item.id} style={{ marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
            <input
              type="checkbox"
              checked={item.done}
              onChange={() => handleToggle(item.id)}
            />
            <span style={{ textDecoration: item.done ? 'line-through' : 'none', color: item.done ? '#999' : '#333' }}>
              {item.text}
            </span>
            <button onClick={() => handleDelete(item.id)} style={{ fontSize: 12, color: '#ff4d4f', border: 'none', background: 'none', cursor: 'pointer' }}>
              删除
            </button>
          </li>
        ))}
      </ul>

      <h3>3. 常用操作速查</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr>
            <th style={thStyle}>操作</th>
            <th style={thStyle}>写法</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>修改对象属性</td><td style={tdStyle}>{'setState({ ...obj, key: newVal })'}</td></tr>
          <tr><td style={tdStyle}>数组添加</td><td style={tdStyle}>{'setState([...arr, newItem])'}</td></tr>
          <tr><td style={tdStyle}>数组删除</td><td style={tdStyle}>{'setState(arr.filter(x => x.id !== id))'}</td></tr>
          <tr><td style={tdStyle}>数组修改某项</td><td style={tdStyle}>{'setState(arr.map(x => x.id === id ? {...x, done: true} : x))'}</td></tr>
        </tbody>
      </table>
    </div>
  )
}

const tipStyle = { color: '#999', fontSize: 12 }
const warnStyle = { color: '#d4380d', fontSize: 13, background: '#fff2e8', padding: 8, borderRadius: 4 }
const inputStyle = { padding: '4px 8px', fontSize: 14, flex: 1 }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// useState 对象和数组：必须创建新引用才能触发更新
import { useState } from 'react'

function UseStateObject() {
  const [user, setUser] = useState({ name: '张三', age: 25, city: '北京' })

  const [todos, setTodos] = useState([
    { id: 1, text: '学 React', done: false },
    { id: 2, text: '学 useState', done: true },
  ])

  // 修改对象属性：展开 + 覆盖
  const handleChangeName = () => {
    setUser({ ...user, name: '李四' })
    // ✗ user.name = '李四'  ← 直接改不会触发渲染！
  }

  // 数组添加
  const handleAdd = () => {
    setTodos([...todos, { id: Date.now(), text: '新任务', done: false }])
  }

  // 数组删除
  const handleDelete = (id) => {
    setTodos(todos.filter(item => item.id !== id))
  }

  // 数组修改某项
  const handleToggle = (id) => {
    setTodos(todos.map(item =>
      item.id === id ? { ...item, done: !item.done } : item
    ))
  }

  return (...)
}

// 核心规则：不要直接修改（mutate）state！
// 必须用 set 函数传一个「新的」对象/数组
//
// Vue 对比：
// Vue 2: this.user.name = '李四'（能响应，有 getter/setter 劫持）
// React: setUser({ ...user, name: '李四' })（必须新引用）
//
// 速查：
// 改对象  → { ...obj, key: newVal }
// 加元素  → [...arr, newItem]
// 删元素  → arr.filter(x => x.id !== id)
// 改某项  → arr.map(x => x.id === id ? {...x, key: val} : x)`

export { UseStateObject, code }

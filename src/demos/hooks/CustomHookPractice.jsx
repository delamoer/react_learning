// 自定义 Hook 综合练习：Todo 应用（用自定义 Hook 组织逻辑）
import { useEffect, useState } from 'react'

// ===== 自定义 Hook：Todo 列表逻辑 =====
function useTodos(storageKey = 'todos') {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem(storageKey)
    return saved ? JSON.parse(saved) : []
  })

  // 自动持久化
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(todos))
  }, [storageKey, todos])

  const addTodo = (text) => {
    setTodos(prev => [...prev, {
      id: Date.now(),
      text,
      done: false,
      createdAt: new Date().toLocaleString(),
    }])
  }

  const toggleTodo = (id) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  const clearDone = () => {
    setTodos(prev => prev.filter(t => !t.done))
  }

  const stats = {
    total: todos.length,
    done: todos.filter(t => t.done).length,
    undone: todos.filter(t => !t.done).length,
  }

  return { todos, addTodo, toggleTodo, deleteTodo, clearDone, stats }
}

// ===== 自定义 Hook：筛选逻辑 =====
function useFilter(items, filterFn) {
  const [filter, setFilter] = useState('all')

  const filteredItems = items.filter(item => {
    if (filter === 'all') return true
    return filterFn(item, filter)
  })

  return { filteredItems, filter, setFilter }
}

// ===== 自定义 Hook：输入框 =====
function useInput(initialValue = '') {
  const [value, setValue] = useState(initialValue)
  const onChange = (e) => setValue(e.target.value)
  const reset = () => setValue(initialValue)
  return { value, onChange, reset }
}

// 主组件：只管 UI 渲染，逻辑全在 Hook 里
function CustomHookPractice() {
  const { todos, addTodo, toggleTodo, deleteTodo, clearDone, stats } = useTodos('my-todos')
  const { filteredItems, filter, setFilter } = useFilter(todos, (item, f) => {
    if (f === 'done') return item.done
    if (f === 'undone') return !item.done
    return true
  })
  const input = useInput('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!input.value.trim()) return
    addTodo(input.value.trim())
    input.reset()
  }

  return (
    <div>
      <h3>Todo 应用（自定义 Hook 版）</h3>
      <p style={tipStyle}>
        所有业务逻辑都在自定义 Hook 里，组件只负责渲染 UI
      </p>

      {/* 添加 */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <input {...input} placeholder="添加待办..." style={{ ...inputStyle, flex: 1 }} />
        <button type="submit" style={addBtn}>添加</button>
      </form>

      {/* 筛选 */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        {['all', 'undone', 'done'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={filter === f ? activeBtn : normalBtn}
          >
            {{ all: '全部', undone: '未完成', done: '已完成' }[f]}
          </button>
        ))}
        <button onClick={clearDone} style={dangerBtn}>清除已完成</button>
      </div>

      {/* 统计 */}
      <div style={statsStyle}>
        总计 {stats.total} · 已完成 {stats.done} · 未完成 {stats.undone}
      </div>

      {/* 列表 */}
      {filteredItems.length === 0 ? (
        <p style={{ color: '#999', textAlign: 'center' }}>暂无任务</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {filteredItems.map(todo => (
            <li key={todo.id} style={todoStyle}>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
              />
              <span style={{
                flex: 1,
                textDecoration: todo.done ? 'line-through' : 'none',
                color: todo.done ? '#999' : '#333',
              }}>
                {todo.text}
              </span>
              <span style={{ fontSize: 11, color: '#bbb' }}>{todo.createdAt}</span>
              <button onClick={() => deleteTodo(todo.id)} style={deleteBtn}>×</button>
            </li>
          ))}
        </ul>
      )}

      <h3 style={{ marginTop: 24 }}>代码组织对比</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 13, width: '100%' }}>
        <thead>
          <tr>
            <th style={thStyle}>不用自定义 Hook</th>
            <th style={thStyle}>用自定义 Hook</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={tdStyle}>所有 state + 逻辑堆在组件里<br />组件又长又乱</td>
            <td style={tdStyle}>逻辑按功能拆成 Hook<br />组件只管渲染</td>
          </tr>
          <tr>
            <td style={tdStyle}>换个页面要复制粘贴</td>
            <td style={tdStyle}>import Hook 直接复用</td>
          </tr>
          <tr>
            <td style={tdStyle}>测试要渲染整个组件</td>
            <td style={tdStyle}>Hook 可以独立测试</td>
          </tr>
        </tbody>
      </table>
      <p style={tipStyle}>
        提示：刷新页面后 Todo 还在（useLocalStorage 持久化了）
      </p>
    </div>
  )
}

const tipStyle = { color: '#999', fontSize: 12 }
const inputStyle = { padding: '6px 12px', fontSize: 14, border: '1px solid #d9d9d9', borderRadius: 4 }
const addBtn = { background: '#1890ff', color: '#fff', border: 'none', padding: '6px 16px', borderRadius: 4, cursor: 'pointer' }
const normalBtn = { border: '1px solid #d9d9d9', padding: '4px 12px', borderRadius: 4, cursor: 'pointer', background: '#fff' }
const activeBtn = { border: '1px solid #1890ff', padding: '4px 12px', borderRadius: 4, cursor: 'pointer', background: '#e6f7ff', color: '#1890ff' }
const dangerBtn = { border: 'none', padding: '4px 12px', borderRadius: 4, cursor: 'pointer', background: '#fff2e8', color: '#ff4d4f' }
const statsStyle = { padding: 8, background: '#fafafa', borderRadius: 4, fontSize: 13, marginBottom: 8 }
const todoStyle = { display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0', borderBottom: '1px solid #f0f0f0' }
const deleteBtn = { background: 'none', border: 'none', color: '#ff4d4f', fontSize: 18, cursor: 'pointer' }
const thStyle = { border: '1px solid #ccc', padding: '6px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '6px 12px' }

const code = `// 自定义 Hook 综合练习：Todo 应用
import { useEffect, useState } from 'react'

// 核心逻辑全在 Hook 里
function useTodos(storageKey = 'todos') {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem(storageKey)
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(todos))
  }, [storageKey, todos])

  const addTodo = (text) => {
    setTodos(prev => [...prev, { id: Date.now(), text, done: false }])
  }
  const toggleTodo = (id) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }
  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  return { todos, addTodo, toggleTodo, deleteTodo }
}

function useFilter(items, filterFn) {
  const [filter, setFilter] = useState('all')
  const filteredItems = items.filter(item => {
    if (filter === 'all') return true
    return filterFn(item, filter)
  })
  return { filteredItems, filter, setFilter }
}

function useInput(initialValue = '') {
  const [value, setValue] = useState(initialValue)
  return { value, onChange: (e) => setValue(e.target.value), reset: () => setValue('') }
}

// 组件只负责 UI
function CustomHookPractice() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos()
  const { filteredItems, filter, setFilter } = useFilter(todos, (item, f) => {
    return f === 'done' ? item.done : !item.done
  })
  const input = useInput('')

  return (
    <div>
      <form onSubmit={...}><input {...input} /></form>
      <button onClick={() => setFilter('all')}>全部</button>
      {filteredItems.map(todo => <li key={todo.id}>...</li>)}
    </div>
  )
}

// 关键思想：
// 组件 = UI 层（渲染） + Hook 层（逻辑）
// Hook 可复用、可测试、可组合
// 跟 Vue 3 Composable 思路完全一致`

export { CustomHookPractice, code }

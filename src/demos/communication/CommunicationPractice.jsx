// 组件通信综合练习：多人协作任务板
// 涉及：父子通信、兄弟通信（状态提升）、Context 跨层通信
import { createContext, useContext, useState } from 'react'

// Context：当前用户（全局信息，跨层传递）
const CurrentUserContext = createContext(null)

// ===== 子组件：用户切换器 =====
function UserSwitcher({ users, onSwitch }) {
  const currentUser = useContext(CurrentUserContext)
  return (
    <div style={switcherStyle}>
      <span style={{ fontSize: 12, color: '#999' }}>当前用户：</span>
      {users.map(user => (
        <button
          key={user.id}
          onClick={() => onSwitch(user)}
          style={{
            ...userBtn,
            background: currentUser?.id === user.id ? user.color : '#f0f0f0',
            color: currentUser?.id === user.id ? '#fff' : '#333',
          }}
        >
          {user.name}
        </button>
      ))}
    </div>
  )
}

// ===== 子组件：添加任务表单 =====
function AddTaskForm({ onAdd }) {
  const [text, setText] = useState('')
  const currentUser = useContext(CurrentUserContext)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim() || !currentUser) return
    onAdd({
      id: Date.now(),
      text: text.trim(),
      author: currentUser.name,
      color: currentUser.color,
      done: false,
    })
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={currentUser ? `${currentUser.name} 添加任务...` : '请先选择用户'}
        disabled={!currentUser}
        style={{ ...inputStyle, flex: 1 }}
      />
      <button type="submit" disabled={!currentUser} style={addBtn}>添加</button>
    </form>
  )
}

// ===== 子组件：任务列表 =====
function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return <p style={{ color: '#999', textAlign: 'center' }}>暂无任务</p>
  }
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={() => onToggle(task.id)}
          onDelete={() => onDelete(task.id)}
        />
      ))}
    </ul>
  )
}

// ===== 子组件：单个任务项 =====
function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li style={taskStyle}>
      <input type="checkbox" checked={task.done} onChange={onToggle} />
      <span style={{
        flex: 1,
        textDecoration: task.done ? 'line-through' : 'none',
        color: task.done ? '#999' : '#333',
      }}>
        {task.text}
      </span>
      <span style={{ ...authorTag, background: task.color + '20', color: task.color }}>
        {task.author}
      </span>
      <button onClick={onDelete} style={deleteBtn}>×</button>
    </li>
  )
}

// ===== 子组件：统计面板（兄弟组件，读取共享状态） =====
function StatsPanel({ tasks }) {
  const currentUser = useContext(CurrentUserContext)
  const total = tasks.length
  const done = tasks.filter(t => t.done).length
  const myTasks = currentUser ? tasks.filter(t => t.author === currentUser.name).length : 0

  return (
    <div style={statsStyle}>
      <span>总计：{total}</span>
      <span>已完成：{done}</span>
      <span>未完成：{total - done}</span>
      {currentUser && <span style={{ color: currentUser.color }}>我的：{myTasks}</span>}
    </div>
  )
}

// ===== 主组件 =====
function CommunicationPractice() {
  const users = [
    { id: 1, name: '小明', color: '#1890ff' },
    { id: 2, name: '小红', color: '#ff4d4f' },
    { id: 3, name: '小绿', color: '#52c41a' },
  ]

  // 状态提升：任务列表和当前用户放在父组件
  const [currentUser, setCurrentUser] = useState(null)
  const [tasks, setTasks] = useState([
    { id: 1, text: '学习 React 组件通信', author: '小明', color: '#1890ff', done: true },
    { id: 2, text: '完成 Context 练习', author: '小红', color: '#ff4d4f', done: false },
    { id: 3, text: '复习 useState', author: '小明', color: '#1890ff', done: false },
  ])

  const handleAdd = (task) => setTasks([...tasks, task])
  const handleToggle = (id) => setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t))
  const handleDelete = (id) => setTasks(tasks.filter(t => t.id !== id))

  return (
    <CurrentUserContext.Provider value={currentUser}>
      <div>
        <h3>多人协作任务板</h3>
        <p style={tipStyle}>
          综合运用：Context（当前用户）+ 状态提升（任务列表）+ 父子通信（增删改）
        </p>

        {/* 子→父：切换用户 */}
        <UserSwitcher users={users} onSwitch={setCurrentUser} />

        {/* 兄弟通信：AddTaskForm 和 TaskList 共享 tasks（提升到父组件） */}
        <div style={{ margin: '12px 0' }}>
          <AddTaskForm onAdd={handleAdd} />
        </div>

        {/* 兄弟组件：统计面板也读 tasks */}
        <StatsPanel tasks={tasks} />

        {/* 父→子：传 tasks + 回调 */}
        <TaskList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />

        <h3 style={{ marginTop: 24 }}>通信方式分析</h3>
        <table style={{ borderCollapse: 'collapse', fontSize: 13, width: '100%' }}>
          <thead>
            <tr>
              <th style={thStyle}>通信</th>
              <th style={thStyle}>方式</th>
              <th style={thStyle}>具体实现</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style={tdStyle}>当前用户 → 深层组件</td><td style={tdStyle}>Context</td><td style={tdStyle}>CurrentUserContext.Provider + useContext</td></tr>
            <tr><td style={tdStyle}>父 → TaskList</td><td style={tdStyle}>Props</td><td style={tdStyle}>tasks={'{tasks}'}</td></tr>
            <tr><td style={tdStyle}>TaskItem → 父</td><td style={tdStyle}>回调函数</td><td style={tdStyle}>onToggle / onDelete</td></tr>
            <tr><td style={tdStyle}>AddTaskForm ↔ TaskList</td><td style={tdStyle}>状态提升</td><td style={tdStyle}>tasks 放在父组件，两边都能操作</td></tr>
          </tbody>
        </table>
      </div>
    </CurrentUserContext.Provider>
  )
}

const switcherStyle = { display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }
const userBtn = { border: 'none', padding: '4px 12px', borderRadius: 4, cursor: 'pointer', fontSize: 13 }
const inputStyle = { padding: '6px 12px', fontSize: 14, border: '1px solid #d9d9d9', borderRadius: 4 }
const addBtn = { background: '#1890ff', color: '#fff', border: 'none', padding: '6px 16px', borderRadius: 4, cursor: 'pointer' }
const taskStyle = { display: 'flex', alignItems: 'center', gap: 8, padding: '8px 0', borderBottom: '1px solid #f0f0f0' }
const authorTag = { fontSize: 11, padding: '1px 6px', borderRadius: 3 }
const deleteBtn = { background: 'none', border: 'none', color: '#ff4d4f', fontSize: 18, cursor: 'pointer', padding: '0 4px' }
const statsStyle = { display: 'flex', gap: 16, padding: 8, background: '#fafafa', borderRadius: 4, fontSize: 13, marginBottom: 8 }
const tipStyle = { color: '#999', fontSize: 12 }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// 组件通信综合练习：多人协作任务板
import { createContext, useContext, useState } from 'react'

// Context：跨层传递当前用户
const CurrentUserContext = createContext(null)

// 深层组件直接读用户（不需要逐层传 props）
function AddTaskForm({ onAdd }) {
  const currentUser = useContext(CurrentUserContext)
  const [text, setText] = useState('')
  const handleSubmit = (e) => {
    e.preventDefault()
    onAdd({ id: Date.now(), text, author: currentUser.name, done: false })
    setText('')
  }
  return <form onSubmit={handleSubmit}>...</form>
}

// 兄弟组件：统计面板（和 TaskList 共享 tasks）
function StatsPanel({ tasks }) {
  const currentUser = useContext(CurrentUserContext)
  const myTasks = tasks.filter(t => t.author === currentUser?.name).length
  return <div>我的任务：{myTasks}</div>
}

// 父组件：状态提升 + Context Provider
function CommunicationPractice() {
  const [currentUser, setCurrentUser] = useState(null)
  const [tasks, setTasks] = useState([...])

  return (
    <CurrentUserContext.Provider value={currentUser}>
      {/* 子→父：回调 */}
      <UserSwitcher onSwitch={setCurrentUser} />

      {/* 兄弟通信：共享 tasks（状态提升） */}
      <AddTaskForm onAdd={(task) => setTasks([...tasks, task])} />
      <StatsPanel tasks={tasks} />
      <TaskList tasks={tasks} onToggle={...} onDelete={...} />
    </CurrentUserContext.Provider>
  )
}

// 三种通信方式总结：
// 1. 父→子：props 传数据
// 2. 子→父：props 传回调函数
// 3. 兄弟：状态提升到共同父组件
// 4. 跨层：Context（避免 prop drilling）`

export { CommunicationPractice, code }

// useEffect 综合练习：实时聊天室（模拟）
import { useEffect, useRef, useState } from 'react'

// 模拟收到新消息
function useFakeMessages(room) {
  const [messages, setMessages] = useState([])
  const timerRef = useRef(null)

  useEffect(() => {
    setMessages([])
    const greetings = {
      general: ['大家好！', '今天天气不错', '有人在吗？', '摸鱼中...'],
      tech: ['React 真好用', 'useState 学会了吗？', '推荐学 TypeScript', 'useEffect 有点难'],
      random: ['哈哈哈', '666', '学不动了', '下班！', '摸鱼被抓了'],
    }
    const names = ['小明', '小红', '小绿', '路人甲', '匿名用户']
    const roomMessages = greetings[room] || greetings.general
    let index = 0

    timerRef.current = setInterval(() => {
      const newMsg = {
        id: Date.now(),
        name: names[Math.floor(Math.random() * names.length)],
        text: roomMessages[index % roomMessages.length],
        time: new Date().toLocaleTimeString(),
      }
      setMessages(prev => [...prev, newMsg])
      index++
    }, 2000)

    return () => {
      clearInterval(timerRef.current)
    }
  }, [room])

  return messages
}

function UseEffectPractice() {
  const [room, setRoom] = useState('general')
  const [inputVal, setInputVal] = useState('')
  const [myMessages, setMyMessages] = useState([])
  const messagesEndRef = useRef(null)
  const messages = useFakeMessages(room)

  // 合并系统消息和我的消息
  const allMessages = [...messages, ...myMessages]
    .sort((a, b) => a.id - b.id)

  // 新消息时自动滚到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [allMessages.length])

  // 切换房间时记录到标题
  useEffect(() => {
    const roomNames = { general: '大厅', tech: '技术', random: '灌水' }
    document.title = `聊天室 - ${roomNames[room]}`

    return () => {
      document.title = 'React 学习笔记'
    }
  }, [room])

  const handleSend = (e) => {
    e.preventDefault()
    if (!inputVal.trim()) return
    setMyMessages(prev => [...prev, {
      id: Date.now(),
      name: '我',
      text: inputVal.trim(),
      time: new Date().toLocaleTimeString(),
      isMe: true,
    }])
    setInputVal('')
  }

  const rooms = [
    { key: 'general', label: '大厅' },
    { key: 'tech', label: '技术' },
    { key: 'random', label: '灌水' },
  ]

  return (
    <div>
      <h3>聊天室</h3>
      <p style={tipStyle}>
        综合运用：useEffect 订阅/清理（定时器）、依赖变化重新订阅、自动滚动、标题更新
      </p>

      {/* 房间切换 */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        {rooms.map(r => (
          <button
            key={r.key}
            onClick={() => { setRoom(r.key); setMyMessages([]) }}
            style={{
              ...roomBtn,
              background: room === r.key ? '#1890ff' : '#fff',
              color: room === r.key ? '#fff' : '#333',
            }}
          >
            # {r.label}
          </button>
        ))}
      </div>

      {/* 消息列表 */}
      <div style={chatBox}>
        {allMessages.length === 0 && (
          <p style={{ color: '#999', textAlign: 'center' }}>等待消息...</p>
        )}
        {allMessages.map(msg => (
          <div key={msg.id} style={{
            ...msgStyle,
            alignSelf: msg.isMe ? 'flex-end' : 'flex-start',
            background: msg.isMe ? '#e6f7ff' : '#f5f5f5',
          }}>
            <span style={{ fontSize: 12, color: msg.isMe ? '#1890ff' : '#999' }}>
              {msg.name} · {msg.time}
            </span>
            <span>{msg.text}</span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* 输入框 */}
      <form onSubmit={handleSend} style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        <input
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="输入消息..."
          style={{ ...inputStyle, flex: 1 }}
        />
        <button type="submit" style={sendBtn}>发送</button>
      </form>

      <h3 style={{ marginTop: 24 }}>涉及的 useEffect 用法</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 13, width: '100%' }}>
        <thead>
          <tr>
            <th style={thStyle}>useEffect</th>
            <th style={thStyle}>依赖</th>
            <th style={thStyle}>作用</th>
            <th style={thStyle}>清理</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>消息订阅</td><td style={tdStyle}>[room]</td><td style={tdStyle}>切换房间时重新订阅</td><td style={tdStyle}>clearInterval</td></tr>
          <tr><td style={tdStyle}>自动滚动</td><td style={tdStyle}>[allMessages.length]</td><td style={tdStyle}>新消息来了滚到底部</td><td style={tdStyle}>不需要</td></tr>
          <tr><td style={tdStyle}>标题更新</td><td style={tdStyle}>[room]</td><td style={tdStyle}>标签页显示房间名</td><td style={tdStyle}>恢复原标题</td></tr>
        </tbody>
      </table>
    </div>
  )
}

const roomBtn = { border: '1px solid #d9d9d9', padding: '4px 16px', borderRadius: 4, cursor: 'pointer' }
const chatBox = { height: 240, overflowY: 'auto', border: '1px solid #e8e8e8', borderRadius: 8, padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }
const msgStyle = { padding: '6px 12px', borderRadius: 8, maxWidth: '70%', display: 'flex', flexDirection: 'column', gap: 2 }
const inputStyle = { padding: '6px 12px', fontSize: 14, border: '1px solid #d9d9d9', borderRadius: 4 }
const sendBtn = { background: '#1890ff', color: '#fff', border: 'none', padding: '6px 20px', borderRadius: 4, cursor: 'pointer' }
const tipStyle = { color: '#999', fontSize: 12 }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// useEffect 综合练习：实时聊天室
import { useEffect, useRef, useState } from 'react'

function UseEffectPractice() {
  const [room, setRoom] = useState('general')
  const messages = useFakeMessages(room)
  const messagesEndRef = useRef(null)

  // 1. 订阅消息（依赖 room，切换时重新订阅 + 清理旧定时器）
  // 封装在 useFakeMessages 自定义 Hook 里

  // 2. 新消息自动滚到底部（依赖消息数量）
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length])

  // 3. 切换房间时更新标题（带清理：恢复原标题）
  useEffect(() => {
    document.title = \`聊天室 - \${room}\`
    return () => { document.title = 'React 学习笔记' }
  }, [room])

  return (
    <div>
      <button onClick={() => setRoom('general')}>大厅</button>
      <button onClick={() => setRoom('tech')}>技术</button>

      <div style={chatBox}>
        {messages.map(msg => (
          <div key={msg.id}>{msg.name}: {msg.text}</div>
        ))}
        <div ref={messagesEndRef} />
      </div>
    </div>
  )
}

// 三个 useEffect 各司其职：
// 1. [room] → 订阅/取消订阅（有清理）
// 2. [messages.length] → 自动滚动（无清理）
// 3. [room] → 更新标题（有清理）
//
// 注意：useFakeMessages 是自定义 Hook
// 把 useEffect + useState 封装成可复用的逻辑
// 下一个知识点"自定义 Hook"会专门讲`

export { UseEffectPractice, code }

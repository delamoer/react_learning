// 自定义 Hook 进阶：结合 useEffect 处理异步和副作用
import { useEffect, useRef, useState } from 'react'

// ===== useLocalStorage：带持久化的 state =====
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key)
    return saved !== null ? JSON.parse(saved) : initialValue
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}

// ===== useFetch：通用请求 Hook =====
function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    // 模拟请求
    const fakeData = {
      '/api/posts': [
        { id: 1, title: '学 React 的第一天' },
        { id: 2, title: 'useState 真好用' },
        { id: 3, title: 'useEffect 有点难' },
      ],
      '/api/user': { name: '张三', role: '前端' },
    }

    setTimeout(() => {
      if (cancelled) return
      if (fakeData[url]) {
        setData(fakeData[url])
        setLoading(false)
      } else {
        setError('404 Not Found')
        setLoading(false)
      }
    }, 800)

    return () => { cancelled = true }
  }, [url])

  return { data, loading, error }
}

// ===== useDebounce：防抖 Hook =====
function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

// ===== useInterval：声明式定时器 =====
function useInterval(callback, delay) {
  const savedCallback = useRef(callback)

  useEffect(() => {
    savedCallback.current = callback
  }, [callback])

  useEffect(() => {
    if (delay === null) return
    const timer = setInterval(() => savedCallback.current(), delay)
    return () => clearInterval(timer)
  }, [delay])
}

// 主 Demo
function CustomHookAdvanced() {
  // useLocalStorage
  const [theme, setTheme] = useLocalStorage('theme', 'light')

  // useFetch
  const [url, setUrl] = useState('/api/posts')
  const { data, loading, error } = useFetch(url)

  // useDebounce
  const [searchInput, setSearchInput] = useState('')
  const debouncedSearch = useDebounce(searchInput, 500)

  // useInterval
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  useInterval(() => setSeconds(prev => prev + 1), isRunning ? 1000 : null)

  return (
    <div>
      <h3>1. useLocalStorage — 持久化状态</h3>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        主题：{theme}
      </button>
      <p style={tipStyle}>刷新页面后值还在（存在 localStorage 里）</p>

      <h3>2. useFetch — 通用请求</h3>
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <button onClick={() => setUrl('/api/posts')} style={url === '/api/posts' ? activeBtn : normalBtn}>
          文章列表
        </button>
        <button onClick={() => setUrl('/api/user')} style={url === '/api/user' ? activeBtn : normalBtn}>
          用户信息
        </button>
        <button onClick={() => setUrl('/api/404')} style={url === '/api/404' ? activeBtn : normalBtn}>
          404 测试
        </button>
      </div>
      {loading && <p style={{ color: '#999' }}>加载中...</p>}
      {error && <p style={{ color: '#ff4d4f' }}>错误：{error}</p>}
      {data && <pre style={codeStyle}>{JSON.stringify(data, null, 2)}</pre>}
      <p style={tipStyle}>
        任何组件需要请求数据，只需 const {'{ data, loading, error }'} = useFetch(url)
      </p>

      <h3>3. useDebounce — 防抖</h3>
      <input
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        placeholder="快速输入试试（500ms 防抖）"
        style={{ ...inputStyle, width: '100%', boxSizing: 'border-box' }}
      />
      <p>实际搜索值（防抖后）：<strong>{debouncedSearch || '(空)'}</strong></p>
      <p style={tipStyle}>
        输入停止 500ms 后才更新 debouncedSearch，避免每个字符都触发请求
      </p>

      <h3>4. useInterval — 声明式定时器</h3>
      <p>计时：{seconds} 秒</p>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? '暂停' : '开始'}
      </button>{' '}
      <button onClick={() => setSeconds(0)}>重置</button>
      <p style={tipStyle}>
        传 null 暂停，传数字启动。不用手动管 setInterval/clearInterval
      </p>

      <h3>5. 自定义 Hook 设计思路</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr>
            <th style={thStyle}>Hook</th>
            <th style={thStyle}>输入</th>
            <th style={thStyle}>输出</th>
            <th style={thStyle}>内部用了什么</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>useLocalStorage</td><td style={tdStyle}>key, 初始值</td><td style={tdStyle}>[value, setValue]</td><td style={tdStyle}>useState + useEffect</td></tr>
          <tr><td style={tdStyle}>useFetch</td><td style={tdStyle}>url</td><td style={tdStyle}>{'{data, loading, error}'}</td><td style={tdStyle}>useState + useEffect</td></tr>
          <tr><td style={tdStyle}>useDebounce</td><td style={tdStyle}>value, delay</td><td style={tdStyle}>debouncedValue</td><td style={tdStyle}>useState + useEffect</td></tr>
          <tr><td style={tdStyle}>useInterval</td><td style={tdStyle}>callback, delay</td><td style={tdStyle}>无（执行副作用）</td><td style={tdStyle}>useRef + useEffect</td></tr>
        </tbody>
      </table>
    </div>
  )
}

const tipStyle = { color: '#999', fontSize: 12 }
const inputStyle = { padding: '6px 12px', fontSize: 14, border: '1px solid #d9d9d9', borderRadius: 4 }
const codeStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 13, maxHeight: 120, overflow: 'auto' }
const normalBtn = { border: '1px solid #d9d9d9', padding: '4px 12px', borderRadius: 4, cursor: 'pointer', background: '#fff' }
const activeBtn = { border: '1px solid #1890ff', padding: '4px 12px', borderRadius: 4, cursor: 'pointer', background: '#e6f7ff', color: '#1890ff' }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// 自定义 Hook 进阶：结合 useEffect 处理异步和副作用
import { useEffect, useRef, useState } from 'react'

// useLocalStorage：带持久化的 state
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key)
    return saved !== null ? JSON.parse(saved) : initialValue
  })
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])
  return [value, setValue]
}

// useFetch：通用请求
function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    fetch(url)
      .then(res => res.json())
      .then(data => { if (!cancelled) { setData(data); setLoading(false) } })
      .catch(err => { if (!cancelled) { setError(err.message); setLoading(false) } })
    return () => { cancelled = true }
  }, [url])

  return { data, loading, error }
}

// useDebounce：防抖值
function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debouncedValue
}

// useInterval：声明式定时器（传 null 暂停）
function useInterval(callback, delay) {
  const savedCallback = useRef(callback)
  useEffect(() => { savedCallback.current = callback }, [callback])
  useEffect(() => {
    if (delay === null) return
    const timer = setInterval(() => savedCallback.current(), delay)
    return () => clearInterval(timer)
  }, [delay])
}

// 使用示例
function App() {
  const [theme, setTheme] = useLocalStorage('theme', 'light')
  const { data, loading } = useFetch('/api/posts')
  const debouncedSearch = useDebounce(input, 500)
}

// 设计思路：
// 1. 识别重复逻辑 → 2. 抽成 useXxx 函数
// 3. 参数 = 可变的输入 → 4. 返回值 = 外部需要的数据/方法`

export { CustomHookAdvanced, code }

// useEffect 发请求：最常见的实际用途
// 类比 Vue 在 mounted 或 watch 里调 API
import { useEffect, useState } from 'react'

// 模拟 API 请求（实际项目用 fetch 或 axios）
function fakeAPI(userId) {
  const users = {
    1: { name: '张三', age: 25, job: '前端工程师', hobby: '写代码' },
    2: { name: '李四', age: 30, job: '后端工程师', hobby: '摸鱼' },
    3: { name: '王五', age: 28, job: '产品经理', hobby: '画原型' },
  }
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(users[userId] || null)
    }, 800)
  })
}

function fakeSearchAPI(keyword) {
  const allItems = ['React', 'Redux', 'Router', 'Hooks', 'Context', 'Ref', 'Effect', 'State', 'Props', 'JSX']
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(allItems.filter(item => item.toLowerCase().includes(keyword.toLowerCase())))
    }, 300)
  })
}

function UseEffectFetch() {
  // 示例1：挂载时发请求
  const [userId, setUserId] = useState(1)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  // 示例2：依赖变化时发请求
  const [keyword, setKeyword] = useState('')
  const [results, setResults] = useState([])
  const [searching, setSearching] = useState(false)

  // userId 变化时请求用户数据
  useEffect(() => {
    let cancelled = false
    setLoading(true)

    fakeAPI(userId).then(data => {
      // 防止组件卸载后或依赖变化后设置旧数据
      if (!cancelled) {
        setUser(data)
        setLoading(false)
      }
    })

    return () => {
      cancelled = true
    }
  }, [userId])

  // keyword 变化时搜索（带防抖）
  useEffect(() => {
    if (!keyword.trim()) {
      setResults([])
      return
    }

    setSearching(true)
    const timer = setTimeout(() => {
      fakeSearchAPI(keyword).then(data => {
        setResults(data)
        setSearching(false)
      })
    }, 300)

    return () => clearTimeout(timer)
  }, [keyword])

  return (
    <div>
      <h3>1. 挂载/依赖变化时发请求</h3>
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        {[1, 2, 3].map(id => (
          <button
            key={id}
            onClick={() => setUserId(id)}
            style={{
              ...btnStyle,
              background: userId === id ? '#1890ff' : '#fff',
              color: userId === id ? '#fff' : '#333',
            }}
          >
            用户 {id}
          </button>
        ))}
      </div>

      {loading ? (
        <p style={{ color: '#999' }}>加载中...</p>
      ) : user ? (
        <div style={cardStyle}>
          <p><strong>{user.name}</strong>，{user.age}岁</p>
          <p>职业：{user.job}</p>
          <p>爱好：{user.hobby}</p>
        </div>
      ) : (
        <p>用户不存在</p>
      )}

      <p style={tipStyle}>
        切换用户 → userId 变化 → useEffect 重新执行 → 发新请求
      </p>

      <h3>2. 搜索（带防抖）</h3>
      <input
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="输入关键词搜索 React 知识点..."
        style={{ ...inputStyle, width: '100%', boxSizing: 'border-box' }}
      />
      {searching && <p style={{ color: '#999', fontSize: 12 }}>搜索中...</p>}
      {results.length > 0 && (
        <ul style={{ margin: '8px 0', paddingLeft: 20 }}>
          {results.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      )}
      {keyword && !searching && results.length === 0 && (
        <p style={{ color: '#999' }}>没有找到相关结果</p>
      )}

      <p style={tipStyle}>
        输入时 keyword 变化 → useEffect 先清理上次的 setTimeout → 300ms 后发请求（防抖）
      </p>

      <h3>3. 请求模板</h3>
      <pre style={codeStyle}>{`useEffect(() => {
  let cancelled = false   // 防止设置过期数据
  setLoading(true)

  fetch('/api/user/' + userId)
    .then(res => res.json())
    .then(data => {
      if (!cancelled) {   // 还没被取消才设值
        setUser(data)
        setLoading(false)
      }
    })

  return () => {
    cancelled = true      // 依赖变化或卸载时标记取消
  }
}, [userId])

// 为什么需要 cancelled？
// 快速切换 用户1 → 用户2 时，用户1的请求可能后返回
// 如果不判断，会把用户1的数据覆盖到用户2上`}</pre>

      <h3>4. Vue 对比</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            <th style={thStyle}>Vue 2</th>
            <th style={thStyle}>React</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>mounted() {'{ this.fetchData() }'}</td><td style={tdStyle}>useEffect(() =&gt; {'{ fetchData() }'}, [])</td></tr>
          <tr><td style={tdStyle}>watch: {'{ userId() { this.fetchData() } }'}</td><td style={tdStyle}>useEffect(() =&gt; {'{ fetchData() }'}, [userId])</td></tr>
          <tr><td style={tdStyle}>beforeDestroy 里取消请求</td><td style={tdStyle}>return () =&gt; {'{ cancelled = true }'}</td></tr>
        </tbody>
      </table>
    </div>
  )
}

const btnStyle = { border: '1px solid #d9d9d9', padding: '4px 16px', borderRadius: 4, cursor: 'pointer' }
const cardStyle = { padding: 12, border: '1px solid #e8e8e8', borderRadius: 8, width: 'fit-content' }
const inputStyle = { padding: '6px 12px', fontSize: 14, border: '1px solid #d9d9d9', borderRadius: 4 }
const tipStyle = { color: '#999', fontSize: 12 }
const codeStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 13 }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// useEffect 发请求：最常见的实际用途
import { useEffect, useState } from 'react'

function UseEffectFetch() {
  const [userId, setUserId] = useState(1)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let cancelled = false
    setLoading(true)

    fakeAPI(userId).then(data => {
      if (!cancelled) {
        setUser(data)
        setLoading(false)
      }
    })

    // 清理：标记取消，防止设置过期数据
    return () => { cancelled = true }
  }, [userId])

  // 搜索（带防抖）
  const [keyword, setKeyword] = useState('')
  const [results, setResults] = useState([])

  useEffect(() => {
    if (!keyword.trim()) { setResults([]); return }

    // 300ms 防抖：清理函数会取消上次的 timeout
    const timer = setTimeout(() => {
      fakeSearchAPI(keyword).then(setResults)
    }, 300)

    return () => clearTimeout(timer)
  }, [keyword])

  return (
    <div>
      <button onClick={() => setUserId(1)}>用户1</button>
      <button onClick={() => setUserId(2)}>用户2</button>
      {loading ? <p>加载中...</p> : <p>{user?.name}</p>}

      <input value={keyword} onChange={e => setKeyword(e.target.value)} />
      {results.map(item => <li key={item}>{item}</li>)}
    </div>
  )
}

// 请求模板：
// 1. useEffect + 依赖数组控制何时请求
// 2. loading 状态控制加载提示
// 3. cancelled 标志防止竞态（快速切换时旧请求覆盖新数据）
// 4. 清理函数取消过期请求
//
// Vue 对比：
// mounted + watch → useEffect(fn, [依赖])
// beforeDestroy 取消 → return 清理函数`

export { UseEffectFetch, code }

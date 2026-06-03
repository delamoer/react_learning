// useEffect 清理函数：组件卸载或依赖变化前执行清理
// 类比 Vue 的 beforeDestroy / beforeUnmount
import { useEffect, useState } from 'react'

// 子组件：带定时器，卸载时需要清理
function Timer() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(prev => prev + 1)
    }, 1000)

    // 返回清理函数：组件卸载时执行
    return () => {
      console.log('Timer 组件卸载，清除定时器')
      clearInterval(timer)
    }
  }, []) // 空数组：挂载时启动，卸载时清理

  return <p>计时：{seconds} 秒</p>
}

// 子组件：监听窗口大小
function WindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  useEffect(() => {
    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight })
    }

    window.addEventListener('resize', handleResize)

    // 卸载时移除事件监听
    return () => {
      console.log('WindowSize 组件卸载，移除 resize 监听')
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return <p>窗口大小：{size.width} × {size.height}（试试缩放浏览器）</p>
}

// 主 Demo
function UseEffectCleanup() {
  const [showTimer, setShowTimer] = useState(true)
  const [showSize, setShowSize] = useState(true)
  const [userId, setUserId] = useState(1)

  // 依赖变化时：先执行上一次的清理，再执行新的 effect
  useEffect(() => {
    console.log(`开始加载用户 ${userId} 的数据...`)

    return () => {
      console.log(`清理用户 ${userId} 的请求（取消或忽略）`)
    }
  }, [userId])

  return (
    <div>
      <h3>1. 卸载时清理定时器</h3>
      <button onClick={() => setShowTimer(!showTimer)}>
        {showTimer ? '卸载 Timer' : '挂载 Timer'}
      </button>
      {showTimer && <Timer />}
      <p style={tipStyle}>
        点击卸载后看控制台，clearInterval 被调用了。<br />
        不清理的话，组件虽然消失了，定时器还在后台跑 → 内存泄漏！
      </p>

      <h3>2. 卸载时移除事件监听</h3>
      <button onClick={() => setShowSize(!showSize)}>
        {showSize ? '卸载 WindowSize' : '挂载 WindowSize'}
      </button>
      {showSize && <WindowSize />}
      <p style={tipStyle}>
        addEventListener 必须配对 removeEventListener，否则内存泄漏
      </p>

      <h3>3. 依赖变化时的清理顺序</h3>
      <p>当前用户 ID：{userId}</p>
      <button onClick={() => setUserId(userId + 1)}>切换用户</button>
      <p style={tipStyle}>
        切换时看控制台：先清理旧用户的 effect → 再执行新用户的 effect
      </p>

      <h3>4. 清理函数执行时机</h3>
      <pre style={codeStyle}>{`useEffect(() => {
  // effect 逻辑
  const timer = setInterval(...)

  return () => {
    // 清理函数，在以下时机执行：
    // 1. 组件卸载时
    // 2. 依赖项变化时（先清理旧的，再执行新的）
    clearInterval(timer)
  }
}, [依赖])

// 执行顺序（依赖变化时）：
// 旧的清理函数 → 新的 effect 函数`}</pre>

      <h3>5. 哪些副作用需要清理？</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            <th style={thStyle}>需要清理</th>
            <th style={thStyle}>不需要清理</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>setInterval / setTimeout</td><td style={tdStyle}>修改 document.title</td></tr>
          <tr><td style={tdStyle}>addEventListener</td><td style={tdStyle}>console.log</td></tr>
          <tr><td style={tdStyle}>WebSocket 连接</td><td style={tdStyle}>发送请求（简单场景）</td></tr>
          <tr><td style={tdStyle}>第三方库实例</td><td style={tdStyle}>操作 DOM 样式</td></tr>
        </tbody>
      </table>
      <p style={warnStyle}>
        规则：你"开启"了什么，就要在清理函数里"关闭"它。<br />
        不清理 = 内存泄漏。Vue 的 beforeDestroy 里做的事情，React 在清理函数里做。
      </p>
    </div>
  )
}

const tipStyle = { color: '#999', fontSize: 12 }
const warnStyle = { color: '#d4380d', fontSize: 13, background: '#fff2e8', padding: 8, borderRadius: 4 }
const codeStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 13 }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// useEffect 清理函数：组件卸载或依赖变化前执行清理
import { useEffect, useState } from 'react'

// 定时器组件：卸载时需要清理
function Timer() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds(prev => prev + 1)
    }, 1000)

    // 清理函数：组件卸载时执行
    return () => {
      clearInterval(timer)
    }
  }, [])

  return <p>计时：{seconds} 秒</p>
}

// 窗口大小组件：卸载时移除监听
function WindowSize() {
  const [size, setSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  useEffect(() => {
    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight })
    }
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return <p>{size.width} × {size.height}</p>
}

function UseEffectCleanup() {
  const [showTimer, setShowTimer] = useState(true)
  const [userId, setUserId] = useState(1)

  // 依赖变化时：先清理旧的 → 再执行新的
  useEffect(() => {
    console.log(\`加载用户 \${userId}\`)
    return () => console.log(\`清理用户 \${userId}\`)
  }, [userId])

  return (
    <div>
      <button onClick={() => setShowTimer(!showTimer)}>
        {showTimer ? '卸载' : '挂载'} Timer
      </button>
      {showTimer && <Timer />}
    </div>
  )
}

// 清理函数执行时机：
// 1. 组件卸载时
// 2. 依赖变化时（先旧清理 → 再新 effect）
//
// 规则："开启"了什么就要"关闭"它
// setInterval → clearInterval
// addEventListener → removeEventListener
//
// Vue 对比：beforeDestroy 里做的清理
// → React 在 useEffect 的 return 函数里做`

export { UseEffectCleanup, code }

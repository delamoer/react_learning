// useRef 综合练习：秒表
import { useRef, useState } from 'react'

function UseRefPractice() {
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [laps, setLaps] = useState([])
  const timerRef = useRef(null)
  const startTimeRef = useRef(0)
  const displayRef = useRef(null)

  // 格式化时间
  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000)
    const seconds = Math.floor((ms % 60000) / 1000)
    const centiseconds = Math.floor((ms % 1000) / 10)
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`
  }

  const handleStart = () => {
    if (isRunning) return
    setIsRunning(true)
    startTimeRef.current = Date.now() - time
    timerRef.current = setInterval(() => {
      setTime(Date.now() - startTimeRef.current)
    }, 10)
  }

  const handleStop = () => {
    clearInterval(timerRef.current)
    timerRef.current = null
    setIsRunning(false)
  }

  const handleReset = () => {
    handleStop()
    setTime(0)
    setLaps([])
  }

  const handleLap = () => {
    setLaps(prev => [...prev, time])
    // 闪烁效果：用 ref 直接操作 DOM
    if (displayRef.current) {
      displayRef.current.style.color = '#1890ff'
      setTimeout(() => {
        if (displayRef.current) {
          displayRef.current.style.color = '#333'
        }
      }, 200)
    }
  }

  return (
    <div>
      <h3>秒表</h3>
      <p style={tipStyle}>
        综合运用：useRef 存定时器ID + 存开始时间 + 操作DOM闪烁效果 / useState 存显示数据
      </p>

      <div ref={displayRef} style={displayStyle}>
        {formatTime(time)}
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {!isRunning ? (
          <button onClick={handleStart} style={startBtn}>开始</button>
        ) : (
          <button onClick={handleStop} style={stopBtn}>暂停</button>
        )}
        <button onClick={handleLap} disabled={!isRunning} style={isRunning ? lapBtn : disabledBtn}>
          计次
        </button>
        <button onClick={handleReset} style={resetBtn}>重置</button>
      </div>

      {laps.length > 0 && (
        <div>
          <h4>计次记录</h4>
          <table style={{ borderCollapse: 'collapse', fontSize: 14, width: '100%' }}>
            <thead>
              <tr>
                <th style={thStyle}>次数</th>
                <th style={thStyle}>时间</th>
                <th style={thStyle}>间隔</th>
              </tr>
            </thead>
            <tbody>
              {laps.map((lap, i) => (
                <tr key={i}>
                  <td style={tdStyle}>#{i + 1}</td>
                  <td style={tdStyle}>{formatTime(lap)}</td>
                  <td style={tdStyle}>{formatTime(i === 0 ? lap : lap - laps[i - 1])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h3 style={{ marginTop: 24 }}>涉及知识点</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr>
            <th style={thStyle}>数据</th>
            <th style={thStyle}>用什么</th>
            <th style={thStyle}>原因</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>显示时间 time</td><td style={tdStyle}>useState</td><td style={tdStyle}>要显示在页面上</td></tr>
          <tr><td style={tdStyle}>是否运行 isRunning</td><td style={tdStyle}>useState</td><td style={tdStyle}>控制按钮显示</td></tr>
          <tr><td style={tdStyle}>计次记录 laps</td><td style={tdStyle}>useState</td><td style={tdStyle}>要渲染列表</td></tr>
          <tr><td style={tdStyle}>定时器 ID</td><td style={tdStyle}>useRef</td><td style={tdStyle}>不需要显示，只需要清除时用</td></tr>
          <tr><td style={tdStyle}>开始时间戳</td><td style={tdStyle}>useRef</td><td style={tdStyle}>不需要显示，只参与计算</td></tr>
          <tr><td style={tdStyle}>闪烁 DOM</td><td style={tdStyle}>useRef</td><td style={tdStyle}>直接操作 DOM 样式</td></tr>
        </tbody>
      </table>
    </div>
  )
}

const displayStyle = { fontSize: 48, fontFamily: 'monospace', fontWeight: 'bold', margin: '16px 0', transition: 'color 0.2s' }
const tipStyle = { color: '#999', fontSize: 12 }
const startBtn = { background: '#52c41a', color: '#fff', border: 'none', padding: '6px 20px', borderRadius: 4, cursor: 'pointer', fontSize: 14 }
const stopBtn = { background: '#ff4d4f', color: '#fff', border: 'none', padding: '6px 20px', borderRadius: 4, cursor: 'pointer', fontSize: 14 }
const lapBtn = { background: '#1890ff', color: '#fff', border: 'none', padding: '6px 20px', borderRadius: 4, cursor: 'pointer', fontSize: 14 }
const resetBtn = { background: '#fff', color: '#333', border: '1px solid #d9d9d9', padding: '6px 20px', borderRadius: 4, cursor: 'pointer', fontSize: 14 }
const disabledBtn = { background: '#f5f5f5', color: '#bbb', border: '1px solid #d9d9d9', padding: '6px 20px', borderRadius: 4, cursor: 'not-allowed', fontSize: 14 }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// useRef 综合练习：秒表
import { useRef, useState } from 'react'

function UseRefPractice() {
  // useState：需要显示在页面上的数据
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [laps, setLaps] = useState([])

  // useRef：不需要触发渲染的数据
  const timerRef = useRef(null)        // 定时器 ID
  const startTimeRef = useRef(0)       // 开始时间戳
  const displayRef = useRef(null)      // DOM 引用（闪烁效果）

  const handleStart = () => {
    setIsRunning(true)
    startTimeRef.current = Date.now() - time
    timerRef.current = setInterval(() => {
      setTime(Date.now() - startTimeRef.current)
    }, 10)
  }

  const handleStop = () => {
    clearInterval(timerRef.current)
    timerRef.current = null
    setIsRunning(false)
  }

  const handleLap = () => {
    setLaps(prev => [...prev, time])
    // 直接操作 DOM 做闪烁
    displayRef.current.style.color = '#1890ff'
    setTimeout(() => {
      displayRef.current.style.color = '#333'
    }, 200)
  }

  return (
    <div>
      <div ref={displayRef}>{formatTime(time)}</div>
      <button onClick={handleStart}>开始</button>
      <button onClick={handleStop}>暂停</button>
      <button onClick={handleLap}>计次</button>
    </div>
  )
}

// 判断标准总结：
// 要显示在页面 → useState（time, isRunning, laps）
// 不需要显示   → useRef（timerRef, startTimeRef, displayRef）`

export { UseRefPractice, code }

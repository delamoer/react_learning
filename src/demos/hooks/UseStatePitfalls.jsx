// useState 常见坑：异步更新、函数式更新、初始化
import { useState } from 'react'

function UseStatePitfalls() {
  const [count, setCount] = useState(0)
  const [list, setList] = useState(() => {
    // 函数式初始化：只在组件首次渲染时执行一次
    // 适合需要计算的初始值（比如从 localStorage 读取）
    console.log('初始化函数执行了（只执行一次）')
    return [1, 2, 3]
  })

  // 坑1：连续调用 set，值不会累加
  const handleBugClick = () => {
    setCount(count + 1)
    setCount(count + 1)
    setCount(count + 1)
    // 预期 +3，实际只 +1！
    // 因为三次调用拿到的 count 都是同一个旧值
  }

  // 正确：用函数式更新
  const handleCorrectClick = () => {
    setCount(prev => prev + 1)
    setCount(prev => prev + 1)
    setCount(prev => prev + 1)
    // prev 每次都是最新值，所以能正确 +3
  }

  // 坑2：set 后立即读，拿到的还是旧值
  const handleReadAfterSet = () => {
    setCount(count + 1)
    console.log('set 后立即读 count:', count)
    // 打印的还是旧值！state 更新是异步的
    // 要在下次渲染时才能拿到新值
  }

  return (
    <div>
      <h3>坑1：连续调用 set 不累加</h3>
      <p>当前 count：{count}</p>
      <button onClick={handleBugClick} style={dangerBtn}>
        连续 +1 三次（Bug 版，只加1）
      </button>{' '}
      <button onClick={handleCorrectClick} style={successBtn}>
        连续 +1 三次（正确版，加3）
      </button>{' '}
      <button onClick={() => setCount(0)}>重置</button>

      <p style={warnStyle}>
        ✗ setCount(count + 1) 三次 → 同一个 count 值计算三次 → 只加1<br />
        ✓ setCount(prev =&gt; prev + 1) 三次 → 每次基于最新值 → 加3
      </p>

      <pre style={codeStyle}>{`// 错误：三次拿到的 count 都是同一个旧值
setCount(count + 1)  // 0 + 1 = 1
setCount(count + 1)  // 0 + 1 = 1（还是旧的 count）
setCount(count + 1)  // 0 + 1 = 1

// 正确：函数式更新，prev 是最新值
setCount(prev => prev + 1)  // 0 → 1
setCount(prev => prev + 1)  // 1 → 2
setCount(prev => prev + 1)  // 2 → 3`}</pre>

      <h3>坑2：set 后立即读值</h3>
      <button onClick={handleReadAfterSet}>
        set 后读值（看控制台 F12）
      </button>
      <p style={warnStyle}>
        state 更新是「异步」的！set 之后立即读，拿到的还是旧值。<br />
        新值在下一次渲染时才能拿到。
      </p>
      <p style={tipStyle}>
        Vue 也一样：this.count = 5 后立即读 this.count 还是旧值，
        需要 $nextTick。React 没有 nextTick，靠下次渲染。
      </p>

      <h3>坑3：初始值是对象时的性能</h3>
      <p>list: [{list.join(', ')}]</p>
      <p style={tipStyle}>
        如果初始值需要复杂计算，用函数式初始化：useState(() =&gt; 计算结果)<br />
        函数只在首次渲染时执行，后续渲染会跳过
      </p>

      <h3>规则总结</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr>
            <th style={thStyle}>场景</th>
            <th style={thStyle}>用法</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>普通更新</td><td style={tdStyle}>setCount(newValue)</td></tr>
          <tr><td style={tdStyle}>基于旧值更新</td><td style={tdStyle}>setCount(prev =&gt; prev + 1)</td></tr>
          <tr><td style={tdStyle}>复杂初始值</td><td style={tdStyle}>useState(() =&gt; computeInitial())</td></tr>
          <tr><td style={tdStyle}>对象/数组</td><td style={tdStyle}>必须传新引用，不能直接修改</td></tr>
        </tbody>
      </table>
    </div>
  )
}

const tipStyle = { color: '#999', fontSize: 12 }
const warnStyle = { color: '#d4380d', fontSize: 13, background: '#fff2e8', padding: 8, borderRadius: 4 }
const codeStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 13 }
const dangerBtn = { background: '#ff4d4f', color: '#fff', border: 'none', padding: '4px 12px', borderRadius: 4, cursor: 'pointer' }
const successBtn = { background: '#52c41a', color: '#fff', border: 'none', padding: '4px 12px', borderRadius: 4, cursor: 'pointer' }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// useState 常见坑：异步更新、函数式更新
import { useState } from 'react'

function UseStatePitfalls() {
  const [count, setCount] = useState(0)

  // 函数式初始化：只执行一次，适合复杂计算
  const [list, setList] = useState(() => {
    console.log('只执行一次')
    return [1, 2, 3]
  })

  // 坑1：连续 set 不累加
  const handleBugClick = () => {
    setCount(count + 1)  // 三次都基于同一个旧 count
    setCount(count + 1)
    setCount(count + 1)  // 结果只 +1
  }

  // 正确：函数式更新
  const handleCorrectClick = () => {
    setCount(prev => prev + 1)  // prev 每次是最新值
    setCount(prev => prev + 1)
    setCount(prev => prev + 1)  // 结果 +3
  }

  // 坑2：set 后立即读还是旧值
  const handleRead = () => {
    setCount(count + 1)
    console.log(count)  // 还是旧值！更新是异步的
  }

  return (...)
}

// 规则总结：
// 1. 普通更新：setCount(5)
// 2. 基于旧值：setCount(prev => prev + 1)
// 3. 复杂初始值：useState(() => compute())
// 4. 对象/数组：必须新引用
//
// Vue 对比：
// Vue 也有异步更新（$nextTick），机制类似
// 但 Vue 没有"连续赋值不累加"的坑（因为用 setter 拦截）`

export { UseStatePitfalls, code }

// useMemo 与 useCallback：性能优化的两把利器
// useMemo 类比 Vue 的 computed，useCallback 缓存函数引用
import { useState, useMemo, useCallback, memo } from 'react'

// ===== 模拟大量数据 =====
const generateItems = () => {
  const items = []
  for (let i = 1; i <= 2000; i++) {
    items.push({ id: i, name: `商品${i}`, price: Math.floor(Math.random() * 1000) + 10, category: ['电子', '服装', '食品', '图书'][i % 4] })
  }
  return items
}
const ALL_ITEMS = generateItems()

// ===== React.memo 包裹的子组件（类比 Vue 的自动浅比较） =====
// React.memo：如果 props 没变，跳过重新渲染
const ExpensiveChild = memo(function ExpensiveChild({ onClick, label }) {
  console.log(`[ExpensiveChild] "${label}" 渲染了`)
  return (
    <button onClick={onClick} style={btnStyle}>
      {label}（看控制台是否重复渲染）
    </button>
  )
})

function UseMemoCallback() {
  const [count, setCount] = useState(0)
  const [keyword, setKeyword] = useState('')
  const [minPrice, setMinPrice] = useState(0)
  const [showExpensive, setShowExpensive] = useState(false)

  // ===== 1. useMemo：缓存计算结果（类比 Vue 的 computed） =====
  // 只在 keyword 或 minPrice 变化时重新计算，count 变化不会触发
  const filteredItems = useMemo(() => {
    console.log('[useMemo] 正在过滤列表...（只在 keyword/minPrice 变化时才执行）')
    return ALL_ITEMS.filter(item => {
      const matchKeyword = !keyword || item.name.includes(keyword) || item.category.includes(keyword)
      const matchPrice = item.price >= minPrice
      return matchKeyword && matchPrice
    })
  }, [keyword, minPrice])  // 依赖数组：只有这些值变了才重新计算

  // 不用 useMemo 的对比（每次渲染都算）
  const unfilteredCount = ALL_ITEMS.length  // 这个简单计算不需要 useMemo

  // ===== 2. useCallback：缓存函数引用 =====
  // 没有 useCallback：每次渲染都创建新函数 → 传给子组件 → 子组件 props 变了 → 重新渲染
  // 有 useCallback：函数引用不变 → 子组件 props 不变 → 跳过渲染（配合 React.memo）
  const handleReset = useCallback(() => {
    setKeyword('')
    setMinPrice(0)
    console.log('[useCallback] handleReset 被调用')
  }, [])  // 空依赖：函数永远不变

  const handleToggleExpensive = useCallback(() => {
    setShowExpensive(prev => !prev)
  }, [])

  // 故意不用 useCallback 的函数做对比
  const handleCountAdd = () => {
    setCount(prev => prev + 1)
    console.log('[无 useCallback] handleCountAdd 每次渲染都是新函数')
  }

  return (
    <div>
      <h3>1. useMemo — 缓存昂贵计算（类比 Vue computed）</h3>
      <div style={{ display: 'flex', gap: 12, marginBottom: 8, flexWrap: 'wrap' }}>
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="搜索商品名或分类"
          style={inputStyle}
        />
        <label>
          最低价格：
          <input
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(Number(e.target.value))}
            style={{ ...inputStyle, width: 80 }}
          />
        </label>
      </div>
      <p>
        全部 {unfilteredCount} 件 → 筛选后 <strong>{filteredItems.length}</strong> 件
      </p>
      <div style={{ maxHeight: 120, overflow: 'auto', background: '#f9f9f9', padding: 8, borderRadius: 4, fontSize: 13 }}>
        {filteredItems.slice(0, 20).map(item => (
          <span key={item.id} style={{ marginRight: 12 }}>
            {item.name}(¥{item.price})
          </span>
        ))}
        {filteredItems.length > 20 && <span style={{ color: '#999' }}>...还有 {filteredItems.length - 20} 件</span>}
      </div>
      <p style={tipStyle}>
        打开控制台：修改搜索框会看到 [useMemo] 日志，点下面计数器不会触发过滤
      </p>

      <h3>2. useCallback — 缓存函数引用（配合 React.memo）</h3>
      <p>计数器（与过滤无关）：{count}</p>
      <button onClick={handleCountAdd} style={btnStyle}>
        +1（每次渲染创建新函数）
      </button>
      <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
        <ExpensiveChild onClick={handleReset} label="重置过滤（useCallback）" />
        <ExpensiveChild onClick={handleToggleExpensive} label="切换显示（useCallback）" />
      </div>
      <p style={tipStyle}>
        点 +1 时看控制台：用了 useCallback 的子组件不会重复渲染，因为函数引用没变
      </p>
      {showExpensive && (
        <p style={{ color: '#52c41a', fontWeight: 'bold' }}>切换成功！这个状态由 useCallback 缓存的函数控制</p>
      )}

      <h3>3. 什么时候该用 / 不该用</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 13, width: '100%' }}>
        <thead>
          <tr>
            <th style={thStyle}>场景</th>
            <th style={thStyle}>用不用</th>
            <th style={thStyle}>原因</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>过滤 2000 条数据</td><td style={tdGreenStyle}>useMemo</td><td style={tdStyle}>计算昂贵，值得缓存</td></tr>
          <tr><td style={tdStyle}>简单的 a + b</td><td style={tdRedStyle}>不用</td><td style={tdStyle}>计算太便宜，缓存本身有开销</td></tr>
          <tr><td style={tdStyle}>传函数给 React.memo 子组件</td><td style={tdGreenStyle}>useCallback</td><td style={tdStyle}>防止子组件无意义重渲染</td></tr>
          <tr><td style={tdStyle}>onClick 直接写在当前组件</td><td style={tdRedStyle}>不用</td><td style={tdStyle}>没有子组件需要比较 props</td></tr>
          <tr><td style={tdStyle}>useEffect 的依赖是函数</td><td style={tdGreenStyle}>useCallback</td><td style={tdStyle}>稳定引用，避免无限循环</td></tr>
        </tbody>
      </table>

      <h3>4. Vue 对比</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr>
            <th style={thStyle}>React</th>
            <th style={thStyle}>Vue 2</th>
            <th style={thStyle}>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>useMemo(fn, deps)</td><td style={tdStyle}>computed</td><td style={tdStyle}>缓存计算结果，依赖变了才重新算</td></tr>
          <tr><td style={tdStyle}>useCallback(fn, deps)</td><td style={tdStyle}>无直接对应</td><td style={tdStyle}>Vue 的响应式系统天然解决了这个问题</td></tr>
          <tr><td style={tdStyle}>React.memo(Comp)</td><td style={tdStyle}>自动浅比较</td><td style={tdStyle}>Vue 自动 diff，React 需手动声明</td></tr>
        </tbody>
      </table>

      <h3>5. 语法速记</h3>
      <pre style={codeStyle}>{`// useMemo：缓存 值
const result = useMemo(() => {
  return 昂贵计算(a, b)
}, [a, b])  // a 或 b 变了才重算

// useCallback：缓存 函数
const fn = useCallback(() => {
  doSomething(a)
}, [a])  // a 变了才创建新函数

// 其实 useCallback(fn, deps) 等价于 useMemo(() => fn, deps)`}</pre>
    </div>
  )
}

const tipStyle = { color: '#999', fontSize: 12 }
const inputStyle = { padding: '6px 12px', fontSize: 14, border: '1px solid #d9d9d9', borderRadius: 4 }
const btnStyle = { border: '1px solid #d9d9d9', padding: '4px 12px', borderRadius: 4, cursor: 'pointer', background: '#fff' }
const codeStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 13 }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }
const tdGreenStyle = { ...tdStyle, color: '#52c41a', fontWeight: 'bold' }
const tdRedStyle = { ...tdStyle, color: '#ff4d4f', fontWeight: 'bold' }

const code = `// useMemo 与 useCallback：性能优化的两把利器
// useMemo 类比 Vue 的 computed，useCallback 缓存函数引用
import { useState, useMemo, useCallback, memo } from 'react'

// 模拟 2000 条商品数据
const ALL_ITEMS = generateItems()  // [{ id, name, price, category }]

// React.memo：props 没变就跳过渲染（Vue 自动做，React 需手动声明）
const ExpensiveChild = memo(function ExpensiveChild({ onClick, label }) {
  console.log(\`[ExpensiveChild] "\${label}" 渲染了\`)
  return <button onClick={onClick}>{label}</button>
})

function UseMemoCallback() {
  const [count, setCount] = useState(0)
  const [keyword, setKeyword] = useState('')
  const [minPrice, setMinPrice] = useState(0)

  // ===== useMemo：缓存过滤结果（类比 Vue computed）=====
  // 只在 keyword/minPrice 变化时重新计算
  // count 变化不会触发过滤（这就是 useMemo 的价值）
  const filteredItems = useMemo(() => {
    console.log('[useMemo] 正在过滤...')
    return ALL_ITEMS.filter(item => {
      const matchKeyword = !keyword || item.name.includes(keyword)
      const matchPrice = item.price >= minPrice
      return matchKeyword && matchPrice
    })
  }, [keyword, minPrice])

  // ===== useCallback：缓存函数引用 =====
  // 配合 React.memo，防止子组件因为函数引用变化而重渲染
  const handleReset = useCallback(() => {
    setKeyword('')
    setMinPrice(0)
  }, [])  // 空依赖：函数永远不变

  // 没用 useCallback 的函数（每次渲染都是新引用）
  const handleCountAdd = () => setCount(prev => prev + 1)

  return (
    <div>
      <input value={keyword} onChange={e => setKeyword(e.target.value)} />
      <p>筛选后 {filteredItems.length} 件</p>
      <button onClick={handleCountAdd}>+1（{count}）</button>
      {/* 点 +1 时，用 useCallback 的子组件不会重渲染 */}
      <ExpensiveChild onClick={handleReset} label="重置" />
    </div>
  )
}

// ===== 学习笔记 =====
//
// 1. useMemo vs computed（Vue）：
//    - Vue computed 自动追踪依赖
//    - useMemo 需要手动写依赖数组 [keyword, minPrice]
//    - 效果一样：依赖没变就返回缓存值
//
// 2. useCallback 本质：
//    useCallback(fn, deps) === useMemo(() => fn, deps)
//    它缓存的是函数本身，不是函数的返回值
//
// 3. React.memo 是关键搭档：
//    useCallback 单独用没意义！
//    必须配合 React.memo 子组件，才能利用稳定的函数引用跳过渲染
//
// 4. 什么时候不用：
//    - 简单计算（a + b）→ useMemo 的开销比计算本身还大
//    - 函数只在当前组件用 → 不需要 useCallback
//    - 没有 React.memo 的子组件 → useCallback 毫无意义
//
// 5. Vue 不需要这些的原因：
//    Vue 的响应式系统自动追踪依赖，自动做浅比较
//    React 函数组件每次渲染都重新执行，需要手动优化`

export { UseMemoCallback, code }

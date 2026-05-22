// 列表渲染：用 Array.map() 返回 JSX 数组（类比 Vue 的 v-for）
function ListRender() {
  const fruits = [
    { id: 1, name: '苹果', price: 5 },
    { id: 2, name: '香蕉', price: 3 },
    { id: 3, name: '橘子', price: 4 },
  ]

  const tags = ['React', 'JavaScript', '前端']

  return (
    <div>
      <h3>基础列表（必须加 key）</h3>
      <ul>
        {fruits.map(item => (
          <li key={item.id}>{item.name} - ¥{item.price}</li>
        ))}
      </ul>

      <h3>带索引</h3>
      <ol>
        {fruits.map((item, index) => (
          <li key={item.id}>
            第{index + 1}个：{item.name}
          </li>
        ))}
      </ol>

      <h3>简单数组（没有 id 时用 index 做 key）</h3>
      <div>
        {tags.map((tag, index) => (
          <span key={index} style={{
            background: '#e0e0e0',
            padding: '2px 8px',
            marginRight: 8,
            borderRadius: 4,
          }}>
            {tag}
          </span>
        ))}
      </div>

      <h3>列表 + 条件组合</h3>
      <ul>
        {fruits
          .filter(item => item.price > 3)
          .map(item => (
            <li key={item.id}>{item.name}（贵的）</li>
          ))}
      </ul>
    </div>
  )
}

const code = `// 列表渲染：用 Array.map() 返回 JSX 数组（类比 Vue 的 v-for）
function ListRender() {
  const fruits = [
    { id: 1, name: '苹果', price: 5 },
    { id: 2, name: '香蕉', price: 3 },
    { id: 3, name: '橘子', price: 4 },
  ]

  const tags = ['React', 'JavaScript', '前端']

  return (
    <div>
      <h3>基础列表（必须加 key）</h3>
      <ul>
        {fruits.map(item => (
          <li key={item.id}>{item.name} - ¥{item.price}</li>
        ))}
      </ul>

      <h3>带索引</h3>
      <ol>
        {fruits.map((item, index) => (
          <li key={item.id}>
            第{index + 1}个：{item.name}
          </li>
        ))}
      </ol>

      <h3>简单数组（没有 id 时用 index 做 key）</h3>
      <div>
        {tags.map((tag, index) => (
          <span key={index} style={{
            background: '#e0e0e0',
            padding: '2px 8px',
            marginRight: 8,
            borderRadius: 4,
          }}>
            {tag}
          </span>
        ))}
      </div>

      <h3>列表 + 条件组合</h3>
      <ul>
        {fruits
          .filter(item => item.price > 3)
          .map(item => (
            <li key={item.id}>{item.name}（贵的）</li>
          ))}
      </ul>
    </div>
  )
}

// key 规则：
// - 有唯一 id → 用 id
// - 纯展示不增删排序 → 可用 index
// - 绝对不用 Math.random()
//
// Vue 对比：v-for="item in list" :key="item.id"
// → list.map(item => <li key={item.id}>)`

export { ListRender, code }

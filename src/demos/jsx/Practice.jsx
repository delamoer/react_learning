// JSX 综合练习：用前面学的所有知识做一个简单的商品列表
function Practice() {
  const shopName = 'React 小卖部'
  const isOpen = true

  const products = [
    { id: 1, name: '可乐', price: 3, inStock: true, tag: '饮料' },
    { id: 2, name: '薯片', price: 8, inStock: true, tag: '零食' },
    { id: 3, name: '泡面', price: 5, inStock: false, tag: '速食' },
    { id: 4, name: '矿泉水', price: 2, inStock: true, tag: '饮料' },
    { id: 5, name: '巧克力', price: 12, inStock: true, tag: '零食' },
  ]

  const total = products
    .filter(p => p.inStock)
    .reduce((sum, p) => sum + p.price, 0)

  return (
    <div>
      <h3>{shopName} {isOpen ? '🟢 营业中' : '🔴 已打烊'}</h3>

      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th style={thStyle}>商品</th>
            <th style={thStyle}>价格</th>
            <th style={thStyle}>分类</th>
            <th style={thStyle}>状态</th>
          </tr>
        </thead>
        <tbody>
          {products.map(item => (
            <tr key={item.id} style={{ opacity: item.inStock ? 1 : 0.4 }}>
              <td style={tdStyle}>{item.name}</td>
              <td style={tdStyle}>¥{item.price}</td>
              <td style={tdStyle}>
                <span style={{
                  background: item.tag === '饮料' ? '#e6f7ff' : '#fff7e6',
                  padding: '2px 6px',
                  borderRadius: 4,
                  fontSize: 12,
                }}>
                  {item.tag}
                </span>
              </td>
              <td style={tdStyle}>
                {item.inStock ? '有货' : '缺货'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p style={{ marginTop: 12, fontWeight: 'bold' }}>
        有货商品合计：¥{total}
      </p>

      {!isOpen && <p style={{ color: 'red' }}>抱歉，已打烊，明天再来吧！</p>}
    </div>
  )
}

const thStyle = { border: '1px solid #ccc', padding: '6px 12px', background: '#fafafa', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '6px 12px' }

const code = `// JSX 综合练习：用前面学的所有知识做一个简单的商品列表
function Practice() {
  const shopName = 'React 小卖部'
  const isOpen = true

  const products = [
    { id: 1, name: '可乐', price: 3, inStock: true, tag: '饮料' },
    { id: 2, name: '薯片', price: 8, inStock: true, tag: '零食' },
    { id: 3, name: '泡面', price: 5, inStock: false, tag: '速食' },
    { id: 4, name: '矿泉水', price: 2, inStock: true, tag: '饮料' },
    { id: 5, name: '巧克力', price: 12, inStock: true, tag: '零食' },
  ]

  const total = products
    .filter(p => p.inStock)
    .reduce((sum, p) => sum + p.price, 0)

  return (
    <div>
      <h3>{shopName} {isOpen ? '🟢 营业中' : '🔴 已打烊'}</h3>

      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th style={thStyle}>商品</th>
            <th style={thStyle}>价格</th>
            <th style={thStyle}>分类</th>
            <th style={thStyle}>状态</th>
          </tr>
        </thead>
        <tbody>
          {products.map(item => (
            <tr key={item.id} style={{ opacity: item.inStock ? 1 : 0.4 }}>
              <td style={tdStyle}>{item.name}</td>
              <td style={tdStyle}>¥{item.price}</td>
              <td style={tdStyle}>
                <span style={{
                  background: item.tag === '饮料' ? '#e6f7ff' : '#fff7e6',
                  padding: '2px 6px',
                  borderRadius: 4,
                  fontSize: 12,
                }}>
                  {item.tag}
                </span>
              </td>
              <td style={tdStyle}>
                {item.inStock ? '有货' : '缺货'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p style={{ marginTop: 12, fontWeight: 'bold' }}>
        有货商品合计：¥{total}
      </p>

      {!isOpen && <p style={{ color: 'red' }}>抱歉，已打烊，明天再来吧！</p>}
    </div>
  )
}

const thStyle = { border: '1px solid #ccc', padding: '6px 12px', background: '#fafafa', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '6px 12px' }

// 试一试：
// 1. 把 isOpen 改成 false 看打烊效果
// 2. 添加一个新商品到数组里
// 3. 把 tag 的颜色改成你喜欢的
// 4. 加一个"贵的商品"筛选（price > 5）`

export { Practice, code }

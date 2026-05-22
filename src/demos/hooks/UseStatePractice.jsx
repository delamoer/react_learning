// useState 综合练习：购物车
import { useState } from 'react'

const initialProducts = [
  { id: 1, name: '苹果', price: 5, emoji: '🍎' },
  { id: 2, name: '面包', price: 8, emoji: '🍞' },
  { id: 3, name: '牛奶', price: 12, emoji: '🥛' },
  { id: 4, name: '鸡蛋', price: 15, emoji: '🥚' },
  { id: 5, name: '咖啡', price: 20, emoji: '☕' },
]

function UseStatePractice() {
  // 购物车：数组 state，每项有 product 和 quantity
  const [cart, setCart] = useState([])
  const [keyword, setKeyword] = useState('')

  // 添加到购物车
  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id)
    if (existing) {
      // 已有：数量+1（map 返回新数组）
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      // 没有：添加新项
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  // 修改数量
  const updateQuantity = (id, delta) => {
    setCart(cart
      .map(item => item.id === id ? { ...item, quantity: item.quantity + delta } : item)
      .filter(item => item.quantity > 0)
    )
  }

  // 清空购物车
  const clearCart = () => setCart([])

  // 搜索过滤
  const filteredProducts = initialProducts.filter(p =>
    p.name.includes(keyword)
  )

  // 计算总价
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div>
      <h3>商品列表</h3>
      <input
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="搜索商品..."
        style={inputStyle}
      />
      <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
        {filteredProducts.map(product => (
          <div key={product.id} style={productStyle}>
            <span style={{ fontSize: 24 }}>{product.emoji}</span>
            <span>{product.name}</span>
            <span style={{ color: '#999' }}>¥{product.price}</span>
            <button onClick={() => addToCart(product)} style={addBtn}>加入</button>
          </div>
        ))}
      </div>

      <h3>
        购物车
        {totalCount > 0 && <span style={badgeStyle}>{totalCount}</span>}
      </h3>
      {cart.length === 0 ? (
        <p style={{ color: '#999' }}>空空如也~</p>
      ) : (
        <>
          <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 14 }}>
            <thead>
              <tr>
                <th style={thStyle}>商品</th>
                <th style={thStyle}>单价</th>
                <th style={thStyle}>数量</th>
                <th style={thStyle}>小计</th>
              </tr>
            </thead>
            <tbody>
              {cart.map(item => (
                <tr key={item.id}>
                  <td style={tdStyle}>{item.emoji} {item.name}</td>
                  <td style={tdStyle}>¥{item.price}</td>
                  <td style={tdStyle}>
                    <button onClick={() => updateQuantity(item.id, -1)} style={qtyBtn}>-</button>
                    <span style={{ margin: '0 8px' }}>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)} style={qtyBtn}>+</button>
                  </td>
                  <td style={tdStyle}>¥{item.price * item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
            <button onClick={clearCart} style={{ color: '#ff4d4f', background: 'none', border: 'none', cursor: 'pointer' }}>
              清空购物车
            </button>
            <span style={{ fontSize: 18, fontWeight: 'bold' }}>
              合计：¥{total}
            </span>
          </div>
        </>
      )}

      <h3 style={{ marginTop: 24 }}>涉及知识点</h3>
      <ul style={{ fontSize: 13, color: '#666' }}>
        <li>数组 state 的增删改（展开运算符 + map/filter）</li>
        <li>字符串 state 做搜索过滤</li>
        <li>基于 state 的派生计算（total、totalCount）</li>
        <li>条件渲染（空购物车提示）</li>
        <li>组件事件处理</li>
      </ul>
    </div>
  )
}

const inputStyle = { padding: '6px 12px', fontSize: 14, width: '100%', boxSizing: 'border-box' }
const productStyle = { display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', border: '1px solid #e8e8e8', borderRadius: 8 }
const addBtn = { background: '#1890ff', color: '#fff', border: 'none', padding: '2px 10px', borderRadius: 4, cursor: 'pointer' }
const qtyBtn = { width: 24, height: 24, border: '1px solid #d9d9d9', borderRadius: 4, cursor: 'pointer', background: '#fff' }
const badgeStyle = { background: '#ff4d4f', color: '#fff', borderRadius: '50%', padding: '1px 7px', fontSize: 12, marginLeft: 8 }
const thStyle = { border: '1px solid #ccc', padding: '6px 12px', background: '#fafafa', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '6px 12px' }

const code = `// useState 综合练习：购物车
import { useState } from 'react'

const initialProducts = [
  { id: 1, name: '苹果', price: 5, emoji: '🍎' },
  { id: 2, name: '面包', price: 8, emoji: '🍞' },
  { id: 3, name: '牛奶', price: 12, emoji: '🥛' },
]

function UseStatePractice() {
  const [cart, setCart] = useState([])
  const [keyword, setKeyword] = useState('')

  // 添加到购物车
  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id)
    if (existing) {
      // 已有：数量+1
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      // 没有：新增
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  // 修改数量（减到0自动删除）
  const updateQuantity = (id, delta) => {
    setCart(cart
      .map(item => item.id === id
        ? { ...item, quantity: item.quantity + delta }
        : item)
      .filter(item => item.quantity > 0)
    )
  }

  // 清空
  const clearCart = () => setCart([])

  // 搜索过滤（派生数据，不需要额外 state）
  const filteredProducts = initialProducts.filter(p =>
    p.name.includes(keyword)
  )

  // 计算总价（也是派生数据）
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (...)
}

// 涉及知识点：
// 1. 数组 state 增删改（展开 + map + filter）
// 2. 字符串 state 做搜索
// 3. 派生数据：不需要额外 state，从现有 state 算出来
// 4. 条件渲染：空购物车提示
//
// 试一试：
// 1. 加一个"只看购物车中的商品"筛选
// 2. 加一个优惠券功能（满30减5）
// 3. 把商品列表和购物车拆成独立组件`

export { UseStatePractice, code }

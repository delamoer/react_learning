// Redux 综合练习：购物车（多 Slice 协作）
// 结合前面学的 createSlice、configureStore、useSelector、useDispatch
import { configureStore, createSlice } from '@reduxjs/toolkit'
import { Provider, useSelector, useDispatch } from 'react-redux'

// ===== 商品 Slice =====
const productsSlice = createSlice({
  name: 'products',
  initialState: {
    list: [
      { id: 1, name: 'React 实战教程', price: 99, stock: 10, image: '📘' },
      { id: 2, name: 'TypeScript 入门', price: 79, stock: 5, image: '📗' },
      { id: 3, name: 'Node.js 全栈开发', price: 129, stock: 3, image: '📕' },
      { id: 4, name: 'CSS 设计模式', price: 59, stock: 8, image: '📙' },
    ],
  },
  reducers: {
    // 减少库存（添加到购物车时调用）
    decreaseStock: (state, action) => {
      const product = state.list.find((p) => p.id === action.payload)
      if (product && product.stock > 0) {
        product.stock -= 1
      }
    },
    // 恢复库存（从购物车移除时调用）
    increaseStock: (state, action) => {
      const { id, quantity } = action.payload
      const product = state.list.find((p) => p.id === id)
      if (product) {
        product.stock += quantity
      }
    },
  },
})

// ===== 购物车 Slice =====
const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],  // [{ id, name, price, quantity, image }]
  },
  reducers: {
    addToCart: (state, action) => {
      const { id, name, price, image } = action.payload
      const existingItem = state.items.find((item) => item.id === id)
      if (existingItem) {
        // 已在购物车：数量 +1
        existingItem.quantity += 1
      } else {
        // 新添加到购物车
        state.items.push({ id, name, price, quantity: 1, image })
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload
      const item = state.items.find((item) => item.id === id)
      if (item && quantity > 0) {
        item.quantity = quantity
      }
    },
    clearCart: (state) => {
      state.items = []
    },
  },
})

const { decreaseStock, increaseStock } = productsSlice.actions
const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions

// ===== Store：组合多个 Slice =====
const store = configureStore({
  reducer: {
    products: productsSlice.reducer,
    cart: cartSlice.reducer,
    // 类比 Vuex 的 modules: { products, cart }
  },
})

// ===== 商品列表组件 =====
function ProductList() {
  const dispatch = useDispatch()
  const products = useSelector((state) => state.products.list)

  const handleAddToCart = (product) => {
    if (product.stock <= 0) return
    // 同时派发两个 action（修改两个 slice 的状态）
    dispatch(addToCart(product))
    dispatch(decreaseStock(product.id))
  }

  return (
    <div>
      <h4 style={{ margin: '0 0 12px', color: '#333' }}>商品列表</h4>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {products.map((product) => (
          <div key={product.id} style={productCardStyle}>
            <div style={{ fontSize: 32, textAlign: 'center' }}>{product.image}</div>
            <div style={{ fontWeight: 'bold', fontSize: 14 }}>{product.name}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
              <span style={{ color: '#ff4d4f', fontWeight: 'bold' }}>¥{product.price}</span>
              <span style={{ color: '#999', fontSize: 12 }}>库存：{product.stock}</span>
            </div>
            <button
              style={{
                ...btnStyle,
                width: '100%',
                marginTop: 8,
                background: product.stock > 0 ? '#1890ff' : '#d9d9d9',
                cursor: product.stock > 0 ? 'pointer' : 'not-allowed',
              }}
              onClick={() => handleAddToCart(product)}
              disabled={product.stock <= 0}
            >
              {product.stock > 0 ? '加入购物车' : '已售罄'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

// ===== 购物车组件 =====
function ShoppingCart() {
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.cart.items)

  // 计算总价（派生数据，类比 Vuex 的 getters）
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  const handleRemove = (item) => {
    dispatch(removeFromCart(item.id))
    // 恢复库存
    dispatch(increaseStock({ id: item.id, quantity: item.quantity }))
  }

  const handleQuantityChange = (item, newQuantity) => {
    if (newQuantity < 1) return
    const diff = newQuantity - item.quantity
    dispatch(updateQuantity({ id: item.id, quantity: newQuantity }))
    // 库存联动：增加数量减库存，减少数量加库存
    if (diff > 0) {
      dispatch(decreaseStock(item.id))
    } else if (diff < 0) {
      dispatch(increaseStock({ id: item.id, quantity: 1 }))
    }
  }

  const handleClearCart = () => {
    // 恢复所有库存
    cartItems.forEach((item) => {
      dispatch(increaseStock({ id: item.id, quantity: item.quantity }))
    })
    dispatch(clearCart())
  }

  return (
    <div style={cartContainerStyle}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h4 style={{ margin: 0, color: '#333' }}>
          购物车 {totalCount > 0 && <span style={badgeStyle}>{totalCount}</span>}
        </h4>
        {cartItems.length > 0 && (
          <button
            style={{ ...btnStyle, background: '#ff4d4f', padding: '2px 10px', fontSize: 12 }}
            onClick={handleClearCart}
          >
            清空
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <p style={{ color: '#999', fontSize: 13, textAlign: 'center', padding: 20 }}>
          购物车是空的，去添加一些商品吧
        </p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div key={item.id} style={cartItemStyle}>
              <span style={{ fontSize: 20 }}>{item.image}</span>
              <div style={{ flex: 1, marginLeft: 8 }}>
                <div style={{ fontSize: 13, fontWeight: 'bold' }}>{item.name}</div>
                <div style={{ fontSize: 12, color: '#ff4d4f' }}>¥{item.price}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <button
                  style={qtyBtnStyle}
                  onClick={() => handleQuantityChange(item, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  -
                </button>
                <span style={{ width: 24, textAlign: 'center', fontSize: 13 }}>
                  {item.quantity}
                </span>
                <button
                  style={qtyBtnStyle}
                  onClick={() => handleQuantityChange(item, item.quantity + 1)}
                >
                  +
                </button>
              </div>
              <div style={{ width: 60, textAlign: 'right', fontSize: 13, fontWeight: 'bold', color: '#333' }}>
                ¥{item.price * item.quantity}
              </div>
              <button
                style={{ ...btnStyle, background: 'transparent', color: '#ff4d4f', padding: '0 4px', fontSize: 16 }}
                onClick={() => handleRemove(item)}
              >
                ×
              </button>
            </div>
          ))}
          <div style={totalBarStyle}>
            <span>共 {totalCount} 件商品</span>
            <span>
              合计：<span style={{ color: '#ff4d4f', fontSize: 20, fontWeight: 'bold' }}>¥{totalPrice}</span>
            </span>
          </div>
          <button style={{ ...btnStyle, width: '100%', background: '#ff4d4f', padding: '10px 0', fontSize: 16, marginTop: 8 }}>
            结算
          </button>
        </>
      )}
    </div>
  )
}

// ===== 主 Demo 组件 =====
function ReduxPractice() {
  return (
    <Provider store={store}>
      <div>
        <h3>购物车综合练习</h3>
        <p style={tipStyle}>
          本练习综合运用了 Redux Toolkit 的核心知识点：多 Slice 协作、dispatch 联动、派生数据计算
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, alignItems: 'start' }}>
          <ProductList />
          <ShoppingCart />
        </div>

        <h3>知识点总结</h3>
        <table style={{ borderCollapse: 'collapse', fontSize: 13, width: '100%' }}>
          <thead>
            <tr>
              <th style={thStyle}>知识点</th>
              <th style={thStyle}>在本练习中的体现</th>
              <th style={thStyle}>Vue 对比</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={tdStyle}>多 Slice（模块化）</td>
              <td style={tdStyle}>productsSlice + cartSlice 各管各的</td>
              <td style={tdStyle}>Vuex modules</td>
            </tr>
            <tr>
              <td style={tdStyle}>跨 Slice 联动</td>
              <td style={tdStyle}>加购时同时 dispatch 两个 action</td>
              <td style={tdStyle}>action 中 commit 不同 module 的 mutation</td>
            </tr>
            <tr>
              <td style={tdStyle}>派生数据（计算属性）</td>
              <td style={tdStyle}>totalPrice、totalCount 在组件中用 reduce 算</td>
              <td style={tdStyle}>Vuex getters / computed</td>
            </tr>
            <tr>
              <td style={tdStyle}>Immer 直接修改</td>
              <td style={tdStyle}>state.items.push()、state.stock -= 1</td>
              <td style={tdStyle}>Vuex mutation 也能直接改 state</td>
            </tr>
            <tr>
              <td style={tdStyle}>useSelector 精确订阅</td>
              <td style={tdStyle}>ProductList 只订阅 products，Cart 只订阅 cart</td>
              <td style={tdStyle}>mapState 映射指定模块</td>
            </tr>
            <tr>
              <td style={tdStyle}>action payload 传参</td>
              <td style={tdStyle}>addToCart(product)、updateQuantity({'{ id, quantity }'})</td>
              <td style={tdStyle}>commit('mutation', payload)</td>
            </tr>
          </tbody>
        </table>

        <h3>Store 结构</h3>
        <pre style={codeStyle}>{`// 本练习的 Store 状态树：
{
  products: {
    list: [
      { id: 1, name: 'React 实战教程', price: 99, stock: 10 },
      // ...
    ]
  },
  cart: {
    items: [
      { id: 1, name: 'React 实战教程', price: 99, quantity: 2 },
      // ...
    ]
  }
}

// 读取方式：
useSelector(s => s.products.list)   // 商品列表
useSelector(s => s.cart.items)      // 购物车列表

// 派生数据（类比 Vuex getters / Vue computed）：
const total = cartItems.reduce((sum, item) =>
  sum + item.price * item.quantity, 0
)`}</pre>

        <h3>设计思考</h3>
        <pre style={codeStyle}>{`// Q: 为什么不把 products 和 cart 放在一个 Slice？
// A: 关注点分离。products 管商品数据，cart 管用户购物车
//    各自独立修改，互不干扰，测试也更容易

// Q: 加购时为什么要 dispatch 两个 action？
// A: 一个 action 改 cart（加商品），一个改 products（减库存）
//    保持 Slice 的独立性，每个 reducer 只管自己的 state
//    类比 Vuex：一个 action 中 commit 两个不同 module 的 mutation

// Q: totalPrice 为什么不放 Store？
// A: 它是"派生数据"，可以从现有 state 计算出来
//    放组件里用 reduce 算就行（类比 Vue 的 computed）
//    放 Store 会导致数据冗余，还要手动保持同步`}</pre>
      </div>
    </Provider>
  )
}

// ===== 样式 =====
const productCardStyle = {
  border: '1px solid #e8e8e8',
  borderRadius: 8,
  padding: 12,
  background: '#fff',
}
const cartContainerStyle = {
  border: '1px solid #e8e8e8',
  borderRadius: 8,
  padding: 16,
  background: '#fafafa',
}
const cartItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '8px 0',
  borderBottom: '1px solid #f0f0f0',
}
const totalBarStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '12px 0 4px',
  fontSize: 14,
  color: '#666',
}
const btnStyle = {
  padding: '6px 16px',
  border: 'none',
  borderRadius: 4,
  background: '#1890ff',
  color: '#fff',
  cursor: 'pointer',
  fontSize: 14,
}
const qtyBtnStyle = {
  width: 24,
  height: 24,
  border: '1px solid #d9d9d9',
  borderRadius: 4,
  background: '#fff',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 14,
  padding: 0,
}
const badgeStyle = {
  display: 'inline-block',
  background: '#ff4d4f',
  color: '#fff',
  borderRadius: '50%',
  width: 20,
  height: 20,
  lineHeight: '20px',
  textAlign: 'center',
  fontSize: 12,
  marginLeft: 4,
}
const tipStyle = { color: '#999', fontSize: 12 }
const codeStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 13, overflow: 'auto' }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// Redux 综合练习：购物车（多 Slice 协作）
import { configureStore, createSlice } from '@reduxjs/toolkit'
import { Provider, useSelector, useDispatch } from 'react-redux'

// ===== 商品 Slice =====
const productsSlice = createSlice({
  name: 'products',
  initialState: {
    list: [
      { id: 1, name: 'React 实战教程', price: 99, stock: 10, image: '📘' },
      { id: 2, name: 'TypeScript 入门', price: 79, stock: 5, image: '📗' },
      { id: 3, name: 'Node.js 全栈开发', price: 129, stock: 3, image: '📕' },
      { id: 4, name: 'CSS 设计模式', price: 59, stock: 8, image: '📙' },
    ],
  },
  reducers: {
    decreaseStock: (state, action) => {
      const product = state.list.find((p) => p.id === action.payload)
      if (product && product.stock > 0) product.stock -= 1
    },
    increaseStock: (state, action) => {
      const { id, quantity } = action.payload
      const product = state.list.find((p) => p.id === id)
      if (product) product.stock += quantity
    },
  },
})

// ===== 购物车 Slice =====
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addToCart: (state, action) => {
      const { id, name, price, image } = action.payload
      const existing = state.items.find((item) => item.id === id)
      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({ id, name, price, quantity: 1, image })
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload
      const item = state.items.find((item) => item.id === id)
      if (item && quantity > 0) item.quantity = quantity
    },
    clearCart: (state) => { state.items = [] },
  },
})

const { decreaseStock, increaseStock } = productsSlice.actions
const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions

// ===== Store：组合多个 Slice =====
const store = configureStore({
  reducer: {
    products: productsSlice.reducer,
    cart: cartSlice.reducer,
  },
})

// ===== 商品列表组件 =====
function ProductList() {
  const dispatch = useDispatch()
  const products = useSelector((state) => state.products.list)

  const handleAddToCart = (product) => {
    if (product.stock <= 0) return
    // 同时派发两个 action（修改两个 slice）
    dispatch(addToCart(product))
    dispatch(decreaseStock(product.id))
  }

  return (
    <div>
      {products.map((product) => (
        <div key={product.id}>
          <span>{product.image} {product.name}</span>
          <span>¥{product.price} | 库存：{product.stock}</span>
          <button onClick={() => handleAddToCart(product)} disabled={product.stock <= 0}>
            {product.stock > 0 ? '加入购物车' : '已售罄'}
          </button>
        </div>
      ))}
    </div>
  )
}

// ===== 购物车组件 =====
function ShoppingCart() {
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.cart.items)

  // 派生数据（类比 Vuex getters / Vue computed）
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  const handleRemove = (item) => {
    dispatch(removeFromCart(item.id))
    dispatch(increaseStock({ id: item.id, quantity: item.quantity }))
  }

  return (
    <div>
      <h4>购物车 ({totalCount})</h4>
      {cartItems.map((item) => (
        <div key={item.id}>
          <span>{item.name} ¥{item.price} × {item.quantity}</span>
          <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>+</button>
          <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}>-</button>
          <button onClick={() => handleRemove(item)}>删除</button>
        </div>
      ))}
      <p>合计：¥{totalPrice}</p>
      <button onClick={() => dispatch(clearCart())}>清空购物车</button>
    </div>
  )
}

function ReduxPractice() {
  return (
    <Provider store={store}>
      <ProductList />
      <ShoppingCart />
    </Provider>
  )
}

// ========== 学习笔记 ==========
//
// 知识点清单：
// 1. 多 Slice 协作：productsSlice + cartSlice 各管各的状态
// 2. 跨 Slice 联动：加购时 dispatch 两个 action，分别修改两个 slice
// 3. 派生数据：totalPrice/totalCount 从 state 计算，不存 Store（类比 computed）
// 4. Immer 写法：state.items.push() / state.stock -= 1（底层是不可变更新）
// 5. useSelector 精确订阅：ProductList 只订阅 products，Cart 只订阅 cart
// 6. action payload：addToCart(product)、updateQuantity({ id, quantity })
//
// 设计决策：
// - 分 Slice：关注点分离，products 管商品，cart 管购物车
// - 跨 Slice 联动用多 dispatch：保持每个 reducer 只管自己的 state
// - totalPrice 不存 Store：派生数据能算出来就不存，避免数据冗余
//
// Vue 对比：
// Vuex modules → 多 Slice
// Vuex getters → 组件中 reduce 计算（或用 createSelector）
// 一个 action 中 commit 多个 module → dispatch 多个 action
// mapState → useSelector
// this.$store.dispatch → useDispatch`

export { ReduxPractice, code }

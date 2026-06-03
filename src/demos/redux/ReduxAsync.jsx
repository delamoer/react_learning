// Redux 异步操作：createAsyncThunk（类比 Vuex 的 actions）
// Vuex 里 actions 负责异步，mutations 负责同步修改
// RTK 里 createAsyncThunk 负责异步，extraReducers 处理三种状态
import { configureStore, createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { Provider, useSelector, useDispatch } from 'react-redux'

// ===== 模拟 API =====
// 假装是个后端接口，延迟 1.5 秒返回
const fakeApi = {
  fetchUsers: () =>
    new Promise((resolve, reject) => {
      setTimeout(() => {
        // 随机模拟失败（20% 概率）
        if (Math.random() < 0.2) {
          reject(new Error('网络错误，请重试'))
        } else {
          resolve([
            { id: 1, name: '张三', age: 25, role: '前端' },
            { id: 2, name: '李四', age: 30, role: '后端' },
            { id: 3, name: '王五', age: 28, role: '设计师' },
          ])
        }
      }, 1500)
    }),
  fetchUserById: (id) =>
    new Promise((resolve) => {
      setTimeout(() => {
        const users = {
          1: { id: 1, name: '张三', age: 25, role: '前端', email: 'zhangsan@test.com' },
          2: { id: 2, name: '李四', age: 30, role: '后端', email: 'lisi@test.com' },
          3: { id: 3, name: '王五', age: 28, role: '设计师', email: 'wangwu@test.com' },
        }
        resolve(users[id] || null)
      }, 1000)
    }),
}

// ===== 创建异步 Thunk =====
// createAsyncThunk(类型前缀, 异步函数)
// 自动生成三个 action type：pending / fulfilled / rejected
const fetchUsers = createAsyncThunk(
  'users/fetchUsers', // action type 前缀
  async (_, { rejectWithValue }) => {
    try {
      const data = await fakeApi.fetchUsers()
      return data // 这个返回值会变成 fulfilled action 的 payload
    } catch (err) {
      // rejectWithValue 让你自定义 rejected 时的 payload
      return rejectWithValue(err.message)
    }
  }
)

const fetchUserDetail = createAsyncThunk(
  'users/fetchUserDetail',
  async (userId) => {
    const data = await fakeApi.fetchUserById(userId)
    return data
  }
)

// ===== Slice：用 extraReducers 处理异步状态 =====
const usersSlice = createSlice({
  name: 'users',
  initialState: {
    list: [],
    selectedUser: null,
    loading: false,   // 加载状态
    error: null,      // 错误信息
    detailLoading: false,
  },
  reducers: {
    // 普通同步 reducer
    clearError: (state) => {
      state.error = null
    },
    clearSelectedUser: (state) => {
      state.selectedUser = null
    },
  },
  // extraReducers：处理 createAsyncThunk 生成的 action
  // 类比 Vuex：action dispatch 后在 mutation 中修改 state
  extraReducers: (builder) => {
    builder
      // --- fetchUsers 的三种状态 ---
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false
        state.list = action.payload
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || action.error.message
      })
      // --- fetchUserDetail 的状态 ---
      .addCase(fetchUserDetail.pending, (state) => {
        state.detailLoading = true
      })
      .addCase(fetchUserDetail.fulfilled, (state, action) => {
        state.detailLoading = false
        state.selectedUser = action.payload
      })
      .addCase(fetchUserDetail.rejected, (state) => {
        state.detailLoading = false
      })
  },
})

const { clearError, clearSelectedUser } = usersSlice.actions

// ===== Store =====
const store = configureStore({
  reducer: { users: usersSlice.reducer },
})

// ===== 用户列表组件 =====
function UserList() {
  const dispatch = useDispatch()
  const { list, loading, error } = useSelector((state) => state.users)

  return (
    <div style={cardStyle}>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
        <button
          style={btnStyle}
          onClick={() => dispatch(fetchUsers())}
          disabled={loading}
        >
          {loading ? '加载中...' : '获取用户列表'}
        </button>
        {error && (
          <button
            style={{ ...btnStyle, background: '#ff4d4f' }}
            onClick={() => dispatch(clearError())}
          >
            清除错误
          </button>
        )}
      </div>

      {/* 加载状态 */}
      {loading && (
        <div style={loadingStyle}>
          <span style={spinnerStyle}>&#8635;</span> 正在请求数据...
        </div>
      )}

      {/* 错误状态 */}
      {error && (
        <div style={errorStyle}>
          &#9888; 请求失败：{error}
        </div>
      )}

      {/* 成功状态 */}
      {!loading && !error && list.length > 0 && (
        <div>
          {list.map((user) => (
            <div key={user.id} style={userItemStyle}>
              <span>{user.name} - {user.role} ({user.age}岁)</span>
              <button
                style={{ ...btnStyle, padding: '2px 8px', fontSize: 12 }}
                onClick={() => dispatch(fetchUserDetail(user.id))}
              >
                查看详情
              </button>
            </div>
          ))}
        </div>
      )}

      {!loading && !error && list.length === 0 && (
        <p style={{ color: '#999', fontSize: 13 }}>点击上方按钮获取数据</p>
      )}
    </div>
  )
}

// ===== 用户详情组件 =====
function UserDetail() {
  const dispatch = useDispatch()
  const { selectedUser, detailLoading } = useSelector((state) => state.users)

  if (detailLoading) {
    return (
      <div style={{ ...cardStyle, background: '#f0f5ff' }}>
        <span style={spinnerStyle}>&#8635;</span> 加载详情中...
      </div>
    )
  }

  if (!selectedUser) {
    return (
      <div style={{ ...cardStyle, background: '#f9f9f9' }}>
        <p style={{ color: '#999', margin: 0, fontSize: 13 }}>点击用户的"查看详情"</p>
      </div>
    )
  }

  return (
    <div style={{ ...cardStyle, background: '#f6ffed' }}>
      <h4 style={{ margin: '0 0 8px' }}>用户详情</h4>
      <p style={{ margin: 4, fontSize: 13 }}>姓名：{selectedUser.name}</p>
      <p style={{ margin: 4, fontSize: 13 }}>年龄：{selectedUser.age}</p>
      <p style={{ margin: 4, fontSize: 13 }}>角色：{selectedUser.role}</p>
      <p style={{ margin: 4, fontSize: 13 }}>邮箱：{selectedUser.email}</p>
      <button
        style={{ ...btnStyle, background: '#d9d9d9', color: '#333', marginTop: 8 }}
        onClick={() => dispatch(clearSelectedUser())}
      >
        关闭
      </button>
    </div>
  )
}

// ===== 主 Demo 组件 =====
function ReduxAsync() {
  return (
    <Provider store={store}>
      <div>
        <h3>1. 为什么需要 createAsyncThunk？</h3>
        <pre style={codeStyle}>{`// 问题：reducer 必须是纯函数，不能发请求
// Vuex 的解决方案：actions 里写异步，commit mutation 修改 state
// RTK 的解决方案：createAsyncThunk 封装异步，自动派发三种 action

// Vuex 写法：
actions: {
  async fetchUsers({ commit }) {
    commit('SET_LOADING', true)
    try {
      const data = await api.getUsers()
      commit('SET_USERS', data)
    } catch (e) {
      commit('SET_ERROR', e.message)
    }
    commit('SET_LOADING', false)
  }
}

// RTK 写法：
const fetchUsers = createAsyncThunk('users/fetch', async () => {
  const data = await api.getUsers()
  return data  // 自动处理 loading/error！
})`}</pre>

        <h3>2. 三种状态：pending → fulfilled / rejected</h3>
        <pre style={codeStyle}>{`// createAsyncThunk 自动生成三种 action type：
// fetchUsers.pending    → 请求开始（设 loading=true）
// fetchUsers.fulfilled  → 请求成功（设数据，loading=false）
// fetchUsers.rejected   → 请求失败（设错误，loading=false）

// 在 extraReducers 中分别处理：
extraReducers: (builder) => {
  builder
    .addCase(fetchUsers.pending, (state) => {
      state.loading = true
      state.error = null
    })
    .addCase(fetchUsers.fulfilled, (state, action) => {
      state.loading = false
      state.list = action.payload  // thunk return 的值
    })
    .addCase(fetchUsers.rejected, (state, action) => {
      state.loading = false
      state.error = action.payload  // rejectWithValue 的值
    })
}`}</pre>

        <h3>3. 实战：用户数据获取</h3>
        <p style={tipStyle}>
          点击"获取用户列表"按钮，观察 loading → success/error 的状态变化（有 20% 概率模拟请求失败）
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <UserList />
          <UserDetail />
        </div>

        <h3>4. 完整模式</h3>
        <pre style={codeStyle}>{`// === 第一步：创建 asyncThunk ===
const fetchUsers = createAsyncThunk(
  'users/fetchUsers',          // action type 前缀
  async (参数, { rejectWithValue }) => {
    try {
      const data = await api.getUsers(参数)
      return data               // → fulfilled 的 payload
    } catch (err) {
      return rejectWithValue(err.message)  // → rejected 的 payload
    }
  }
)

// === 第二步：extraReducers 处理 ===
const slice = createSlice({
  name: 'users',
  initialState: { list: [], loading: false, error: null },
  reducers: { /* 同步操作 */ },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => { ... })
      .addCase(fetchUsers.fulfilled, (state, action) => { ... })
      .addCase(fetchUsers.rejected, (state, action) => { ... })
  },
})

// === 第三步：组件中 dispatch ===
function MyComponent() {
  const dispatch = useDispatch()
  const { loading, error, list } = useSelector(s => s.users)

  useEffect(() => {
    dispatch(fetchUsers(参数))  // 派发异步 thunk
  }, [dispatch])

  if (loading) return <Loading />
  if (error) return <Error msg={error} />
  return <List data={list} />
}`}</pre>

        <h3>5. Vue 对比</h3>
        <table style={{ borderCollapse: 'collapse', fontSize: 14, width: '100%' }}>
          <thead>
            <tr>
              <th style={thStyle}>Vuex</th>
              <th style={thStyle}>Redux Toolkit</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={tdStyle}>dispatch('fetchUsers')</td>
              <td style={tdStyle}>dispatch(fetchUsers())</td>
            </tr>
            <tr>
              <td style={tdStyle}>actions 里写 async 逻辑</td>
              <td style={tdStyle}>createAsyncThunk 里写 async 逻辑</td>
            </tr>
            <tr>
              <td style={tdStyle}>手动 commit 不同的 mutation</td>
              <td style={tdStyle}>自动生成 pending/fulfilled/rejected action</td>
            </tr>
            <tr>
              <td style={tdStyle}>loading 要手动管理</td>
              <td style={tdStyle}>pending/fulfilled/rejected 自然表达状态</td>
            </tr>
            <tr>
              <td style={tdStyle}>错误处理散落各处</td>
              <td style={tdStyle}>rejectWithValue 统一错误处理</td>
            </tr>
          </tbody>
        </table>
        <p style={tipStyle}>
          RTK 的优势：不需要手动写 SET_LOADING / SET_ERROR 的 mutation，三种状态天然对应 UI 的三种界面
        </p>
      </div>
    </Provider>
  )
}

// ===== 样式 =====
const cardStyle = { padding: 16, border: '1px solid #e8e8e8', borderRadius: 8 }
const btnStyle = {
  padding: '6px 16px',
  border: 'none',
  borderRadius: 4,
  background: '#1890ff',
  color: '#fff',
  cursor: 'pointer',
  fontSize: 14,
}
const loadingStyle = { padding: 12, color: '#1890ff', fontSize: 14 }
const errorStyle = {
  padding: 12,
  color: '#ff4d4f',
  background: '#fff2f0',
  borderRadius: 4,
  fontSize: 13,
}
const userItemStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '8px 12px',
  borderBottom: '1px solid #f0f0f0',
  fontSize: 13,
}
const spinnerStyle = { display: 'inline-block', animation: 'spin 1s linear infinite' }
const tipStyle = { color: '#999', fontSize: 12 }
const codeStyle = { background: '#f5f5f5', padding: 12, borderRadius: 4, fontSize: 13, overflow: 'auto' }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// Redux 异步操作：createAsyncThunk（类比 Vuex 的 actions）
import { configureStore, createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { Provider, useSelector, useDispatch } from 'react-redux'

// ===== 模拟 API =====
const fakeApi = {
  fetchUsers: () =>
    new Promise((resolve, reject) => {
      setTimeout(() => {
        if (Math.random() < 0.2) {
          reject(new Error('网络错误，请重试'))
        } else {
          resolve([
            { id: 1, name: '张三', age: 25, role: '前端' },
            { id: 2, name: '李四', age: 30, role: '后端' },
            { id: 3, name: '王五', age: 28, role: '设计师' },
          ])
        }
      }, 1500)
    }),
  fetchUserById: (id) =>
    new Promise((resolve) => {
      setTimeout(() => {
        resolve({ id, name: '张三', age: 25, role: '前端', email: 'test@test.com' })
      }, 1000)
    }),
}

// ===== 创建异步 Thunk =====
// createAsyncThunk(类型前缀, 异步函数)
// 自动生成三个 action type：pending / fulfilled / rejected
const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const data = await fakeApi.fetchUsers()
      return data // → fulfilled action 的 payload
    } catch (err) {
      return rejectWithValue(err.message) // → rejected action 的 payload
    }
  }
)

const fetchUserDetail = createAsyncThunk(
  'users/fetchUserDetail',
  async (userId) => {
    const data = await fakeApi.fetchUserById(userId)
    return data
  }
)

// ===== Slice =====
const usersSlice = createSlice({
  name: 'users',
  initialState: {
    list: [],
    selectedUser: null,
    loading: false,
    error: null,
    detailLoading: false,
  },
  reducers: {
    clearError: (state) => { state.error = null },
    clearSelectedUser: (state) => { state.selectedUser = null },
  },
  // extraReducers：处理异步 thunk 的三种状态
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false
        state.list = action.payload
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload || action.error.message
      })
      .addCase(fetchUserDetail.pending, (state) => {
        state.detailLoading = true
      })
      .addCase(fetchUserDetail.fulfilled, (state, action) => {
        state.detailLoading = false
        state.selectedUser = action.payload
      })
      .addCase(fetchUserDetail.rejected, (state) => {
        state.detailLoading = false
      })
  },
})

const { clearError, clearSelectedUser } = usersSlice.actions

const store = configureStore({
  reducer: { users: usersSlice.reducer },
})

// ===== 组件 =====
function UserList() {
  const dispatch = useDispatch()
  const { list, loading, error } = useSelector((state) => state.users)

  return (
    <div>
      <button onClick={() => dispatch(fetchUsers())} disabled={loading}>
        {loading ? '加载中...' : '获取用户列表'}
      </button>
      {loading && <p>正在请求数据...</p>}
      {error && <p style={{ color: 'red' }}>请求失败：{error}</p>}
      {list.map((user) => (
        <div key={user.id}>
          <span>{user.name} - {user.role}</span>
          <button onClick={() => dispatch(fetchUserDetail(user.id))}>详情</button>
        </div>
      ))}
    </div>
  )
}

function UserDetail() {
  const { selectedUser, detailLoading } = useSelector((state) => state.users)
  if (detailLoading) return <p>加载详情中...</p>
  if (!selectedUser) return <p>点击用户查看详情</p>
  return (
    <div>
      <p>姓名：{selectedUser.name}</p>
      <p>邮箱：{selectedUser.email}</p>
    </div>
  )
}

function ReduxAsync() {
  return (
    <Provider store={store}>
      <UserList />
      <UserDetail />
    </Provider>
  )
}

// ========== 学习笔记 ==========
//
// createAsyncThunk 解决了什么：
// - reducer 是纯函数，不能发请求
// - 自动管理 pending/fulfilled/rejected 三种状态
// - 不用手动写 SET_LOADING / SET_ERROR 的 action
//
// 使用模式：
// 1. createAsyncThunk('前缀', async (参数) => { return 数据 })
// 2. extraReducers 中用 builder.addCase 分别处理三种状态
// 3. 组件中 dispatch(thunk(参数)) 触发
//
// 错误处理：
// - try/catch + rejectWithValue(msg) → rejected action 的 payload
// - 或者不 catch，让 rejected action 的 error 自动填充
//
// Vue 对比：
// Vuex actions 里手动管理 loading → RTK 自动生成三种状态
// commit('SET_LOADING', true/false) → addCase(thunk.pending/fulfilled/rejected)
// 本质一样，但 RTK 更模式化，不容易遗漏某个状态`

export { ReduxAsync, code }

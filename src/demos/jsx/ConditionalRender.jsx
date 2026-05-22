// 条件渲染：React 没有 v-if 指令，用 JS 表达式实现
function ConditionalRender() {
  const isLogin = true
  const role = 'admin'
  const messageCount = 3

  return (
    <div>
      <h3>方式一：三元表达式（二选一）</h3>
      <p>{isLogin ? '✓ 已登录' : '✗ 未登录'}</p>
      <p>{isLogin ? <button>退出</button> : <button>登录</button>}</p>

      <h3>方式二：&& 短路（有就显示，没有就不渲染）</h3>
      {isLogin && <p>欢迎回来！</p>}
      {messageCount > 0 && <p>你有 {messageCount} 条新消息</p>}

      <h3>方式三：多条件</h3>
      <p>
        当前角色：
        {role === 'admin' && '👑 管理员'}
        {role === 'user' && '👤 普通用户'}
        {role === 'guest' && '👻 访客'}
      </p>

      <h3>方式四：提前 return（适合整块不渲染）</h3>
      <LoginStatus isLogin={isLogin} />
    </div>
  )
}

function LoginStatus({ isLogin }) {
  if (!isLogin) {
    return <p style={{ color: 'red' }}>请先登录</p>
  }
  return <p style={{ color: 'green' }}>登录状态正常</p>
}

const code = `// 条件渲染：React 没有 v-if 指令，用 JS 表达式实现
function ConditionalRender() {
  const isLogin = true
  const role = 'admin'
  const messageCount = 3

  return (
    <div>
      <h3>方式一：三元表达式（二选一）</h3>
      <p>{isLogin ? '✓ 已登录' : '✗ 未登录'}</p>
      <p>{isLogin ? <button>退出</button> : <button>登录</button>}</p>

      <h3>方式二：&& 短路（有就显示，没有就不渲染）</h3>
      {isLogin && <p>欢迎回来！</p>}
      {messageCount > 0 && <p>你有 {messageCount} 条新消息</p>}

      <h3>方式三：多条件</h3>
      <p>
        当前角色：
        {role === 'admin' && '👑 管理员'}
        {role === 'user' && '👤 普通用户'}
        {role === 'guest' && '👻 访客'}
      </p>

      <h3>方式四：提前 return（适合整块不渲染）</h3>
      <LoginStatus isLogin={isLogin} />
    </div>
  )
}

function LoginStatus({ isLogin }) {
  if (!isLogin) {
    return <p style={{ color: 'red' }}>请先登录</p>
  }
  return <p style={{ color: 'green' }}>登录状态正常</p>
}

// Vue 对比：
// v-if="isLogin"  →  {isLogin && <p>...</p>}
// v-if / v-else   →  {isLogin ? <A/> : <B/>}`

export { ConditionalRender, code }

// Props：父组件向子组件传数据（类比 Vue 的 props）
// React 的 props 就是函数参数，没有额外声明语法

// 子组件：通过参数接收 props
function Greeting({ name, age }) {
  return (
    <p>你好，{name}！你今年 {age} 岁。</p>
  )
}

// 设置默认值：用 JS 解构默认值语法
function Button({ text = '按钮', type = 'default', size = 'medium' }) {
  const colors = { primary: '#1890ff', danger: '#ff4d4f', default: '#333' }
  const sizes = { small: 12, medium: 14, large: 18 }

  return (
    <button style={{
      color: '#fff',
      background: colors[type],
      fontSize: sizes[size],
      padding: '6px 16px',
      border: 'none',
      borderRadius: 4,
      cursor: 'pointer',
      marginRight: 8,
    }}>
      {text}
    </button>
  )
}

// 传递对象/数组
function UserProfile({ user }) {
  return (
    <div style={cardStyle}>
      <p><strong>{user.name}</strong></p>
      <p style={{ color: '#666', margin: 0 }}>{user.email}</p>
      <div style={{ marginTop: 8 }}>
        {user.tags.map((tag, i) => (
          <span key={i} style={tagStyle}>{tag}</span>
        ))}
      </div>
    </div>
  )
}

// 主 Demo 组件
function Props() {
  const user = {
    name: '李四',
    email: 'lisi@example.com',
    tags: ['前端', 'React', '摸鱼高手'],
  }

  return (
    <div>
      <h3>1. 基础传参</h3>
      <Greeting name="小明" age={25} />
      <Greeting name="小红" age={22} />
      <p style={tipStyle}>字符串直接写，其他类型用 {'{}'} 包裹</p>

      <h3>2. 默认值</h3>
      <div>
        <Button text="主要按钮" type="primary" />
        <Button text="危险按钮" type="danger" />
        <Button />
      </div>
      <p style={tipStyle}>第三个按钮没传 props，使用默认值：text="按钮" type="default"</p>

      <h3>3. 传递对象</h3>
      <UserProfile user={user} />
      <p style={tipStyle}>对象/数组整体传入，子组件解构使用</p>

      <h3>4. Props 是只读的！</h3>
      <p style={warnStyle}>
        ✗ 子组件不能修改 props（类似 Vue 的单向数据流）<br />
        ✗ props.name = '新名字' — 会报错<br />
        ✓ 需要修改？用 state（后面学 useState）
      </p>

      <h3>5. Props 接收方式对比</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            <th style={thStyle}>写法</th>
            <th style={thStyle}>示例</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>解构（推荐）</td><td style={tdStyle}>function Comp({'{ name, age }'})</td></tr>
          <tr><td style={tdStyle}>props 对象</td><td style={tdStyle}>function Comp(props) → props.name</td></tr>
        </tbody>
      </table>

      <h3>6. Vue 对比</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            <th style={thStyle}>Vue</th>
            <th style={thStyle}>React</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>props: ['name'] 或 props: {'{name: String}'}</td><td style={tdStyle}>函数参数解构，无需声明</td></tr>
          <tr><td style={tdStyle}>:name="value"（动态绑定）</td><td style={tdStyle}>name={'{value}'}（统一用 {}）</td></tr>
          <tr><td style={tdStyle}>default: '默认值'</td><td style={tdStyle}>解构默认值 {'{name = "默认"}'}</td></tr>
        </tbody>
      </table>
    </div>
  )
}

const cardStyle = { padding: 12, border: '1px solid #e8e8e8', borderRadius: 8, width: 'fit-content' }
const tagStyle = { background: '#f0f0f0', padding: '2px 8px', borderRadius: 4, marginRight: 6, fontSize: 12 }
const tipStyle = { color: '#999', fontSize: 12 }
const warnStyle = { color: '#d4380d', fontSize: 13, background: '#fff2e8', padding: 8, borderRadius: 4 }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// Props：父组件向子组件传数据（类比 Vue 的 props）

// 子组件：通过参数解构接收 props
function Greeting({ name, age }) {
  return <p>你好，{name}！你今年 {age} 岁。</p>
}

// 设置默认值：用 JS 解构默认值
function Button({ text = '按钮', type = 'default', size = 'medium' }) {
  const colors = { primary: '#1890ff', danger: '#ff4d4f', default: '#333' }
  return (
    <button style={{ background: colors[type], color: '#fff' }}>
      {text}
    </button>
  )
}

// 传递对象
function UserProfile({ user }) {
  return (
    <div>
      <p>{user.name}</p>
      <p>{user.email}</p>
      {user.tags.map((tag, i) => <span key={i}>{tag}</span>)}
    </div>
  )
}

// 父组件中使用
function Props() {
  const user = { name: '李四', email: 'lisi@example.com', tags: ['前端'] }

  return (
    <div>
      {/* 字符串直接写，其他类型用 {} */}
      <Greeting name="小明" age={25} />

      {/* 不传 props 走默认值 */}
      <Button />
      <Button text="主要" type="primary" />

      {/* 传对象 */}
      <UserProfile user={user} />
    </div>
  )
}

// 核心规则：
// 1. props 是只读的，子组件不能修改
// 2. 字符串直接写，其他类型用 {} 包裹
// 3. 推荐用解构接收：{ name, age }
//
// Vue 对比：
// Vue: props: { name: String }，:name="value"
// React: 函数参数，name={value}，无需声明类型`

export { Props, code }

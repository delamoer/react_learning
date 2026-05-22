// 组件基础：函数就是组件，返回 JSX 就能渲染
// 类比 Vue 的 .vue 单文件组件（但 React 不强制单文件）

// 最简组件：一个函数，返回 JSX
function Hello() {
  return <p>你好，我是一个组件！</p>
}

// 组件可以嵌套使用
function UserCard() {
  return (
    <div style={cardStyle}>
      <Avatar />
      <UserInfo />
    </div>
  )
}

function Avatar() {
  return (
    <div style={{
      width: 48, height: 48, borderRadius: '50%',
      background: '#1890ff', color: '#fff',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 20,
    }}>
      🧑
    </div>
  )
}

function UserInfo() {
  return (
    <div>
      <p style={{ fontWeight: 'bold', margin: 0 }}>张三</p>
      <p style={{ color: '#999', margin: 0, fontSize: 12 }}>前端开发工程师</p>
    </div>
  )
}

// 主 Demo 组件
function ComponentBasic() {
  return (
    <div>
      <h3>1. 最简组件</h3>
      <Hello />
      <p style={tipStyle}>函数名大写开头 + 返回 JSX = 一个组件</p>

      <h3>2. 组件嵌套</h3>
      <UserCard />
      <p style={tipStyle}>组件可以像 HTML 标签一样嵌套，组合出复杂 UI</p>

      <h3>3. 同一个组件复用多次</h3>
      <div style={{ display: 'flex', gap: 12 }}>
        <UserCard />
        <UserCard />
      </div>
      <p style={tipStyle}>每个组件实例是独立的（类比 Vue 中多次使用同一组件）</p>

      <h3>4. 组件 vs 普通函数</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            <th style={thStyle}>规则</th>
            <th style={thStyle}>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>函数名必须大写开头</td><td style={tdStyle}>小写会被当成 HTML 标签</td></tr>
          <tr><td style={tdStyle}>必须返回 JSX（或 null）</td><td style={tdStyle}>返回 null 表示不渲染</td></tr>
          <tr><td style={tdStyle}>用 {'<Component />'} 调用</td><td style={tdStyle}>不要用 Component() 直接调用</td></tr>
        </tbody>
      </table>

      <h3>5. Vue 对比</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            <th style={thStyle}>Vue</th>
            <th style={thStyle}>React</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>.vue 单文件（template + script + style）</td><td style={tdStyle}>一个函数就是组件，样式随意组织</td></tr>
          <tr><td style={tdStyle}>需要 components 选项注册</td><td style={tdStyle}>import 后直接用，无需注册</td></tr>
          <tr><td style={tdStyle}>template 写 HTML</td><td style={tdStyle}>函数 return JSX</td></tr>
        </tbody>
      </table>
    </div>
  )
}

const cardStyle = { display: 'flex', alignItems: 'center', gap: 12, padding: 12, border: '1px solid #e8e8e8', borderRadius: 8, width: 'fit-content' }
const tipStyle = { color: '#999', fontSize: 12 }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// 组件基础：函数就是组件，返回 JSX 就能渲染
// 类比 Vue 的 .vue 单文件组件（但 React 不强制单文件）

// 最简组件：一个函数，返回 JSX
function Hello() {
  return <p>你好，我是一个组件！</p>
}

// 组件可以嵌套使用
function UserCard() {
  return (
    <div style={cardStyle}>
      <Avatar />
      <UserInfo />
    </div>
  )
}

function Avatar() {
  return (
    <div style={{
      width: 48, height: 48, borderRadius: '50%',
      background: '#1890ff', color: '#fff',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 20,
    }}>
      🧑
    </div>
  )
}

function UserInfo() {
  return (
    <div>
      <p style={{ fontWeight: 'bold', margin: 0 }}>张三</p>
      <p style={{ color: '#999', margin: 0, fontSize: 12 }}>前端开发工程师</p>
    </div>
  )
}

// 主 Demo 组件
function ComponentBasic() {
  return (
    <div>
      <h3>1. 最简组件</h3>
      <Hello />

      <h3>2. 组件嵌套</h3>
      <UserCard />

      <h3>3. 同一个组件复用多次</h3>
      <UserCard />
      <UserCard />
    </div>
  )
}

// 规则：
// 1. 函数名必须大写开头（小写会被当成 HTML 标签）
// 2. 必须返回 JSX 或 null
// 3. 用 <Component /> 调用，不要 Component() 直接调用
//
// Vue 对比：
// Vue 需要在 components 选项注册，React import 后直接用`

export { ComponentBasic, code }

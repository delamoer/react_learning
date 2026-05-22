// 样式与类名：className 代替 class，style 用对象写法
function StyleAndClass() {
  const isActive = true
  const theme = 'primary'
  const size = 20

  return (
    <div>
      <h3>行内样式（双花括号 + 驼峰命名）</h3>
      <p style={{ color: 'red', fontSize: 18 }}>红色 18px 文字</p>
      <p style={{ backgroundColor: '#1890ff', color: '#fff', padding: 8, borderRadius: 4 }}>
        蓝底白字
      </p>

      <h3>动态样式</h3>
      <p style={{ fontSize: size, color: isActive ? 'green' : 'gray' }}>
        字号 = {size}px，颜色根据 isActive 变化
      </p>

      <h3>样式对象抽离</h3>
      <p style={styles.highlight}>用变量管理样式对象</p>

      <h3>className（代替 Vue 的 class）</h3>
      <p className="note">静态类名</p>

      <h3>动态 className</h3>
      <p className={isActive ? 'active' : ''}>
        三元表达式控制（当前 isActive = true）
      </p>

      <h3>多类名拼接</h3>
      <p className={`base ${theme}`}>
        模板字符串：base + {theme}
      </p>
      <p className={['base', isActive && 'active', theme].filter(Boolean).join(' ')}>
        数组 + filter 方式
      </p>

      <h3>Vue 对比</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            <th style={thStyle}>Vue</th>
            <th style={thStyle}>React</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>:style="{'{'}fontSize: '18px'{'}'}"</td><td style={tdStyle}>style={'{'}{'{'} fontSize: 18 {'}'}{'}'}（数字不加 px）</td></tr>
          <tr><td style={tdStyle}>class="foo"</td><td style={tdStyle}>className="foo"</td></tr>
          <tr><td style={tdStyle}>:class="{'{'}active: isActive{'}'}"</td><td style={tdStyle}>className={'{'}isActive ? 'active' : ''{'}'}</td></tr>
        </tbody>
      </table>
    </div>
  )
}

const styles = {
  highlight: {
    background: '#fffbe6',
    border: '1px solid #ffe58f',
    padding: 8,
    borderRadius: 4,
  }
}

const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// 样式与类名：className 代替 class，style 用对象写法
function StyleAndClass() {
  const isActive = true
  const theme = 'primary'
  const size = 20

  return (
    <div>
      <h3>行内样式（双花括号 + 驼峰命名）</h3>
      <p style={{ color: 'red', fontSize: 18 }}>红色 18px 文字</p>
      <p style={{ backgroundColor: '#1890ff', color: '#fff', padding: 8, borderRadius: 4 }}>
        蓝底白字
      </p>

      <h3>动态样式</h3>
      <p style={{ fontSize: size, color: isActive ? 'green' : 'gray' }}>
        字号 = {size}px，颜色根据 isActive 变化
      </p>

      <h3>样式对象抽离</h3>
      <p style={styles.highlight}>用变量管理样式对象</p>

      <h3>className（代替 Vue 的 class）</h3>
      <p className="note">静态类名</p>

      <h3>动态 className</h3>
      <p className={isActive ? 'active' : ''}>
        三元表达式控制（当前 isActive = true）
      </p>

      <h3>多类名拼接</h3>
      <p className={\`base \${theme}\`}>
        模板字符串：base + {theme}
      </p>
      <p className={['base', isActive && 'active', theme].filter(Boolean).join(' ')}>
        数组 + filter 方式
      </p>
    </div>
  )
}

const styles = {
  highlight: {
    background: '#fffbe6',
    border: '1px solid #ffe58f',
    padding: 8,
    borderRadius: 4,
  }
}

// 注意：
// - class → className（class 是 JS 保留字）
// - style 值是对象，不是字符串
// - 数值类型会自动加 px（fontSize: 18 → 18px）
// - 需要其他单位要写字符串（width: '50%'）`

export { StyleAndClass, code }

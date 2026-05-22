// JSX 表达式插值：用 {} 包裹任意 JS 表达式（类比 Vue 的 {{ }}）
function Expression() {
  const name = '小明'
  const age = 25
  const list = ['React', 'Vue', 'Angular']

  return (
    <div>
      <h3>基础变量</h3>
      <p>姓名：{name}</p>
      <p>年龄：{age}，明年 {age + 1} 岁</p>

      <h3>表达式运算</h3>
      <p>字符串方法：{name.toUpperCase()}</p>
      <p>三元表达式：{age >= 18 ? '成年' : '未成年'}</p>
      <p>模板字符串：{`${name}今年${age}岁`}</p>

      <h3>调用函数</h3>
      <p>当前时间：{new Date().toLocaleTimeString()}</p>
      <p>数组 join：{list.join(' / ')}</p>

      <h3>注意：以下内容不能直接放在 {} 里</h3>
      <ul>
        <li>对象不能直接渲染（会报错）</li>
        <li>if/for 语句不能用（只能用表达式）</li>
      </ul>
    </div>
  )
}

const code = `// JSX 表达式插值：用 {} 包裹任意 JS 表达式（类比 Vue 的 {{ }}）
function Expression() {
  const name = '小明'
  const age = 25
  const list = ['React', 'Vue', 'Angular']

  return (
    <div>
      <h3>基础变量</h3>
      <p>姓名：{name}</p>
      <p>年龄：{age}，明年 {age + 1} 岁</p>

      <h3>表达式运算</h3>
      <p>字符串方法：{name.toUpperCase()}</p>
      <p>三元表达式：{age >= 18 ? '成年' : '未成年'}</p>
      <p>模板字符串：{\`\${name}今年\${age}岁\`}</p>

      <h3>调用函数</h3>
      <p>当前时间：{new Date().toLocaleTimeString()}</p>
      <p>数组 join：{list.join(' / ')}</p>

      <h3>注意：以下内容不能直接放在 {} 里</h3>
      <ul>
        <li>对象不能直接渲染（会报错）</li>
        <li>if/for 语句不能用（只能用表达式）</li>
      </ul>
    </div>
  )
}

// 规则：{} 里只能放「表达式」
// ✓ 变量、运算、函数调用、三元
// ✗ if/for/switch 语句、对象字面量`

export { Expression, code }

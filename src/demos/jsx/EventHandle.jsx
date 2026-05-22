// 事件处理：React 用 onClick 等驼峰属性（类比 Vue 的 @click）
function EventHandle() {
  // 1. 基础绑定：把函数引用传给事件属性
  const handleClick = () => {
    alert('按钮被点击了！')
  }

  // 2. 传参：用箭头函数包一层
  const handleGreet = (name) => {
    alert(`你好，${name}！`)
  }

  // 3. 获取事件对象 e
  const handleChange = (e) => {
    console.log('输入值：', e.target.value)
  }

  // 4. 阻止默认行为（类比 Vue 的 @submit.prevent）
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('表单提交被阻止了！不会刷新页面')
  }

  // 5. 阻止冒泡（类比 Vue 的 @click.stop）
  const handleOuterClick = () => {
    alert('外层被点击')
  }

  const handleInnerClick = (e) => {
    e.stopPropagation()
    alert('内层被点击（不会触发外层）')
  }

  return (
    <div>
      <h3>1. 基础绑定</h3>
      <button onClick={handleClick}>点我弹窗</button>
      <span style={tipStyle}>onClick={'{handleClick}'} 传函数引用</span>

      <h3>2. 内联写法</h3>
      <button onClick={() => alert('内联写法')}>内联点击</button>
      <span style={tipStyle}>简单逻辑可以直接内联</span>

      <h3>3. 传参</h3>
      <button onClick={() => handleGreet('小明')}>跟小明打招呼</button>{' '}
      <button onClick={() => handleGreet('小红')}>跟小红打招呼</button>
      <p style={warnStyle}>
        ✗ onClick={'{handleGreet("小明")}'} — 会立即执行！<br />
        ✓ onClick={'{() => handleGreet("小明")}'} — 箭头函数包一层
      </p>

      <h3>4. 获取事件对象</h3>
      <input
        type="text"
        placeholder="输入内容看控制台（F12）"
        onChange={handleChange}
        style={inputStyle}
      />
      <p style={tipStyle}>e.target.value 获取输入值，跟原生 JS 一样</p>

      <h3>5. 阻止默认行为 — e.preventDefault()</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="输入后按回车" style={inputStyle} />
        <button type="submit">提交</button>
      </form>
      <p style={tipStyle}>Vue 用 @submit.prevent，React 要手动调 e.preventDefault()</p>

      <h3>6. 阻止冒泡 — e.stopPropagation()</h3>
      <div onClick={handleOuterClick} style={outerStyle}>
        外层（点我会弹窗）
        <button onClick={handleInnerClick} style={{ marginLeft: 12 }}>
          内层按钮（阻止了冒泡）
        </button>
      </div>
      <p style={tipStyle}>Vue 用 @click.stop，React 要手动调 e.stopPropagation()</p>

      <h3>7. 常用事件对照表</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            <th style={thStyle}>Vue 写法</th>
            <th style={thStyle}>React 写法</th>
            <th style={thStyle}>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>@click</td><td style={tdStyle}>onClick</td><td style={tdStyle}>点击</td></tr>
          <tr><td style={tdStyle}>@input</td><td style={tdStyle}>onChange</td><td style={tdStyle}>输入变化（注意名字不同）</td></tr>
          <tr><td style={tdStyle}>@submit.prevent</td><td style={tdStyle}>onSubmit + e.preventDefault()</td><td style={tdStyle}>表单提交</td></tr>
          <tr><td style={tdStyle}>@click.stop</td><td style={tdStyle}>onClick + e.stopPropagation()</td><td style={tdStyle}>阻止冒泡</td></tr>
          <tr><td style={tdStyle}>@mouseenter</td><td style={tdStyle}>onMouseEnter</td><td style={tdStyle}>鼠标进入</td></tr>
          <tr><td style={tdStyle}>@keyup.enter</td><td style={tdStyle}>onKeyUp + 判断 e.key === 'Enter'</td><td style={tdStyle}>键盘回车</td></tr>
          <tr><td style={tdStyle}>@focus / @blur</td><td style={tdStyle}>onFocus / onBlur</td><td style={tdStyle}>获得/失去焦点</td></tr>
        </tbody>
      </table>
    </div>
  )
}

const tipStyle = { color: '#999', fontSize: 12, marginLeft: 8 }
const warnStyle = { color: '#d4380d', fontSize: 13, background: '#fff2e8', padding: 8, borderRadius: 4 }
const inputStyle = { padding: '4px 8px', marginRight: 8 }
const outerStyle = { background: '#f0f5ff', padding: 16, borderRadius: 4, cursor: 'pointer' }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// 事件处理：React 用 onClick 等驼峰属性（类比 Vue 的 @click）
function EventHandle() {
  // 1. 基础绑定：把函数引用传给事件属性
  const handleClick = () => {
    alert('按钮被点击了！')
  }

  // 2. 传参：用箭头函数包一层
  const handleGreet = (name) => {
    alert(\`你好，\${name}！\`)
  }

  // 3. 获取事件对象 e
  const handleChange = (e) => {
    console.log('输入值：', e.target.value)
  }

  // 4. 阻止默认行为（类比 Vue 的 @submit.prevent）
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('表单提交被阻止了！不会刷新页面')
  }

  // 5. 阻止冒泡（类比 Vue 的 @click.stop）
  const handleOuterClick = () => {
    alert('外层被点击')
  }

  const handleInnerClick = (e) => {
    e.stopPropagation()
    alert('内层被点击（不会触发外层）')
  }

  return (
    <div>
      <h3>1. 基础绑定</h3>
      <button onClick={handleClick}>点我弹窗</button>

      <h3>2. 内联写法</h3>
      <button onClick={() => alert('内联写法')}>内联点击</button>

      <h3>3. 传参</h3>
      <button onClick={() => handleGreet('小明')}>跟小明打招呼</button>
      <button onClick={() => handleGreet('小红')}>跟小红打招呼</button>
      {/* ✗ onClick={handleGreet("小明")} — 会立即执行！ */}
      {/* ✓ onClick={() => handleGreet("小明")} — 箭头函数包一层 */}

      <h3>4. 获取事件对象</h3>
      <input
        type="text"
        placeholder="输入内容看控制台"
        onChange={handleChange}
      />

      <h3>5. 阻止默认行为 — e.preventDefault()</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="输入后按回车" />
        <button type="submit">提交</button>
      </form>
      {/* Vue 用 @submit.prevent，React 手动调 e.preventDefault() */}

      <h3>6. 阻止冒泡 — e.stopPropagation()</h3>
      <div onClick={handleOuterClick} style={outerStyle}>
        外层（点我会弹窗）
        <button onClick={handleInnerClick}>
          内层按钮（阻止了冒泡）
        </button>
      </div>
      {/* Vue 用 @click.stop，React 手动调 e.stopPropagation() */}
    </div>
  )
}

// 核心区别：
// Vue 的事件修饰符（.prevent .stop .enter）
// 在 React 里都要手动调用事件对象的方法
//
// onClick={handleClick}     ✓ 传引用
// onClick={handleClick()}   ✗ 立即执行！
// 需要传参 → onClick={() => fn(arg)}`

export { EventHandle, code }

// Children：组件标签之间的内容（类比 Vue 的 slot 插槽）

// 最基础用法：children 就是标签之间的内容
function Card({ title, children }) {
  return (
    <div style={cardStyle}>
      <div style={cardHeader}>{title}</div>
      <div style={cardBody}>{children}</div>
    </div>
  )
}

// 带多个"插槽"：用 props 传不同内容
function Layout({ header, sidebar, children }) {
  return (
    <div style={{ border: '2px solid #e8e8e8', borderRadius: 8, overflow: 'hidden' }}>
      <div style={{ background: '#001529', color: '#fff', padding: 12 }}>
        {header}
      </div>
      <div style={{ display: 'flex' }}>
        <div style={{ width: 120, background: '#f0f0f0', padding: 12, minHeight: 80 }}>
          {sidebar}
        </div>
        <div style={{ flex: 1, padding: 12 }}>
          {children}
        </div>
      </div>
    </div>
  )
}

// 主 Demo 组件
function Children() {
  return (
    <div>
      <h3>1. 基础 children（类比 Vue 默认插槽）</h3>
      <Card title="公告">
        <p>今天天气不错！</p>
        <p>适合写代码。</p>
      </Card>

      <h3>2. children 可以是任意内容</h3>
      <Card title="混合内容">
        <p>文字</p>
        <button>按钮</button>
        <ul>
          <li>列表项1</li>
          <li>列表项2</li>
        </ul>
      </Card>

      <h3>3. 多"插槽"：用不同的 props 传（类比 Vue 具名插槽）</h3>
      <Layout
        header={<span>顶部导航栏</span>}
        sidebar={
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li>菜单1</li>
            <li>菜单2</li>
            <li>菜单3</li>
          </ul>
        }
      >
        <p>这是主内容区域（children）</p>
        <p>可以放任何东西</p>
      </Layout>

      <h3>4. Vue 对比</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 14 }}>
        <thead>
          <tr>
            <th style={thStyle}>Vue</th>
            <th style={thStyle}>React</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>{'<slot />'} 默认插槽</td><td style={tdStyle}>{'{children}'}</td></tr>
          <tr><td style={tdStyle}>{'<slot name="header" />'} 具名插槽</td><td style={tdStyle}>{'{header}'} 通过 props 传 JSX</td></tr>
          <tr><td style={tdStyle}>{'<template #header>'}</td><td style={tdStyle}>{'header={<span>...</span>}'}</td></tr>
        </tbody>
      </table>
      <p style={tipStyle}>
        React 没有"插槽"概念，但 props 可以传 JSX，效果一样
      </p>
    </div>
  )
}

const cardStyle = { border: '1px solid #e8e8e8', borderRadius: 8, marginBottom: 12, width: 'fit-content', minWidth: 280 }
const cardHeader = { background: '#fafafa', padding: '8px 16px', borderBottom: '1px solid #e8e8e8', fontWeight: 'bold' }
const cardBody = { padding: 16 }
const tipStyle = { color: '#999', fontSize: 12 }
const thStyle = { border: '1px solid #ccc', padding: '4px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '4px 12px' }

const code = `// Children：组件标签之间的内容（类比 Vue 的 slot 插槽）

// 最基础用法：children 就是标签之间的内容
function Card({ title, children }) {
  return (
    <div style={cardStyle}>
      <div style={cardHeader}>{title}</div>
      <div style={cardBody}>{children}</div>
    </div>
  )
}

// 带多个"插槽"：用 props 传不同内容
function Layout({ header, sidebar, children }) {
  return (
    <div>
      <div>{header}</div>
      <div style={{ display: 'flex' }}>
        <div>{sidebar}</div>
        <div>{children}</div>
      </div>
    </div>
  )
}

// 使用
function Children() {
  return (
    <div>
      {/* children = 标签之间的内容（默认插槽） */}
      <Card title="公告">
        <p>今天天气不错！</p>
        <p>适合写代码。</p>
      </Card>

      {/* 多插槽 = 多个 props 传 JSX（具名插槽） */}
      <Layout
        header={<span>顶部导航栏</span>}
        sidebar={
          <ul>
            <li>菜单1</li>
            <li>菜单2</li>
          </ul>
        }
      >
        <p>这是主内容区域（children）</p>
      </Layout>
    </div>
  )
}

// Vue 对比：
// <slot />          →  {children}
// <slot name="x" /> →  {x}（x 是 props）
// <template #x>     →  x={<JSX />}
//
// React 没有"插槽"语法，props 能传 JSX 就够了`

export { Children, code }

import { useState } from 'react'
import { modules } from './config'
import DemoViewer from './components/DemoViewer'
import './App.css'

function App() {
  const [expanded, setExpanded] = useState({ jsx: true })
  const [current, setCurrent] = useState(null)

  const toggle = (key) => {
    setExpanded(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const handleSelect = (item) => {
    setCurrent(item)
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h3 className="sidebar-title">React 学习笔记</h3>
        <nav>
          {modules.map(mod => (
            <div key={mod.key} className="module-group">
              <div className="module-header" onClick={() => toggle(mod.key)}>
                {expanded[mod.key] ? '▾' : '▸'} {mod.title}
              </div>
              {expanded[mod.key] && (
                <ul className="module-list">
                  {mod.children.map(item => (
                    <li
                      key={item.key}
                      className={`module-item ${current?.key === item.key ? 'active' : ''}`}
                      onClick={() => handleSelect(item)}
                    >
                      {item.title}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        {current ? (
          <DemoViewer
            component={current.component}
            code={current.code}
            title={current.title}
          />
        ) : (
          <div className="welcome">
            <h1>React 学习笔记</h1>
            <p>从左侧选择一个知识点开始学习</p>
            <p style={{ color: '#999', fontSize: 14 }}>
              跟随黑马 React 18 课程 · 函数组件 + Hooks
            </p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App

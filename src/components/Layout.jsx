import { useState } from 'react'

function Layout({ modules, onSelect, current }) {
  const [expanded, setExpanded] = useState({})

  const toggle = (key) => {
    setExpanded(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <h3 className="sidebar-title">React 学习笔记</h3>
        <nav>
          {modules.map(mod => (
            <div key={mod.key} className="module-group">
              <div
                className="module-header"
                onClick={() => toggle(mod.key)}
              >
                <span>{expanded[mod.key] ? '▾' : '▸'} {mod.title}</span>
              </div>
              {expanded[mod.key] && (
                <ul className="module-list">
                  {mod.children.map(item => (
                    <li
                      key={item.key}
                      className={`module-item ${current === item.key ? 'active' : ''}`}
                      onClick={() => onSelect(item)}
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
      <main className="content">
        {/* content 由 App 渲染 */}
      </main>
    </div>
  )
}

export default Layout

import CodeBlock from './CodeBlock'

function DemoViewer({ component: DemoComponent, code, title }) {
  return (
    <div className="demo-viewer">
      <h2 className="demo-title">{title}</h2>
      <div className="demo-content">
        <div className="demo-effect">
          <div className="demo-label">运行效果</div>
          <div className="demo-effect-inner">
            <DemoComponent />
          </div>
        </div>
        <div className="demo-code">
          <div className="demo-label">源码</div>
          <CodeBlock code={code} />
        </div>
      </div>
    </div>
  )
}

export default DemoViewer

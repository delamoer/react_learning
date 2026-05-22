function CodeBlock({ code }) {
  return (
    <pre style={{
      background: '#1e1e1e',
      color: '#d4d4d4',
      padding: 16,
      borderRadius: 8,
      overflow: 'auto',
      fontSize: 13,
      lineHeight: 1.6,
      margin: 0,
      height: '100%',
      boxSizing: 'border-box',
    }}>
      <code>{code}</code>
    </pre>
  )
}

export default CodeBlock

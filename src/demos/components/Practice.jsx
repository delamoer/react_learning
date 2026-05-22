// 组件综合练习：评分卡片组件
import { useState } from 'react'

// 子组件：星星评分
function StarRating({ rating, onRate }) {
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {[1, 2, 3, 4, 5].map(star => (
        <span
          key={star}
          onClick={() => onRate(star)}
          style={{
            cursor: 'pointer',
            fontSize: 24,
            color: star <= rating ? '#faad14' : '#d9d9d9',
          }}
        >
          ★
        </span>
      ))}
    </div>
  )
}

// 子组件：标签列表
function TagList({ tags }) {
  return (
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {tags.map((tag, i) => (
        <span key={i} style={tagStyle}>{tag}</span>
      ))}
    </div>
  )
}

// 子组件：评价卡片
function ReviewCard({ title, tags, rating, onRate, children }) {
  return (
    <div style={cardStyle}>
      <h4 style={{ margin: '0 0 8px' }}>{title}</h4>
      <TagList tags={tags} />
      <div style={{ margin: '12px 0' }}>
        <StarRating rating={rating} onRate={onRate} />
        <span style={{ color: '#999', fontSize: 12, marginLeft: 8 }}>
          {rating > 0 ? `${rating} 分` : '未评分'}
        </span>
      </div>
      {children && (
        <div style={{ color: '#666', fontSize: 13, borderTop: '1px solid #f0f0f0', paddingTop: 8 }}>
          {children}
        </div>
      )}
    </div>
  )
}

// 主 Demo：综合运用组件基础、props、children、通信
function Practice() {
  const [ratings, setRatings] = useState({ react: 0, vue: 0, angular: 0 })

  const handleRate = (key, value) => {
    setRatings(prev => ({ ...prev, [key]: value }))
  }

  const courses = [
    {
      key: 'react',
      title: 'React 18 从入门到实战',
      tags: ['React', 'Hooks', '函数组件'],
      comment: '正在学习中，感觉不错！',
    },
    {
      key: 'vue',
      title: 'Vue 2 完全指南',
      tags: ['Vue 2', 'Vuetify', '已学完'],
      comment: '之前学的，打好了前端基础。',
    },
    {
      key: 'angular',
      title: 'Angular 深入浅出',
      tags: ['Angular', 'TypeScript', 'RxJS'],
      comment: null,
    },
  ]

  const rated = Object.values(ratings).filter(r => r > 0)
  const avgRating = rated.length > 0
    ? (rated.reduce((a, b) => a + b, 0) / rated.length).toFixed(1)
    : '—'

  return (
    <div>
      <h3>课程评价系统</h3>
      <p style={{ color: '#999', fontSize: 13 }}>
        综合运用：组件拆分 / props 传数据 / children 插槽 / 子传父通信
      </p>

      {courses.map(course => (
        <ReviewCard
          key={course.key}
          title={course.title}
          tags={course.tags}
          rating={ratings[course.key]}
          onRate={(val) => handleRate(course.key, val)}
        >
          {course.comment && <p style={{ margin: 0 }}>{course.comment}</p>}
        </ReviewCard>
      ))}

      <div style={summaryStyle}>
        <strong>评分统计：</strong>
        已评 {rated.length}/{courses.length} 门，
        平均分 {avgRating}
      </div>
    </div>
  )
}

const cardStyle = { border: '1px solid #e8e8e8', borderRadius: 8, padding: 16, marginBottom: 12 }
const tagStyle = { background: '#f0f0f0', padding: '2px 8px', borderRadius: 4, fontSize: 12 }
const summaryStyle = { marginTop: 16, padding: 12, background: '#f6ffed', border: '1px solid #b7eb8f', borderRadius: 4 }

const code = `// 组件综合练习：评分卡片组件
import { useState } from 'react'

// 子组件：星星评分（子传父：点击传评分值）
function StarRating({ rating, onRate }) {
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {[1, 2, 3, 4, 5].map(star => (
        <span
          key={star}
          onClick={() => onRate(star)}
          style={{
            cursor: 'pointer', fontSize: 24,
            color: star <= rating ? '#faad14' : '#d9d9d9',
          }}
        >★</span>
      ))}
    </div>
  )
}

// 子组件：标签列表（纯展示，只接收 props）
function TagList({ tags }) {
  return (
    <div style={{ display: 'flex', gap: 6 }}>
      {tags.map((tag, i) => <span key={i}>{tag}</span>)}
    </div>
  )
}

// 子组件：评价卡片（使用 children 插槽 + props）
function ReviewCard({ title, tags, rating, onRate, children }) {
  return (
    <div style={cardStyle}>
      <h4>{title}</h4>
      <TagList tags={tags} />
      <StarRating rating={rating} onRate={onRate} />
      {children && <div>{children}</div>}
    </div>
  )
}

// 父组件：管理所有评分状态
function Practice() {
  const [ratings, setRatings] = useState({ react: 0, vue: 0, angular: 0 })

  const handleRate = (key, value) => {
    setRatings(prev => ({ ...prev, [key]: value }))
  }

  const courses = [
    { key: 'react', title: 'React 18', tags: ['React', 'Hooks'] },
    { key: 'vue', title: 'Vue 2', tags: ['Vue 2', 'Vuetify'] },
  ]

  return (
    <div>
      {courses.map(course => (
        <ReviewCard
          key={course.key}
          title={course.title}
          tags={course.tags}
          rating={ratings[course.key]}
          onRate={(val) => handleRate(course.key, val)}
        >
          <p>评价内容（children）</p>
        </ReviewCard>
      ))}
    </div>
  )
}

// 涉及知识点：
// 1. 组件拆分：StarRating / TagList / ReviewCard
// 2. props 传数据：父 → 子
// 3. 回调函数通信：子 → 父（onRate）
// 4. children 插槽：ReviewCard 内嵌内容
// 5. 列表渲染 + 条件渲染
//
// 试一试：
// 1. 添加一门新课程
// 2. 给 StarRating 加 hover 效果（需要 useState）
// 3. 加一个"重置所有评分"按钮`

export { Practice, code }

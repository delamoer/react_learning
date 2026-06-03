// 综合练习：useMemo + useCallback + useReducer 组合实战
// 场景：可排序、可筛选、可分页的数据表格
import { useReducer, useMemo, useCallback, memo } from 'react'

// ===== 模拟数据 =====
const generateStudents = () => {
  const names = ['张三', '李四', '王五', '赵六', '钱七', '孙八', '周九', '吴十', '郑一', '陈二']
  const subjects = ['数学', '语文', '英语', '物理', '化学']
  const students = []
  for (let i = 1; i <= 50; i++) {
    students.push({
      id: i,
      name: names[i % names.length] + (Math.floor(i / 10) || ''),
      subject: subjects[i % subjects.length],
      score: Math.floor(Math.random() * 61) + 40,  // 40-100
      grade: ['一年级', '二年级', '三年级'][i % 3],
    })
  }
  return students
}
const ALL_STUDENTS = generateStudents()

// ===== useReducer：管理表格的所有状态 =====
const tableReducer = (state, action) => {
  switch (action.type) {
    case 'SET_SORT':
      // 点同一列则翻转方向，否则默认升序
      if (state.sortField === action.field) {
        return { ...state, sortDirection: state.sortDirection === 'asc' ? 'desc' : 'asc' }
      }
      return { ...state, sortField: action.field, sortDirection: 'asc' }
    case 'SET_FILTER_SUBJECT':
      return { ...state, filterSubject: action.value, currentPage: 1 }
    case 'SET_FILTER_GRADE':
      return { ...state, filterGrade: action.value, currentPage: 1 }
    case 'SET_FILTER_MIN_SCORE':
      return { ...state, filterMinScore: action.value, currentPage: 1 }
    case 'SET_PAGE':
      return { ...state, currentPage: action.page }
    case 'SET_PAGE_SIZE':
      return { ...state, pageSize: action.size, currentPage: 1 }
    case 'RESET_FILTERS':
      return { ...state, filterSubject: '', filterGrade: '', filterMinScore: 0, currentPage: 1 }
    default:
      return state
  }
}

const initialTableState = {
  sortField: 'id',
  sortDirection: 'asc',
  filterSubject: '',
  filterGrade: '',
  filterMinScore: 0,
  currentPage: 1,
  pageSize: 10,
}

// ===== React.memo 子组件：分页按钮 =====
const Pagination = memo(function Pagination({ currentPage, totalPages, onPageChange }) {
  console.log('[Pagination] 渲染')
  const pages = []
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i)
  }
  return (
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 8 }}>
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        style={pageBtnStyle}
      >
        上一页
      </button>
      {pages.map(p => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          style={p === currentPage ? activePageBtnStyle : pageBtnStyle}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        style={pageBtnStyle}
      >
        下一页
      </button>
    </div>
  )
})

// ===== React.memo 子组件：筛选栏 =====
const FilterBar = memo(function FilterBar({ filterSubject, filterGrade, filterMinScore, onSubjectChange, onGradeChange, onMinScoreChange, onReset }) {
  console.log('[FilterBar] 渲染')
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12, alignItems: 'center' }}>
      <select value={filterSubject} onChange={onSubjectChange} style={selectStyle}>
        <option value="">全部科目</option>
        <option value="数学">数学</option>
        <option value="语文">语文</option>
        <option value="英语">英语</option>
        <option value="物理">物理</option>
        <option value="化学">化学</option>
      </select>
      <select value={filterGrade} onChange={onGradeChange} style={selectStyle}>
        <option value="">全部年级</option>
        <option value="一年级">一年级</option>
        <option value="二年级">二年级</option>
        <option value="三年级">三年级</option>
      </select>
      <label style={{ fontSize: 13 }}>
        最低分：
        <input
          type="number"
          value={filterMinScore}
          onChange={onMinScoreChange}
          style={{ ...inputStyle, width: 60 }}
        />
      </label>
      <button onClick={onReset} style={btnStyle}>重置筛选</button>
    </div>
  )
})

function AdvancedPractice() {
  // useReducer 管理所有表格状态
  const [state, dispatch] = useReducer(tableReducer, initialTableState)
  const { sortField, sortDirection, filterSubject, filterGrade, filterMinScore, currentPage, pageSize } = state

  // ===== useMemo：过滤 + 排序（依赖变化才重新计算） =====
  const filteredAndSorted = useMemo(() => {
    console.log('[useMemo] 正在过滤和排序...')
    // 1. 过滤
    let result = ALL_STUDENTS.filter(s => {
      if (filterSubject && s.subject !== filterSubject) return false
      if (filterGrade && s.grade !== filterGrade) return false
      if (s.score < filterMinScore) return false
      return true
    })
    // 2. 排序
    result.sort((a, b) => {
      const aVal = a[sortField]
      const bVal = b[sortField]
      const direction = sortDirection === 'asc' ? 1 : -1
      if (typeof aVal === 'number') return (aVal - bVal) * direction
      return String(aVal).localeCompare(String(bVal)) * direction
    })
    return result
  }, [filterSubject, filterGrade, filterMinScore, sortField, sortDirection])

  // useMemo：分页后的数据
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return filteredAndSorted.slice(start, start + pageSize)
  }, [filteredAndSorted, currentPage, pageSize])

  const totalPages = useMemo(() => {
    return Math.max(1, Math.ceil(filteredAndSorted.length / pageSize))
  }, [filteredAndSorted.length, pageSize])

  // 统计信息
  const stats = useMemo(() => {
    if (filteredAndSorted.length === 0) return { avg: 0, max: 0, min: 0 }
    const scores = filteredAndSorted.map(s => s.score)
    return {
      avg: (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1),
      max: Math.max(...scores),
      min: Math.min(...scores),
    }
  }, [filteredAndSorted])

  // ===== useCallback：稳定的事件处理器传给子组件 =====
  const handlePageChange = useCallback((page) => {
    dispatch({ type: 'SET_PAGE', page })
  }, [])

  const handleSubjectChange = useCallback((e) => {
    dispatch({ type: 'SET_FILTER_SUBJECT', value: e.target.value })
  }, [])

  const handleGradeChange = useCallback((e) => {
    dispatch({ type: 'SET_FILTER_GRADE', value: e.target.value })
  }, [])

  const handleMinScoreChange = useCallback((e) => {
    dispatch({ type: 'SET_FILTER_MIN_SCORE', value: Number(e.target.value) || 0 })
  }, [])

  const handleResetFilters = useCallback(() => {
    dispatch({ type: 'RESET_FILTERS' })
  }, [])

  const handleSort = useCallback((field) => {
    dispatch({ type: 'SET_SORT', field })
  }, [])

  // 排序图标
  const getSortIcon = (field) => {
    if (sortField !== field) return ' ↕'
    return sortDirection === 'asc' ? ' ↑' : ' ↓'
  }

  return (
    <div>
      <h3>综合练习：数据表格（排序 + 筛选 + 分页）</h3>
      <p style={tipStyle}>
        打开控制台观察：修改筛选/排序时 [useMemo] 会触发，翻页只触发分页的 useMemo，
        FilterBar 和 Pagination 因为 useCallback + React.memo 不会频繁重渲染
      </p>

      {/* 筛选栏（React.memo 子组件） */}
      <FilterBar
        filterSubject={filterSubject}
        filterGrade={filterGrade}
        filterMinScore={filterMinScore}
        onSubjectChange={handleSubjectChange}
        onGradeChange={handleGradeChange}
        onMinScoreChange={handleMinScoreChange}
        onReset={handleResetFilters}
      />

      {/* 统计信息 */}
      <div style={{ background: '#f6ffed', border: '1px solid #b7eb8f', borderRadius: 4, padding: '8px 12px', marginBottom: 12, fontSize: 13 }}>
        共 <strong>{filteredAndSorted.length}</strong> 条记录 |
        平均分：<strong>{stats.avg}</strong> |
        最高分：<strong>{stats.max}</strong> |
        最低分：<strong>{stats.min}</strong>
      </div>

      {/* 数据表格 */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 13 }}>
          <thead>
            <tr>
              {[
                { field: 'id', label: 'ID' },
                { field: 'name', label: '姓名' },
                { field: 'subject', label: '科目' },
                { field: 'grade', label: '年级' },
                { field: 'score', label: '分数' },
              ].map(col => (
                <th
                  key={col.field}
                  style={{ ...thStyle, cursor: 'pointer', userSelect: 'none' }}
                  onClick={() => handleSort(col.field)}
                >
                  {col.label}{getSortIcon(col.field)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map(student => (
              <tr key={student.id}>
                <td style={tdStyle}>{student.id}</td>
                <td style={tdStyle}>{student.name}</td>
                <td style={tdStyle}>{student.subject}</td>
                <td style={tdStyle}>{student.grade}</td>
                <td style={{ ...tdStyle, color: student.score >= 60 ? '#52c41a' : '#ff4d4f', fontWeight: 'bold' }}>
                  {student.score}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 分页（React.memo 子组件） */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
        <select
          value={pageSize}
          onChange={(e) => dispatch({ type: 'SET_PAGE_SIZE', size: Number(e.target.value) })}
          style={selectStyle}
        >
          <option value={5}>5条/页</option>
          <option value={10}>10条/页</option>
          <option value={20}>20条/页</option>
        </select>
      </div>

      {/* 知识总结 */}
      <h3 style={{ marginTop: 24 }}>各 Hook 在本例中的分工</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 13, width: '100%' }}>
        <thead>
          <tr>
            <th style={thStyle}>Hook</th>
            <th style={thStyle}>在本例中做什么</th>
            <th style={thStyle}>为什么用它</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={tdStyle}><strong>useReducer</strong></td>
            <td style={tdStyle}>管理排序字段、排序方向、筛选条件、当前页、每页条数</td>
            <td style={tdStyle}>5+ 个相关状态，修改逻辑集中在 reducer 里好维护</td>
          </tr>
          <tr>
            <td style={tdStyle}><strong>useMemo</strong></td>
            <td style={tdStyle}>过滤排序结果、分页数据、统计信息</td>
            <td style={tdStyle}>50 条数据的过滤排序 + 统计计算，依赖没变时复用缓存</td>
          </tr>
          <tr>
            <td style={tdStyle}><strong>useCallback</strong></td>
            <td style={tdStyle}>handlePageChange、handleSubjectChange 等传给子组件的函数</td>
            <td style={tdStyle}>配合 React.memo 让 FilterBar/Pagination 不重复渲染</td>
          </tr>
          <tr>
            <td style={tdStyle}><strong>React.memo</strong></td>
            <td style={tdStyle}>包裹 Pagination、FilterBar 组件</td>
            <td style={tdStyle}>props 没变就跳过渲染，减少不必要的 DOM 更新</td>
          </tr>
        </tbody>
      </table>

      <h3>Hook 选择速查</h3>
      <table style={{ borderCollapse: 'collapse', fontSize: 13, width: '100%' }}>
        <thead>
          <tr>
            <th style={thStyle}>需求</th>
            <th style={thStyle}>用什么</th>
            <th style={thStyle}>Vue 对比</th>
          </tr>
        </thead>
        <tbody>
          <tr><td style={tdStyle}>缓存计算结果</td><td style={tdStyle}>useMemo</td><td style={tdStyle}>computed</td></tr>
          <tr><td style={tdStyle}>缓存函数引用</td><td style={tdStyle}>useCallback</td><td style={tdStyle}>不需要（响应式自动处理）</td></tr>
          <tr><td style={tdStyle}>复杂状态逻辑</td><td style={tdStyle}>useReducer</td><td style={tdStyle}>Vuex mutations</td></tr>
          <tr><td style={tdStyle}>子组件跳过渲染</td><td style={tdStyle}>React.memo</td><td style={tdStyle}>自动浅比较</td></tr>
          <tr><td style={tdStyle}>简单的单值状态</td><td style={tdStyle}>useState</td><td style={tdStyle}>data()</td></tr>
          <tr><td style={tdStyle}>DOM 引用 / 不触发渲染的值</td><td style={tdStyle}>useRef</td><td style={tdStyle}>$refs / 普通变量</td></tr>
          <tr><td style={tdStyle}>副作用（请求/订阅/定时器）</td><td style={tdStyle}>useEffect</td><td style={tdStyle}>mounted + watch</td></tr>
        </tbody>
      </table>
    </div>
  )
}

const tipStyle = { color: '#999', fontSize: 12 }
const inputStyle = { padding: '4px 8px', fontSize: 14, border: '1px solid #d9d9d9', borderRadius: 4 }
const btnStyle = { border: '1px solid #d9d9d9', padding: '4px 12px', borderRadius: 4, cursor: 'pointer', background: '#fff' }
const selectStyle = { padding: '4px 8px', fontSize: 13, border: '1px solid #d9d9d9', borderRadius: 4 }
const thStyle = { border: '1px solid #ccc', padding: '6px 12px', background: '#f5f5f5', textAlign: 'left' }
const tdStyle = { border: '1px solid #ccc', padding: '6px 12px' }
const pageBtnStyle = { border: '1px solid #d9d9d9', padding: '2px 8px', borderRadius: 4, cursor: 'pointer', background: '#fff', fontSize: 12 }
const activePageBtnStyle = { ...pageBtnStyle, background: '#1890ff', color: '#fff', borderColor: '#1890ff' }

const code = `// 综合练习：useMemo + useCallback + useReducer 组合实战
// 场景：可排序、可筛选、可分页的数据表格
import { useReducer, useMemo, useCallback, memo } from 'react'

// ===== useReducer：集中管理表格状态 =====
const tableReducer = (state, action) => {
  switch (action.type) {
    case 'SET_SORT':
      if (state.sortField === action.field) {
        return { ...state, sortDirection: state.sortDirection === 'asc' ? 'desc' : 'asc' }
      }
      return { ...state, sortField: action.field, sortDirection: 'asc' }
    case 'SET_FILTER_SUBJECT':
      return { ...state, filterSubject: action.value, currentPage: 1 }
    case 'SET_PAGE':
      return { ...state, currentPage: action.page }
    case 'RESET_FILTERS':
      return { ...state, filterSubject: '', filterGrade: '', filterMinScore: 0, currentPage: 1 }
    default:
      return state
  }
}

// React.memo 子组件：props 不变就跳过渲染
const Pagination = memo(function Pagination({ currentPage, totalPages, onPageChange }) {
  console.log('[Pagination] 渲染')
  return (
    <div>
      {Array.from({ length: totalPages }, (_, i) => (
        <button key={i} onClick={() => onPageChange(i + 1)}>{i + 1}</button>
      ))}
    </div>
  )
})

const FilterBar = memo(function FilterBar({ onSubjectChange, onReset }) {
  console.log('[FilterBar] 渲染')
  return (
    <div>
      <select onChange={onSubjectChange}><option value="">全部</option>...</select>
      <button onClick={onReset}>重置</button>
    </div>
  )
})

function AdvancedPractice() {
  const [state, dispatch] = useReducer(tableReducer, initialTableState)

  // ===== useMemo：过滤 + 排序 =====
  const filteredAndSorted = useMemo(() => {
    console.log('[useMemo] 过滤排序中...')
    let result = ALL_STUDENTS.filter(s => {
      if (state.filterSubject && s.subject !== state.filterSubject) return false
      if (s.score < state.filterMinScore) return false
      return true
    })
    result.sort((a, b) => {
      const dir = state.sortDirection === 'asc' ? 1 : -1
      return (a[state.sortField] - b[state.sortField]) * dir
    })
    return result
  }, [state.filterSubject, state.filterMinScore, state.sortField, state.sortDirection])

  // useMemo：分页
  const paginatedData = useMemo(() => {
    const start = (state.currentPage - 1) * state.pageSize
    return filteredAndSorted.slice(start, start + state.pageSize)
  }, [filteredAndSorted, state.currentPage, state.pageSize])

  // ===== useCallback：稳定函数引用传给 memo 子组件 =====
  const handlePageChange = useCallback((page) => {
    dispatch({ type: 'SET_PAGE', page })
  }, [])

  const handleSubjectChange = useCallback((e) => {
    dispatch({ type: 'SET_FILTER_SUBJECT', value: e.target.value })
  }, [])

  const handleResetFilters = useCallback(() => {
    dispatch({ type: 'RESET_FILTERS' })
  }, [])

  return (
    <div>
      <FilterBar onSubjectChange={handleSubjectChange} onReset={handleResetFilters} />
      <table>...</table>
      <Pagination
        currentPage={state.currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  )
}

// ===== 学习笔记 =====
//
// 本例中各 Hook 的分工：
// - useReducer → 管理 5+ 个相关状态（排序、筛选、分页）
// - useMemo → 缓存过滤排序结果、分页数据、统计信息
// - useCallback → 稳定事件处理器，传给 React.memo 子组件
// - React.memo → 包裹 Pagination、FilterBar，props 没变不重渲染
//
// Hook 选择速查：
// | 需求           | React Hook    | Vue 对比              |
// |---------------|---------------|----------------------|
// | 缓存计算       | useMemo       | computed             |
// | 缓存函数       | useCallback   | 不需要（响应式）       |
// | 复杂状态       | useReducer    | Vuex mutations       |
// | 跳过子组件渲染 | React.memo    | 自动浅比较            |
// | 简单状态       | useState      | data()               |
// | DOM/不渲染的值 | useRef        | $refs                |
// | 副作用         | useEffect     | mounted + watch      |
//
// 核心原则：
// 1. 先写能跑的代码，遇到性能问题再优化
// 2. useMemo/useCallback 不是免费的，它们自身也有开销
// 3. 用 React DevTools Profiler 找到真正的瓶颈再优化`

export { AdvancedPractice, code }

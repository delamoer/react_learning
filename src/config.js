import { Expression, code as expressionCode } from './demos/jsx/Expression'
import { ConditionalRender, code as conditionalCode } from './demos/jsx/ConditionalRender'
import { ListRender, code as listCode } from './demos/jsx/ListRender'
import { EventHandle, code as eventCode } from './demos/jsx/EventHandle'
import { StyleAndClass, code as styleCode } from './demos/jsx/StyleAndClass'
import { Practice as JsxPractice, code as jsxPracticeCode } from './demos/jsx/Practice'

import { ComponentBasic, code as componentBasicCode } from './demos/components/ComponentBasic'
import { Props, code as propsCode } from './demos/components/Props'
import { Children, code as childrenCode } from './demos/components/Children'
import { Communication, code as communicationCode } from './demos/components/Communication'
import { Practice as ComponentPractice, code as componentPracticeCode } from './demos/components/Practice'

import { UseStateBasic, code as useStateBasicCode } from './demos/hooks/UseStateBasic'
import { UseStateObject, code as useStateObjectCode } from './demos/hooks/UseStateObject'
import { UseStatePitfalls, code as useStatePitfallsCode } from './demos/hooks/UseStatePitfalls'
import { UseStatePractice, code as useStatePracticeCode } from './demos/hooks/UseStatePractice'

export const modules = [
  {
    title: 'JSX 基础',
    key: 'jsx',
    children: [
      { title: '表达式插值', key: 'expression', component: Expression, code: expressionCode },
      { title: '条件渲染', key: 'conditional', component: ConditionalRender, code: conditionalCode },
      { title: '列表渲染', key: 'list', component: ListRender, code: listCode },
      { title: '事件处理', key: 'event', component: EventHandle, code: eventCode },
      { title: '样式与类名', key: 'style', component: StyleAndClass, code: styleCode },
      { title: '综合练习', key: 'jsx-practice', component: JsxPractice, code: jsxPracticeCode },
    ]
  },
  {
    title: '组件基础',
    key: 'components',
    children: [
      { title: '组件定义与嵌套', key: 'component-basic', component: ComponentBasic, code: componentBasicCode },
      { title: 'Props 传参', key: 'props', component: Props, code: propsCode },
      { title: 'Children 插槽', key: 'children', component: Children, code: childrenCode },
      { title: '组件通信', key: 'communication', component: Communication, code: communicationCode },
      { title: '综合练习', key: 'component-practice', component: ComponentPractice, code: componentPracticeCode },
    ]
  },
  {
    title: 'useState',
    key: 'use-state',
    children: [
      { title: '基础用法', key: 'useState-basic', component: UseStateBasic, code: useStateBasicCode },
      { title: '对象与数组', key: 'useState-object', component: UseStateObject, code: useStateObjectCode },
      { title: '常见坑', key: 'useState-pitfalls', component: UseStatePitfalls, code: useStatePitfallsCode },
      { title: '综合练习', key: 'useState-practice', component: UseStatePractice, code: useStatePracticeCode },
    ]
  },
  // 后续模块在这里添加
]

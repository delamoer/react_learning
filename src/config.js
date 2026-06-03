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

import { UseRefBasic, code as useRefBasicCode } from './demos/hooks/UseRefBasic'
import { UseRefValue, code as useRefValueCode } from './demos/hooks/UseRefValue'
import { UseRefPractice, code as useRefPracticeCode } from './demos/hooks/UseRefPractice'

import { UseEffectBasic, code as useEffectBasicCode } from './demos/hooks/UseEffectBasic'
import { UseEffectCleanup, code as useEffectCleanupCode } from './demos/hooks/UseEffectCleanup'
import { UseEffectFetch, code as useEffectFetchCode } from './demos/hooks/UseEffectFetch'
import { UseEffectPractice, code as useEffectPracticeCode } from './demos/hooks/UseEffectPractice'

import { CustomHookBasic, code as customHookBasicCode } from './demos/hooks/CustomHookBasic'
import { CustomHookAdvanced, code as customHookAdvancedCode } from './demos/hooks/CustomHookAdvanced'
import { CustomHookPractice, code as customHookPracticeCode } from './demos/hooks/CustomHookPractice'

import { LiftStateUp, code as liftStateUpCode } from './demos/communication/LiftStateUp'
import { ContextBasic, code as contextBasicCode } from './demos/communication/ContextBasic'
import { CommunicationPractice, code as commPracticeCode } from './demos/communication/CommunicationPractice'

import { UseMemoCallback, code as useMemoCallbackCode } from './demos/advanced/UseMemoCallback'
import { UseReducerDemo, code as useReducerCode } from './demos/advanced/UseReducerDemo'
import { AdvancedPractice, code as advancedPracticeCode } from './demos/advanced/AdvancedPractice'

import { RouterBasic, code as routerBasicCode } from './demos/router/RouterBasic'
import { RouterAdvanced, code as routerAdvancedCode } from './demos/router/RouterAdvanced'
import { RouterPractice, code as routerPracticeCode } from './demos/router/RouterPractice'

import { ReduxBasic, code as reduxBasicCode } from './demos/redux/ReduxBasic'
import { ReduxAsync, code as reduxAsyncCode } from './demos/redux/ReduxAsync'
import { ReduxPractice, code as reduxPracticeCode } from './demos/redux/ReduxPractice'

import { ZustandBasic, code as zustandBasicCode } from './demos/zustand/ZustandBasic'
import { ZustandPractice, code as zustandPracticeCode } from './demos/zustand/ZustandPractice'

import { TSBasic, code as tsBasicCode } from './demos/typescript/TSBasic'
import { TSComponents, code as tsComponentsCode } from './demos/typescript/TSComponents'
import { TSPractice, code as tsPracticeCode } from './demos/typescript/TSPractice'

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
  {
    title: 'useRef',
    key: 'use-ref',
    children: [
      { title: '获取 DOM', key: 'useRef-basic', component: UseRefBasic, code: useRefBasicCode },
      { title: '存值（不触发渲染）', key: 'useRef-value', component: UseRefValue, code: useRefValueCode },
      { title: '综合练习', key: 'useRef-practice', component: UseRefPractice, code: useRefPracticeCode },
    ]
  },
  {
    title: 'useEffect',
    key: 'use-effect',
    children: [
      { title: '基础用法', key: 'useEffect-basic', component: UseEffectBasic, code: useEffectBasicCode },
      { title: '清理函数', key: 'useEffect-cleanup', component: UseEffectCleanup, code: useEffectCleanupCode },
      { title: '发请求', key: 'useEffect-fetch', component: UseEffectFetch, code: useEffectFetchCode },
      { title: '综合练习', key: 'useEffect-practice', component: UseEffectPractice, code: useEffectPracticeCode },
    ]
  },
  {
    title: '自定义 Hook',
    key: 'custom-hook',
    children: [
      { title: '基础用法', key: 'customHook-basic', component: CustomHookBasic, code: customHookBasicCode },
      { title: '进阶（异步/副作用）', key: 'customHook-advanced', component: CustomHookAdvanced, code: customHookAdvancedCode },
      { title: '综合练习', key: 'customHook-practice', component: CustomHookPractice, code: customHookPracticeCode },
    ]
  },
  {
    title: '组件通信',
    key: 'communication',
    children: [
      { title: '兄弟通信（状态提升）', key: 'lift-state-up', component: LiftStateUp, code: liftStateUpCode },
      { title: 'Context 跨层通信', key: 'context-basic', component: ContextBasic, code: contextBasicCode },
      { title: '综合练习', key: 'comm-practice', component: CommunicationPractice, code: commPracticeCode },
    ]
  },
  {
    title: '进阶 Hooks',
    key: 'advanced',
    children: [
      { title: 'useMemo / useCallback', key: 'useMemo-callback', component: UseMemoCallback, code: useMemoCallbackCode },
      { title: 'useReducer', key: 'useReducer', component: UseReducerDemo, code: useReducerCode },
      { title: '综合练习', key: 'advanced-practice', component: AdvancedPractice, code: advancedPracticeCode },
    ]
  },
  {
    title: 'React Router',
    key: 'router',
    children: [
      { title: '基础路由', key: 'router-basic', component: RouterBasic, code: routerBasicCode },
      { title: '进阶路由', key: 'router-advanced', component: RouterAdvanced, code: routerAdvancedCode },
      { title: '综合练习', key: 'router-practice', component: RouterPractice, code: routerPracticeCode },
    ]
  },
  {
    title: 'Redux (RTK)',
    key: 'redux',
    children: [
      { title: 'RTK 基础', key: 'redux-basic', component: ReduxBasic, code: reduxBasicCode },
      { title: '异步操作', key: 'redux-async', component: ReduxAsync, code: reduxAsyncCode },
      { title: '综合练习', key: 'redux-practice', component: ReduxPractice, code: reduxPracticeCode },
    ]
  },
  {
    title: 'Zustand',
    key: 'zustand',
    children: [
      { title: '基础用法', key: 'zustand-basic', component: ZustandBasic, code: zustandBasicCode },
      { title: '综合实践', key: 'zustand-practice', component: ZustandPractice, code: zustandPracticeCode },
    ]
  },
  {
    title: 'React + TypeScript',
    key: 'typescript',
    children: [
      { title: 'TS 基础', key: 'ts-basic', component: TSBasic, code: tsBasicCode },
      { title: '组件类型标注', key: 'ts-components', component: TSComponents, code: tsComponentsCode },
      { title: '综合实践', key: 'ts-practice', component: TSPractice, code: tsPracticeCode },
    ]
  },
  // 后续模块在这里添加
]

// React 核心库，提供组件、Hooks 等能力（类比 Vue 本身）
import React from 'react';
// ReactDOM 负责把组件渲染到真实 DOM（类比 Vue 里的 mount）
import ReactDOM from 'react-dom/client';

// 根组件，整个应用的入口组件（类比 Vue 的 App.vue）
import App from './App';

// 获取 public/index.html 中 id="root" 的 DOM 节点，创建 React 渲染根
// 类比 Vue 2 的 new Vue().$mount('#app')
const root = ReactDOM.createRoot(document.getElementById('root'));
// 将 <App /> 渲染到页面
root.render(<App />)

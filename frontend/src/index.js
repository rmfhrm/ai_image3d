// =============================================================================
// React App Entry Point
// =============================================================================
// 이 파일은 React 애플리케이션의 진입점입니다.

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// React 18의 새로운 createRoot API 사용
const root = ReactDOM.createRoot(document.getElementById('root'));

// React 앱 렌더링
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

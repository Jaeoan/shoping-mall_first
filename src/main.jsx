import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import store from './Store.js'
import { Provider } from "react-redux";

// ✅ 추가: queryClient 선언
import { QueryClient, QueryClientProvider } from 'react-query';
const queryClient = new QueryClient();  // ✅ 필수

ReactDOM.createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>  {/* ✅ 여기서 사용 */}
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </QueryClientProvider>
);

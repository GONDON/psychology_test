import { Routes, Route } from 'react-router-dom'
import TestPage from './pages/TestPage'
import ResultPage from './pages/ResultPage'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <Routes>
        <Route path="/test/:linkCode" element={<TestPage />} />
        <Route path="/result/:linkCode" element={<ResultPage />} />
        <Route path="*" element={
          <div className="flex items-center justify-center min-h-screen">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">心理测试平台</h1>
              <p className="text-gray-600">请使用有效的测试链接访问</p>
            </div>
          </div>
        } />
      </Routes>
    </div>
  )
}

export default App

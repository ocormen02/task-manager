import { Routes, Route } from 'react-router-dom'
import TaskPage from './pages/Tasks'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route path="/" element={<TaskPage />} />
      </Routes>
    </div>
  )
}

export default App


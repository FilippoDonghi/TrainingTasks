import { Navigate, Route, Routes } from 'react-router-dom'
import AuthLayout from './components/AuthLayout'
import WorkspaceLayout from './components/WorkspaceLayout'
import Components from './pages/Components'
import Login from './pages/Login'
import Register from './pages/Register'
import Todo from './pages/Todo'
import Users from './pages/Users'
import PrivateRoute from './routes/PrivateRoute'
import PublicRoute from './routes/PublicRoute'

function App() {
  return (
    <Routes>
      <Route element={<PublicRoute><AuthLayout /></PublicRoute>}>
        <Route index element={<Login />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>
      <Route element={<PrivateRoute><WorkspaceLayout /></PrivateRoute>}>
        <Route path="components" element={<Components />} />
        <Route path="users" element={<Users />} />
        <Route path="todo" element={<Todo />} />
      </Route>
      <Route path="dashboard" element={<Navigate to="/components" replace />} />
      <Route path="*" element={<main><h1>Page not found</h1></main>} />
    </Routes>
  )
}

export default App

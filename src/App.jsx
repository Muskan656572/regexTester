import {createBrowserRouter, RouterProvider} from "react-router-dom"
import './App.css'
import Home from './pages/Home'
import Signup from './pages/Signup'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Login from './pages/Login'
import RegexTest from './pages/RegexTest'
import About from './pages/About'
import Tips from './pages/Tips'
import Examples from './pages/Examples'
import SavedPatterns from './pages/SavedPatterns'
import ProtectedRoute from './ProtectedRoute/ProtectedRoute'
const router = createBrowserRouter( [
  {
    path: "/signup",
    element: <Signup />
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />
  },
  {
    path: "/reset-password/:token",
    element: <ResetPassword />
  },
  {
    path: "/",
    element: <Signup />
  },
  {
    path: "/home",
    element: (
      <ProtectedRoute>
        <Home />
      </ProtectedRoute>
    )
  },
  {
    path: "/about",
    element: (
      <ProtectedRoute>
        <About />
      </ProtectedRoute>
    )
  },
  {
    path: '/examples',
    element: (
      <ProtectedRoute>
        <Examples />
      </ProtectedRoute>
    )
  },
  {
    path: "/regexTest",
    element: (
      <ProtectedRoute>
        <RegexTest />
      </ProtectedRoute>
    )
  },
  {
    path: "/tips",
    element: (
      <ProtectedRoute>
        <Tips />
      </ProtectedRoute>
    )
  },
  {
    path: "/saved-patterns",
    element: (
      <ProtectedRoute>
        <SavedPatterns />
      </ProtectedRoute>
    )
  }
  

]);
function App() {
  

  return (
    <>
      <RouterProvider router = {router}>
        
      </RouterProvider>
      
      
    </>
  )
}

export default App

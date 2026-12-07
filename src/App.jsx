import {createBrowserRouter, RouterProvider} from "react-router-dom"
import './App.css'
import Home from './pages/Home'
import Signup from './pages/Signup'
import Login from './pages/Login'
import RegexTest from './pages/RegexTest'
import About from './pages/About'
import Tips from './pages/Tips'
import Examples from './pages/Examples'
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
    path: "/",
    element: <Home />
  },
  {
    path: "/home",
    element: <Home />
  },
  {
    path: "/about",
    element: <About />
  },
  {
    path: '/examples',
    element: <Examples />
  },
  {
    path: "/regexTest",
    element: <RegexTest/>
  },
  {
    path: "/tips",
    element: <Tips/>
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

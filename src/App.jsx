 import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import '@fortawesome/fontawesome-free/css/all.min.css'

import './App.css'
import './index.css'
 
import { createBrowserRouter, RouterProvider } from 'react-router'
import About from './compnants/About/About.jsx'
import Contact from './compnants/Contact/Contact.jsx'
import NotFound from './compnants/NotFound/NotFound.jsx'
import Portfolio from './compnants/Portfolio/Portfolio.jsx'
import Layout from './compnants/Layout/Layout.jsx'
import Home from './compnants/Home/Home.jsx'







const allrouter = createBrowserRouter([
  {
    path: '', element: <Layout />, children: [
      { index: true, element: <Home /> },
      { path: 'about', element: <About /> },
      { path: 'Portfolio', element: <Portfolio /> },
      { path: 'Contact', element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ]
  },


])

function App() {


  return (
    <>

      <RouterProvider router={allrouter} />

    </>
  )
}

export default App

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './pages/home.jsx'
import Products from './pages/product.jsx'
import App from './App.jsx'
import Layouts from './components/layouts.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import SingleProductPage from './pages/singleProductPage.jsx'
import Register from './pages/Register.jsx'
import Login from './pages/login.jsx'
import CartPage from './pages/cartPage.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layouts/>,
    children:[
      {
        path:"/home",
        element:<Home/>
      },
      {
        path: "/product",
        element: <Products/>,
      },
      {
         path:"/detail/:id",
        element :<SingleProductPage/>
      },
      {
        path:"/cart",
        element :<CartPage/>
      },
    ]
  },
  
  {
    path:"/register",
    element :<Register/>
  },
   {
    path:"/login",
    element :<Login/>
  },
  
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
      <RouterProvider router={router} />,
    
  </StrictMode>,
)

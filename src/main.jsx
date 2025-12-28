import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Home from './Components/Home/Home.jsx'
import Mobile from './Components/Mobile/Mobile.jsx'
import Laptop from './Components/Laptop/Laptop.jsx'
import Root from './Components/Root/Root.jsx'
import Users from './Components/Users/Users.jsx'
import UserDetails from './Components/UserDetails/UserDetails.jsx'
// import Laptop from './'
// import { createBrowserRouter } from "react-router";
// import { RouterProvider } from "react-router/dom";

const router = createBrowserRouter([
{
    path : '/',
    Component: Root,
  children:[
    {index: true, Component:Home},
    {path:'mobiles',Component:Mobile},
    {path:'laptops',Component:Laptop},
    {path: 'users',
    loader: ()=> fetch('https://jsonplaceholder.typicode.com/users'),  
    Component: Users},
    {
      path:'users/:userId',
      loader: ({params})=>fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
      Component: UserDetails
    }
  ]
},
{
  path: 'about',
  element: <div>Welcome in about</div>
},
{
  path: 'blogs',
  element: <div>Welcome to blogs</div>
}
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
   createBrowserRouter,
  RouterProvider,
} from "react-router";
import Root from './components/Root/Root.jsx';


const router = createBrowserRouter([
    {
      path: '/',
      Component: Root
    },
    {
      path: 'about',
      element: <div>About me</div>
    },
    {
      path: 'blogs',
      element: <div>All my blogs here</div>
    }

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)

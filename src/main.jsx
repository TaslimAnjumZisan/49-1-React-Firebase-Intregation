import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from './components/Home/Home.jsx';
import Root from './components/layout/Root.jsx';
import Login from './components/Login/Login.jsx';
import Register from './components/Register/Register.jsx';
import { AuthContext } from './Context/AuthContext/AuthContext.jsx';
import AuthProvider from './Context/AuthContext/AuthProvider.jsx';
import Orders from './components/Orders/Orders.jsx';
import Profile from './components/Profile/Profile.jsx';
import PrivateRoute from './Route/PrivateRoute/PrivateRoute.jsx';
import Dashboard from './components/Dashboard/Dashboard.jsx';




const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    children:[
      {
        index: true,
        Component:Home
      },
      {
        path: "login",
        Component: Login
      },
      {
        path: "register",
        Component: Register
      },
      // {
      //   path: "orders",
      //   Component: Orders
      // },
      // {
      //   path: "profile",
      //   Component: Profile
      // },
      {
        path: "profile",
        element:
        <PrivateRoute>
          <Profile></Profile>
        </PrivateRoute>
      },
      {
        path: "orders",
        element:
        <PrivateRoute>
          <Orders></Orders>
        </PrivateRoute>
      },
      {
        path: "dashboard",
        element:
        <PrivateRoute>
          <Dashboard></Dashboard>
        </PrivateRoute>
      },

    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />  
    </AuthProvider>
    
  </StrictMode>,
)

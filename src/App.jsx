import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { Outlet } from 'react-router-dom'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import MainLayout from './Layout/MainLayout.jsx'
import AuthLayout from './Layout/AuthLayout.jsx'
import { useDispatch } from 'react-redux'
import { login, logout } from './store/authSlice.js'
import authService from './appwrite/auth.js'
import SinglePost from './pages/SinglePost.jsx'
import PostForm from './components/PostForm.jsx'
import EditPost from './components/EditPost.jsx'
import MyPost from './pages/MyPost.jsx'
import AllPost from './pages/AllPost.jsx'
import AuthRotes from './components/AuthRoutes.jsx'
import Profile from './pages/Profile.jsx'
import EditProfile from './pages/EditProfile.jsx'

function App() {

  const dispatch = useDispatch();

  useEffect(() => {
    const checkUser = async () => {
      try {
        const user = await authService.getCurrentUser();
        if (user) {
          dispatch(login(user))
        } else {
          dispatch(logout())
        }
      } catch (error) {
        dispatch(logout())
      }
    }

    checkUser();
  }, [])

  const router = createBrowserRouter([
    {
      element: <MainLayout />,
      children: [
        {
          path: '/',
          element: <Home />
        },
        {
          path: '/my-posts/:slug',
          element: <SinglePost />
        },
        {
          path: '/add-posts',
          element: <AuthRotes Authentication={true}>
                       <PostForm />
                   </AuthRotes>
        },
        {
          path: '/edit-post/:slug',
          element: <AuthRotes Authentication={true}>
                       <EditPost />
                   </AuthRotes>
        },
        {
          path: '/my-posts',
          element:  <AuthRotes Authentication={true}>
                       <MyPost />
                    </AuthRotes>
        },
        {
          path: '/all-posts',
          element: <AllPost />
        },
        {
          path: '/profile',
          element: <AuthRotes Authentication={true}>
                     <Profile />
                   </AuthRotes>
        },
        {
          path: '/editprofile',
          element: <AuthRotes Authentication={true}>
                    <EditProfile />
                  </AuthRotes>
        }
      ]
    },
    {
      element: <AuthLayout />,
      children: [
        {
          path: '/login',
          element: <AuthRotes Authentication={false}>
                      <Login />
                   </AuthRotes>
        },
        {
          path: '/sign-up',
          element:  <AuthRotes Authentication={false}>
                      <Signup />
                   </AuthRotes>
        }
      ]
    }
  ])

  return (

    <div className='h-screen w-[100%]'>
      <RouterProvider router={router} />
    </div>
  )
}

export default App

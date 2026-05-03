import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import userDataService from '../appwrite/userDB'
import authService from '../appwrite/auth'
import { useLocation } from 'react-router-dom'
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"


const AuthRoutes = ({ children, Authentication = true }) => {

  const userStatus = useSelector((state) => state.auth.status)
  const navigate = useNavigate()
  const [Loader, setLoader] = useState(true)
  const Location = useLocation()
  console.log(`user Status ${userStatus}`);
  console.log(Location.pathname);



  useEffect(() => {

    const fetchAccess = async () => {

      try {
        if (Authentication && userStatus !== Authentication) {
          navigate('/login')
          return
        }
        if (!Authentication && userStatus !== Authentication) {
          const user = await authService.getCurrentUser()
          if (user) {
            const profile = await userDataService.getUserData(user.$id)
            if (!profile) {
              navigate('/editprofile')
            } else {
              navigate('/')
            }

            if (!profile && Location.pathname !== '/editprofile') {
              navigate('/editprofile')
              return
            }
            return
          }
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoader(false)
      }
    }
    fetchAccess()
  }, [navigate, userStatus, Location.pathname, Authentication])

  if (Loader) {
    return (
      <div className='h-[500px] flex justify-center items-center'>
        <Button disabled size="sm">
          <Spinner data-icon="inline-start" />
          Loading...
        </Button>
      </div>
    )
  }

  return (
    <>{children}</>
  )
}

export default AuthRoutes
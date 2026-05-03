import React from 'react'
import { useDispatch } from 'react-redux'
import { logout } from '../store/authSlice'
import authService from '../appwrite/auth'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Button } from "@/components/ui/button"

const LogoutBtn = () => {

  const navigate = useNavigate()
  const dispatch = useDispatch();
  const handleLogout = () => {
    authService.logout()
      .then(() => {
        dispatch(logout());
        navigate('/')
        toast.success('Logout Successfully', { position: "top-left" })
      })
      .catch((error) => {
        console.log(error);
        toast.error("Logout Unseccessful", { position: "top-left" })
      })
  }
  return (
    <div
      onClick={handleLogout}
    >
      Log out
    </div>
  )
}

export default LogoutBtn
import React from 'react'
// import { Input, Button } from './index'
import authService from '../appwrite/auth'
import { login } from '../store/authSlice'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"


const Login = () => {

  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate()

  const loginAccount = async (Data) => {
    try {
      const loggedin = await authService.login(Data)
      if (loggedin) {
        const userData = await authService.getCurrentUser()
        if (userData) {
          dispatch(login(userData))
          console.log('login complete');
          reset();
          // navigate('/')
          toast.success('Login Successfully', { position: "top-left" })
        }
      }
    } catch (error) {
      toast.error('Login Unseccessful', { position: "top-left" })
      throw error
    }
  }


  return (
    <Card className="dark w-full  max-w-sm ">
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>
          Enter your email below to login to your account
        </CardDescription>
        <CardAction>
          <Button variant="link"><Link to={'/sign-up'}>Sign Up</Link></Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(loginAccount)} className='space-y-4'>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="m@example.com"
                {...register('email', {
                  required: 'Please enter email',
                  pattern: {
                    value: /^[^@]+@[^@]+\.[^@]+$/,
                    message: 'incorrect email'
                  }
                })}
              />
              {errors.password && (<p className='text-red-600'>{errors.password.message}</p>)}
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <a
                  href="#"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  Forgot your password?
                </a>
              </div>
              <Input
                id="password"
                type="password"
                {...register('password', {
                  required: 'Password is required'
                })}
              />
              {errors.password && (<p className='text-red-600'>{errors.password.message}</p>)}
            </div>
          </div>
          <hr  className='text-zinc-700'/>
          <div className='w-full'>
            <Button type="submit" className="w-full">
              Login
            </Button>
          </div>
        </form>
      </CardContent>
      {/* <CardFooter className="flex-col gap-2">
        <Button type="submit" className="w-full">
          Login
        </Button>
      </CardFooter> */}
    </Card>
  )
}

export default Login
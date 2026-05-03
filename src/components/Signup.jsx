import React, { useState, useEffect } from 'react'
// import { Input, Button } from './index'
import authService from '../appwrite/auth'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { login, logout } from '../store/authSlice'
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

const Signup = () => {

  const { register, handleSubmit, watch, formState: { errors }, reset } = useForm();
  const navigate = useNavigate()

  const password = watch('password')
  const dispatch = useDispatch()

  const createAccount = async (Data) => {
    try {
      const session = await authService.create(Data)
      if (session) {
        const userData = await authService.getCurrentUser();
        if (userData) {
          dispatch(login(userData))
          reset()
          navigate('/');
          toast.success('Acccount created successfully')
        }
      }
    } catch (error) {
      console.log(error);
      toast.error('Acccount creation failed')
    }
  }

  return (
    <Card className="dark w-full  max-w-sm ">
      <CardHeader>
        <CardTitle>Create your account</CardTitle>
        <CardDescription>
          Enter your details below to create to your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(createAccount)} className='space-y-4'>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your @username"
                {...register('name', {
                  required: <p className='text-red-600 font-medium text-sm'>username is required</p>,
                  minLength: {
                    value: 4,
                    message: 'At least 4 characters '
                  },
                  maxLength: {
                    value: 16,
                    message: 'At least less then 9 characters'
                  }
                })}
              />
              {errors.username && (<p className='text-red-600'>{errors.username.message}</p>)}
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="email">Email</Label>
              </div>
              <Input
                id="email"
                type="email"
                placeholder='m@example.com'
                {...register('email', {
                  required: <p className='text-red-600 font-medium text-sm'>Email is required</p>,
                  pattern: {
                    value: /^[^@]+@[^@]+\.[^@]+$/,
                    message: 'Invalid email'
                  }
                })}
              />
              {errors.email && (<p className='text-red-600'>{errors.email.message}</p>)}
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
              </div>
              <Input
                id="password"
                type="password"
                placeholder='Enter password'
                {...register('password', {
                  required: <p className='text-red-600 font-medium text-sm'>Password is required</p>,
                  validate: (value) => {
                    return value.length >= 6 || 'Password must be 6+ chars'
                  }
                })}
              />
              {errors.password && (<p className='text-red-600'>{errors.password.message}</p>)}
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Confirm password</Label>
              </div>
              <Input
                id="password"
                type="password"
                placeholder='Confirm password'
                {...register('confirmPassword', {
                  required: <p className='text-red-600 font-medium text-sm'>Confrim password is required</p>,
                  validate: (value) => {
                    return value === password || 'password do not match'
                  }
                })}
              />
              {errors.confirmPassword && (<p className='text-red-600'>{errors.confirmPassword.message}</p>)}
            </div>
          </div>
          <hr className='text-zinc-700' />
          <div className='w-full'>
            <Button type="submit" className="w-full">
              Sign up
            </Button>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-1">
        <h1 className='text-center  mt-4 text-zinc-400 text-md font-medium px-6'>Already have an account ? <span className='text-white'>
          <Button variant="link"><Link to={'/login'}>Sign Up</Link></Button>
        </span></h1>
        <h1 className='text-center  mt-4 text-zinc-400 text-sm font-medium px-6'>{`By signing up, you agree to our Terms of Service and Privacy Policy, that dont even exist :)`}</h1>
      </CardFooter>
    </Card>
  )
}

export default Signup


// <div className='h-auto w-[360px] bg-zinc-900 rounded-lg py-4'>
//     <form onSubmit={handleSubmit(createAccount)} className='flex flex-col items-center gap-y-6 py-4 px-6'>
//       <h1 className='text-4xl text-white font-medium'>Create Account</h1>
//       <Input
//         label='username'
//         type='text'
//         placeholder='Enter username here...'
//         {...register('name', {
//           required: <p className='text-red-600 font-medium text-sm'>username is required</p>,
//           minLength: {
//             value: 4,
//             message: 'At least 4 characters '
//           },
//           maxLength: {
//             value: 16,
//             message: 'At least less then 9 characters'
//           }
//         })}
//       />
//       {errors.name && (<p className='text-red-600 font-medium text-sm'>{errors.name.message}</p>)}

//       <Input
//         label='Email'
//         type='email'
//         placeholder='Enter email here...'
//         {...register('email', {
//           required: <p className='text-red-600 font-medium text-sm'>Email is required</p>,
//           pattern: {
//             value: /^[^@]+@[^@]+\.[^@]+$/,
//             message: 'Invalid email'
//           }
//         })}
//       />
//       {errors.email && (<p className='text-red-600 font-medium text-sm'>{errors.email.message}</p>)}

//       <Input
//         label='password'
//         type='password'
//         placeholder='Enter pass here...'
//         {...register('password', {
//           required: <p className='text-red-600 font-medium text-sm'>Password is required</p>,
//           validate: (value) => {
//             return value.length >= 6 || 'Password must be 6+ chars'
//           }
//         })}
//       />
//       {errors.password && (<p className='text-red-600 font-medium text-sm'>{errors.password.message}</p>)}

//       <Input
//         label='Confirm password'
//         type='password'
//         placeholder='Enter pass here...'
//         {...register('confirmPassword', {
//           required: <p className='text-red-600 font-medium text-sm'>Confrim password is required</p>,
//           validate: (value) => {
//             return value === password || 'password do not match'
//           }
//         })}
//       />
//       {errors.confirmPassword && (<p className='text-red-600 font-medium text-sm'>{errors.confirmPassword.message}</p>)}

//       <Button
//         type='submit'
//         children='Sign up'
//         className='py-1.5'
//       />
//     </form>

//     <h1 className='text-center  mt-4 text-zinc-400 text-md font-medium px-6'>Already have an account ? <span className='text-white'>
//        <Link to={'/login'}>Sign in</Link>
//       </span></h1>

//     <h1 className='text-center  mt-4 text-zinc-400 text-sm font-medium px-6'>{`By signing up, you agree to our Terms of Service and Privacy Policy, that dont even exist :)`}</h1>
//   </div>
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import authService from '../appwrite/auth'
import userDataService from '../appwrite/userDB'
import Service from '../appwrite/config'
import { toast } from 'sonner'
import {logout} from '../store/authSlice'
import {useDispatch} from 'react-redux'
import {getAvatar} from '../appwrite/avatar'

const EditProfile = () => {

    const [User, setUser] = useState(null)
    const [profile, setProfile] = useState(null)
    const dispatch = useDispatch();
    // console.log(User);


    const { register, handleSubmit, setValue, formState: { errors }, reset, watch } = useForm()
    const currentEmail = User?.email
    const enterEmail = watch('email')
    const newpassword = watch('newPassword')
    const navigate = useNavigate()

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const data = await authService.getCurrentUser()
                const post = await Service.getAllPosts()
                console.log(post);
                

                // if (!data) {
                //     navigate("/login")
                //     return
                // }
                console.log(data);

                setUser(data)

                const profileData = await userDataService.getUserData(data.$id)

                if (profileData) {
                    setProfile(profileData)

                    reset({
                        name: data.name,
                        email: data.email,
                        username: profileData.username,
                        bio: profileData.bio,
                        location: profileData.location,
                        github: profileData.github,
                        twitter: profileData.twitter,
                        linkedin: profileData.linkedin,
                        website: profileData.website
                    })

                } else {
                    reset({
                        name: data.name,
                        email: data.email
                    })
                }

            } catch (error) {
                console.log(error)
            }
        }

        fetchUser()
    }, [])

    const userDataHandler = async (Data) => {
        // console.log(Data);

        try {
            if (Data.name !== User.name) {
                await authService.updataUserName(Data.name)
            }

            if (Data.email !== User.email) {
                if (!Data.password) {
                    toast.warning('password required for change email', { position: "top-left" })
                    return
                }

                await authService.updateUserEmail(Data?.email, Data?.password)
            }

            if (profile) {
                await userDataService.updateUserData(profile.$id, Data)
                toast.success('Changes Saved!', { position: "top-left" })
            } else {
                await userDataService.createUserData(User.$id, Data)
                toast.success('Changes Saved!', { position: "top-left" })
            }

            navigate("/profile")

        } catch (error) {
            console.log(error)
            toast.error('Errors, Try again!', { position: "top-left" })
        }
    }

    const passwordHandler = async (Data) => {
        console.log(Data);

        try {
            if (!Data.currentPassword || !Data.newPassword) {
                toast.warning('All fields are required', { position: "top-left" })
                return
            }

            if (Data.newPassword !== Data.confirmPassword) {
                toast.error('Passwords do not match', { position: "top-left" })
                return
            }
            await authService.updateUserPass(Data.newPassword, Data.currentPassword)
            toast.success('Password changed!', { position: "top-left" })
        } catch (error) {
            console.log(error);
            toast.error('password change fail', { position: "top-left" })
        }
    }

    const deleteAccount = async () => {
        try {
            await Service.deleteUserPost(User.$id)
            await userDataService.deleteUserData(User.$id)
            await authService.logout()
            await authService.deleteUserAccount()
            dispatch(logout())
            navigate('/')
            toast.success('Account deleted successfully 😔', {
                position: "top-left"
            })

        } catch (error) {
            console.log(error);
            toast.error('Failed to delete account ❌', {
                position: "top-left"
            })
        }
    }

    return (
        <div class="flex gap-[14px] flex-wrap gap-y-4 flex-col px-10 py-10 bg-neutral-950">

            {/* Page header */}
            <div className="mb-6">
                <button
                    onClick={() => {
                        navigate('/profile')
                    }}
                    className="flex items-center gap-1 border border-zinc-600 text-md text-white  cursor-pointer bg-transparent px-4 py-2 rounded-lg">
                    ← Back to profile
                </button>
                <h1 className="text-xl font-medium text-white mt-6">Edit profile</h1>
                <p className="text-md text-zinc-400 mt-1">Update your personal information and settings</p>
            </div>

            <div>
                {/* ===== AVATAR CARD ===== */}
                <div class="grow"> <div className="bg-neutral-800 border border-zinc-500 rounded-xl p-6 mb-4">
                    <h2 className="text-md font-medium text-white mb-4 pb-3 border-b border-zinc-500">
                        Profile picture
                    </h2>
                    <div className="flex items-center gap-5">
                        <div>

                            <div className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-medium">
                               <img src={getAvatar(User?.name)} className='w-20 h-20 rounded-full' alt="" />
                            </div>

                        </div>
                        <div className="flex-1">
                            <p className="text-sm font-medium text-white mb-1">{User?.name}</p>
                            <p className="text-xs text-gray-400 mb-3">JPG, PNG or GIF. Max size 2MB.</p>
                            <div className="flex gap-2">
                                <label className="text-white border border-zinc-500 rounded-lg px-4 py-2">
                                    Upload new photo
                                    <input
                                        type="file"
                                        accept="image/png, image/jpg, image/jpeg, image/gif"
                                        className="hidden"
                                    />
                                </label>
                                <button
                                    type="button"

                                    className="text-white border border-zinc-500 rounded-lg px-4 py-2"
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    </div>
                </div></div>

                {/* ===== PERSONAL INFO + SOCIAL LINKS FORM ===== */}
                <div class="grow">
                    <form onSubmit={handleSubmit(userDataHandler)}>

                        {/* Personal info */}
                        <div className="bg-neutral-800 border border-zinc-500 rounded-xl p-6 mb-4">
                            <h2 className="text-lg font-medium text-white
                         mb-4 pb-3 border-b border-zinc-500">
                                Personal information
                            </h2>
                            <div className="grid grid-cols-2 gap-4">

                                {/* Full name */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-md font-medium text-white">
                                        Full name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        className={`border  border-zinc-500 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-blue-700`}
                                        placeholder="Your full name"
                                        {...register('name')}
                                    />
                                    {errors.name && (<p>{errors.name.message}</p>)}

                                </div>

                                {/* Username */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-md font-medium text-white">Username</label>
                                    <input
                                        className={`border  border-zinc-500 rounded-lg px-3 py-2 text-white  text-sm outline-none focus:border-blue-700 `}
                                        placeholder="@username"
                                        {...register('username')}
                                    />
                                    {errors.username && (<p>{errors.username.message}</p>)}

                                </div>

                                {/* Email */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-md font-medium text-white">
                                        Email address <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        className={`border  border-zinc-500 rounded-lg px-3 text-white py-2 text-sm outline-none focus:border-blue-700 `}
                                        placeholder="your@email.com"
                                        {...register('email', {
                                            required: <p className='text-red-600 font-medium text-sm'>Email is required</p>,
                                            pattern: {
                                                value: /^[^@]+@[^@]+\.[^@]+$/,
                                                message: 'Invalid email'
                                            }
                                        })}
                                    />
                                    {errors.email && (<p>{errors.email.message}</p>)}

                                </div>

                                {/* Password */}
                                {
                                    enterEmail && enterEmail !== currentEmail && (
                                        <div className="flex flex-col gap-1 mt-2">
                                            <label className="text-xs font-medium text-white">Password</label>
                                            <input
                                                type='password'
                                                className="border border-zinc-500 text-white rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-700"
                                                placeholder="Enter password"
                                                {...register('password')}
                                            />
                                            <p className="text-sm text-gray-500 mt-1">
                                                Password required to update email
                                            </p>
                                        </div>
                                    )
                                }

                                {/* Location */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-xs font-medium text-white">Location</label>
                                    <input
                                        className="border border-zinc-500 text-white rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-700"
                                        placeholder="City, Country"
                                        {...register('location')}
                                    />
                                    {errors.location && (<p>{errors.location.message}</p>)}

                                </div>

                                {/* Bio */}
                                <div className="flex flex-col gap-1 col-span-2">
                                    <label className="text-md font-medium text-white">Bio</label>
                                    <textarea
                                        className={`border  border-zinc-500 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-blue-700 resize-none h-24 leading-relaxed`}
                                        placeholder="Tell readers a little about yourself..."
                                        {...register('bio')}

                                    />
                                    <div className="flex justify-between">

                                        <p className={`text-xs `}>

                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>

                        {/* Social links */}
                        <div className="bg-neutral-800 border border-zinc-500 rounded-xl p-6 mb-4">
                            <h2 className="text-lg font-medium text-white mb-4 pb-3 border-b border-zinc-500">
                                {` Social links (Optional)`}
                            </h2>
                            <div className="grid grid-cols-2 gap-4">

                                {/* GitHub */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-md font-medium text-white">GitHub</label>
                                    <div className={`flex items-center border border-zinc-500 rounded-lg overflow-hidden`}>
                                        <span className="text-xs text-gray-400  px-3 py-2 border-r border-zinc-500 whitespace-nowrap">github.com/</span>
                                        <input
                                            className="flex-1 px-3 py-2 text-white text-sm outline-none bg-transparent"
                                            placeholder="username"
                                            {...register('github')}
                                        />
                                    </div>

                                </div>

                                {/* Twitter */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-lg font-medium text-white">Twitter / X</label>
                                    <div className={`flex items-center border border-zinc-500 rounded-lg overflow-hidden `}>
                                        <span className="text-xs text-gray-400  px-3 py-2 border-r border-zinc-500 whitespace-nowrap">twitter.com/</span>
                                        <input
                                            className="flex-1 px-3 py-2 text-white text-sm outline-none bg-transparent"
                                            placeholder="username"
                                            {...register('twitter')}

                                        />
                                    </div>

                                </div>

                                {/* LinkedIn */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-lg font-medium text-white">LinkedIn</label>
                                    <div className="flex items-center border border-zinc-500 rounded-lg overflow-hidden">
                                        <span className="text-xs text-gray-400  px-3 py-2 border-r border-gray-200 whitespace-nowrap">linkedin.com/in/</span>
                                        <input
                                            className="flex-1 px-3 text-white py-2 text-sm outline-none bg-transparent"
                                            placeholder="username"
                                            {...register('linkedin')}

                                        />
                                    </div>
                                </div>

                                {/* Website */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-lg font-medium text-white">Website</label>
                                    <div className={`flex items-center border border-zinc-500 rounded-lg overflow-hidden `}>
                                        <span className="text-xs text-gray-400  px-3 py-2 border-r border-gray-200 whitespace-nowrap">https://</span>
                                        <input
                                            className="flex-1 px-3 py-2 text-white text-sm outline-none bg-transparent"
                                            placeholder="yourwebsite.com"
                                            {...register('website')}

                                        />
                                    </div>

                                </div>

                            </div>
                        </div>

                        {/* Save / Cancel buttons */}
                        <div className="flex justify-end gap-3 mb-4">
                            <button
                                type="button"
                                className="flex items-center gap-1 border border-zinc-600 text-md text-white  cursor-pointer bg-transparent px-4 py-2 rounded-lg"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="flex items-center gap-1 border border-zinc-600 text-md text-white  cursor-pointer bg-transparent px-4 py-2 rounded-lg"
                            >
                                Save changes
                            </button>
                        </div>
                    </form>
                </div>


                {/* ===== CHANGE PASSWORD FORM ===== */}
                <div class="grow">
                    <form onSubmit={handleSubmit(passwordHandler)}>
                        <div className="bg-neutral-800 border border-zinc-500 rounded-xl px-6 py-6 mb-4">
                            <h2 className="text-lg font-medium text-white mb-4 pb-3 border-b border-zinc-500">
                                Change password
                            </h2>
                            <div className="flex flex-col gap-4">

                                {/* Current password */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-md font-medium text-white">
                                        Current password <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="password"
                                        className={`border  border-zinc-500 text-white rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-700 `}
                                        placeholder="Enter current password"
                                        {...register('currentPassword')}
                                    />
                                </div>

                                {/* New password */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-md font-medium text-white">
                                        New password <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="password"
                                        className={`border  border-zinc-500 text-white rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-700 `}
                                        placeholder="Enter new password"
                                        {...register('newPassword')}
                                    />
                                </div>

                                {/* Confirm password */}
                                <div className="flex flex-col gap-1">
                                    <label className="text-md font-medium text-white">
                                        Confirm password <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="password"
                                        className={`border border-zinc-500 text-white rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-700 `}
                                        placeholder="Enter confirm password"
                                        {...register('confirmPassword')}
                                    />
                                </div>

                            </div>

                        </div>

                        <div className="flex justify-end mb-4">
                            <button
                                type="submit"
                                className="flex mt-4 items-center gap-1 border border-zinc-600 text-md text-white  cursor-pointer bg-transparent px-4 py-2 rounded-lg"
                            >
                                Update password
                            </button>
                        </div>

                    </form>
                </div>

                {/* ===== DANGER ZONE ===== */}
                <div class="grow">
                    <div className="border border-red-200 rounded-xl p-6 bg-neutral-800">
                        <h2 className="text-lg font-medium text-red-700 mb-2">Danger zone</h2>
                        <p className="text-md text-zinc-500 mb-4 leading-relaxed">
                            Once you delete your account, all your posts, data and profile
                            information will be permanently removed. This action cannot be undone.
                        </p>
                        <button
                            onClick={deleteAccount}
                            type="button"
                            className="flex items-center gap-1 border border-zinc-600 text-md text-white  cursor-pointer bg-transparent px-4 py-2 rounded-lg"
                        >
                            Delete my account
                        </button>
                    </div>
                </div>
            </div>


        </div>
    )
}


export default EditProfile
import React, { useEffect, useState } from 'react'
import dayJs from 'dayjs'
import relativeTime from "dayjs/plugin/relativeTime"
import { Link, useNavigate } from 'react-router-dom'
import authService from '../appwrite/auth'
import Service from '../appwrite/config'
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import Files from '../appwrite/file'
import userDataService from '../appwrite/userDB'
import { getAvatar } from '../appwrite/avatar'
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import SinglePost from './SinglePost'
import {
    Card,
    CardAction,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

const Profile = () => {

    const [post, setPost] = useState([])
    const [userInfo, setUserInfo] = useState()
    const [Profile, setProfile] = useState()
    const [Loader, setLoader] = useState(true)
    const noBlog = <h1 className='text-white font-medium text-lg'>No Blog Publish !</h1>
    const navigate = useNavigate();
    dayJs.extend(relativeTime)
    //    console.log(userInfo);

    const htmlToText = (html) => {
        const temp = document.createElement("div");
        temp.innerHTML = html;
        return temp.textContent || temp.innerText || "";
    };

    const getPreview = (html) => {
        const text = htmlToText(html);
        return text.length > 100 ? text.slice(0, 100) + "..." : text;
    };

    const deletePost = async () => {
    if (!singlePost) {
      return console.log('no data');

    }
    await Service.deletePost(singlePost.$id)
      .then((status) => {
        if (status) {
          Files.deleteFile(singlePost.featuredImage)
          navigate('/')
        }
      }
      ).catch((error) => {
        throw error
      })
  }

    useEffect(() => {
        const getUserData = async () => {
            try {
                setLoader(true)
                const user = await authService.getCurrentUser()
                if (user) {
                    setUserInfo(user)
                    const profileData = await userDataService.getUserData(user.$id)
                    if (profileData) {
                        setProfile(profileData)
                    }
                    const userPosts = await Service.getUserPosts(user.$id)
                    if (userPosts) {
                        setPost(userPosts.documents)
                    }
                }
            } catch (error) {
                console.log(error);

            } finally {
                setLoader(false)
            }
        }
        getUserData()
    }, [])



    return (
        <div className="bg-neutral-950 px-6 py-6 grid grid-cols-[330px_1fr] gap-8">

            {/* Left — profile info */}
            <div className="flex flex-col gap-y-6 ml-6 my-6">
                {/* Avatar + info card */}
                <div className="bg-neutral-800 border border-zinc-600 rounded-xl p-5 flex flex-col ">

                    <div className='flex flex-col items-center text-center'>
                        <div className="w-20 h-20 rounded-full  flex items-center justify-center text-2xl font-medium mb-3">
                            <img src={getAvatar(userInfo?.name)} className='w-20 h-20 rounded-full' alt="" />
                        </div>
                        <p className="font-medium text-white">{userInfo?.name}</p>
                        <p className="text-sm text-zinc-400 mb-3">{`@${Profile?.username ? `${Profile?.username}` : '---'
                            }`}</p>
                        <p className="text-md text-zinc-400 font-medium mb-4">{
                            Profile?.bio ? `${Profile?.bio}` : '---'
                        }</p>
                        <Button 
                         onClick={() => {
                                navigate('/editProfile')
                            }}
                          className='border border-white '
                        variant="secondary">Edit Profile</Button>
                        
                    </div>

                    <div className='flex flex-col text-start justify-start mt-8'>
                        <div className='flex flex-col gap-y-1'>

                            <div className='flex items-center gap-2 text-zinc-400 text-sm font-medium'>
                                <i className="text-sm fa-solid fa-message"></i>
                                <span>{userInfo?.email}</span>
                            </div>

                            <div className='flex items-center gap-2 text-zinc-400 text-sm font-medium'>
                                <i className="text-sm fa-solid fa-clock"></i>
                                <span>{`Joined ${dayJs(userInfo?.$createdAt).format("DD MMM YYYY")} `}</span>
                            </div>

                            <div className='flex items-center gap-2 text-zinc-400 text-sm font-medium'>
                                <i className="text-sm fa-solid fa-location-crosshairs"></i>
                                <span>{
                                    Profile?.location ? `${Profile?.location}` : '--'
                                }</span>
                            </div>

                        </div>

                        <div className='mt-8'>
                            <h1 className='text-sm text-zinc-400'>Social Links</h1>
                            <div className='flex gap-x-2 items-center mt-4'>
                                <div className='h-8 w-8 border border-zinc-500 rounded-lg flex items-center justify-center'>
                                    <i className=" hover:bg-zinc-800 text-lg  text-zinc-400 fa-brands fa-github"></i>
                                </div>
                                <div className='h-8 w-8 border border-zinc-500 rounded-lg flex items-center justify-center'>
                                    <i class="text-lg text-zinc-400 fa-brands fa-twitter"></i>
                                </div>
                                <div className='h-8 w-8 border border-zinc-500 rounded-lg flex items-center justify-center'>
                                    <i class="text-lg text-zinc-400 fa-brands fa-linkedin"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats card */}
                <div className="bg-neutral-800 border border-zinc-600 space-y-5 rounded-xl p-5">
                    <p className="text-sm text-white font-medium mb-3">My stats</p>
                    <div className="grid grid-cols-3  gap-2">
                        {[[post.length, "Total Posts"], ["--", "Active"], ["--", "Drafts"]].map(([num, label]) => (
                            <div key={label} className="bg-neutral-900 rounded-lg p-3 text-center">
                                <p className="text-xl font-bold text-blue-500">{num}</p>
                                <p className="text-sm text-zinc-400">{label}</p>
                            </div>
                        ))}
                    </div>


                </div>
            </div>

            {/* Right — posts */}
            <div className="bg-neutral-800 border border-zinc-600 rounded-xl p-5 mr-6 my-6">
                <div className="flex items-center justify-between mb-6">
                    <p className="text-white font-medium">My posts</p>
                    <Button onClick={()=>{
                        navigate('/add-posts')
                    }} variant="outline" className='bg-transparent text-white border-zinc-700
                     hover:border-zinc-600 hover:bg-transparent hover:text-white'>+ Write new</Button>
                </div>
                <div className="flex justify-start flex-wrap gap-4">
                    {/* Post cards here */}



                    {
                        Loader ? (
                          Array.from({length:4}).map((_,i)  => (
                             <Card className="dark w-[260px]">
                            
                                           <div className='h-30 flex items-center w-[240px]'>
                                            <Skeleton className="ml-4 aspect-video w-full"/>
                                           </div>
                                            <CardHeader>
                                                <CardAction>
                                                    <Badge variant="secondary"><Skeleton className='h-4 w-4 mr-2'/></Badge>
                                                </CardAction>
                                                <CardTitle><Skeleton className='h-6 w-40'/></CardTitle>
                                                <CardDescription className='space-y-2'>
                                                   <Skeleton className='h-5 w-48'/>
                                                   <Skeleton className='h-5 w-48'/>
                                                </CardDescription>
                                            </CardHeader>
                                            <CardFooter className='space-x-2.5'>
                                                <div className=""><Skeleton className='h-8 w-12'/></div>
                                                <div className=""><Skeleton className='h-8 w-12'/></div>
                                            </CardFooter>
                                        </Card>
                          ))
                           
                        ) :
                            (

                                post.map((postData) => (
                                    <Link to={`/my-posts/${post.$id}`}>
                                        <Card className="dark w-[260px]">
                                            {/* <div className="absolute inset-0 z-30 aspect-video bg-black/35" /> */}
                                            <img
                                                src={Files.getFile(postData.featuredImage)}
                                                alt="Event cover"
                                                className=" h-30  object-cover"
                                            />
                                            <CardHeader>
                                                <CardAction>
                                                    <Badge variant="secondary">{postData.role}</Badge>
                                                </CardAction>
                                                <CardTitle>{postData.title}</CardTitle>
                                                <CardDescription>
                                                    {getPreview(postData.content)}
                                                </CardDescription>
                                            </CardHeader>
                                            <CardFooter className='space-x-2.5'>
                                                <Link to={`/edit-post/${postData.$id}`}><Button  type='button' >Edit</Button></Link>
                                                <Button onClick={() =>{
                                                    deletePost()
                                                }} className="">delete</Button>
                                            </CardFooter>
                                        </Card>
                                    </Link>
                                ))

                            )
                    }
                </div>
            </div>

        </div>
    )
}

export default Profile


//  <div key={post.$id} className='bg-neutral-800 h-[330px] w-[300px] rounded-lg border border-zinc-600'>
//                             <img className='h-30 object-cover w-full rounded-t-lg' src={Files.getFile(postData.featuredImage)} alt="" />
//                             <div className='mt-4 mb-4 mx-4 flex flex-col gap-y-2'>
//                                 <p className='text-center font-bold text-xs text-blue-600
//                                  bg-white h-fit py-0.5 px-2 rounded-lg w-fit'>
//                                     {postData.role}
//                                 </p>

//                                 <div className='text-white min-h-12 text-md font-medium h-auto text-md'>{getPreview(postData.content)}</div>

//                                 <div className='text-zinc-400 font-medium text-sm'>{dayJs(postData.$createdAt).format("DD MMM YYYY")}</div>

//                                 <div className='flex w-full justify-centre  items-center gap-4 my-2 '>
//                                     <button
//                                     className='border-white border-1 rounded-lg text-white bg-transparent px-4 py-2 font-medium
//                                      hover:bg-white hover:text-zinc-800'>
//                                         Edit
//                                     </button>
//                                     <button
//                                     className='border-white border-1 rounded-lg text-white bg-transparent px-4 py-2 font-medium
//                                      hover:bg-white hover:text-zinc-800'>
//                                        Delete
//                                     </button>
//                                 </div>
//                             </div>
//                         </div>
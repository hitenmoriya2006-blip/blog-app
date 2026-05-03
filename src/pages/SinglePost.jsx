import React, { useState, useEffect } from 'react'
import { Button as Btn } from '../components/index'
import Service from '../appwrite/config'
import Files from '../appwrite/file'
import authService from '../appwrite/auth'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { toast } from 'sonner'
import { Button } from "@/components/ui/button"
import { getAvatar } from '../appwrite/avatar'
import { div } from 'framer-motion/client'
import { Skeleton } from "@/components/ui/skeleton"


const SinglePost = () => {

  const [singlePost, setSinglePost] = useState(null)
  const [Loading, setLoading] = useState(true)
  const [userInfo, setUserInfo] = useState()
  const { slug } = useParams()
  const navigate = useNavigate()
  const isOwner = userInfo?.$id === singlePost?.userId
  console.log(singlePost);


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
    const getUserInfo = async () => {
      await authService.getCurrentUser()
        .then((data) => {
          setUserInfo(data)
        })
        .catch((error) => {
          throw error
        })
    }
    getUserInfo();
  }, [])

  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true)
        const post = await Service.getPost(slug)
        if (post) {
          setSinglePost(post)
        }
      } catch (error) {
        throw error
      } finally {
        setLoading(false)
      }
    }

    getData();
  }, [slug])

  if (Loading) {
    return  <div className='h-[600px] bg-secondary bg-secondary/20 flex items-center justify-center '>

      <div className='h-[380px] flex  w-[800px]'> 
        <div className='h-[full] w-[60%] flex flex-col'>
          <div className='h-[78%] w-full rounded-lg mt-16 mx-2'>
            <Skeleton className='h-[84%]  w-[90%] ' />
          </div>
          <div className='h-[22%] w-full flex justify-between mx-4'>
            <div className='flex gap-4 items-center'>
              <Skeleton className='rounded-full h-12 w-12'  />
              <h1><Skeleton className='h-8 w-20'/></h1>
            </div>

            <div className='flex gap-4'>
             <div><Skeleton className='h-8 w-16'/></div>
             <div><Skeleton className='h-8 w-16'/></div>
            </div>
          </div>
        </div>

        <div className=' h-[380px] flex flex-col gap-y-8 items-start my-14 mx-6 w-[40%]'>
          <p className='text-center h-fit py-0.5 px-2 rounded-lg w-fit'><Skeleton className='h-6 w-14'/></p>
 
          <div className='space-y-4'>
            <h1 ><Skeleton className='h-9 w-[100px]'/></h1>
            <div className='space-y-2'>
              <div><Skeleton className='h-6 w-[250px]'/></div>
              <div><Skeleton className='h-6 w-[250px]'/></div>
            </div>
          </div>
        </div>
      </div>

    </div>
   
  }

  return (
    <div className='h-[600px] bg-secondary bg-secondary/20 flex items-center justify-center '>

      <div className='h-[380px] flex rounded-4xl bg-neutral-800 border border-zinc-600 w-[800px]'>
        <div className='h-[full] w-[60%] flex flex-col'>
          <div className='h-[78%] w-full rounded-lg mt-16 mx-2'>
            <img className='h-[84%] ml-6 w-[90%] object-fit  rounded-2xl' src={Files.getFile(singlePost.featuredImage)} alt="" />
          </div>
          <div className='h-[22%] w-full flex justify-between mx-4'>
            <div className='rounded-full flex gap-x-4 ml-6 items-center h-12 w-12'>
              <img className='rounded-full text-white h-12 w-12' src={getAvatar(singlePost?.userName)} alt="" />
              <h1 className='text-white font-medium text-md'>{singlePost.userName}</h1>
            </div>

            <div>
              {
                isOwner && (
                  <div className='text-zinc-400 font-medium text-md flex gap-2'>
                    <Link to={`/edit-post/${singlePost.$id}`}><Btn children='Edit' type='button' /></Link>
                    <Btn onClick={() => {
                      deletePost()
                      toast.success('Blog deleted', { position: "top-center" })
                    }} children='Delete' type='button' />
                  </div>
                )
              }
            </div>
          </div>
        </div>

        <div className=' h-[380px] flex flex-col gap-y-8 items-start my-14 mx-6 w-[40%]'>
          <p className='text-center font-bold text-sm text-blue-600
              bg-white h-fit py-0.5 px-2 rounded-lg w-fit'>{singlePost.role}</p>

          <div className='space-y-4'>
            <h1 className='text-white text-3xl font-medium'>{singlePost.title}</h1>
            <div className='text-zinc-300 font-medium text-lg tracking-wide'>{getPreview(singlePost.content)}</div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default SinglePost



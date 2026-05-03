import React, { useState, useEffect } from 'react'
import Service from '../appwrite/config'
import authService from '../appwrite/auth'
import PostCard from '../components/PostCard'
import { toast } from 'sonner'
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { SkeletonCard } from '../components/SkeletonCard'

const MyPost = () => {

    const [post, setPost] = useState([])
    const [Loading, setLoading] = useState(true)
    const [Error, setError] = useState(null)
    console.log(post);


    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)
                const user = await authService.getCurrentUser()
                if (!user) {
                    setPost([])
                    return
                }
                const Data = await Service.getUserPosts(user.$id)
                if (Data) {
                    setPost(Data.documents)
                }
            } catch (error) {
                setError('error')
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [])


    if (Loading) {
        return <div className='flex h-[600px] items-center justify-center gap-6 items-start'>
            
            {
                Array.from({ length: 4 }).map((_, index) => <SkeletonCard key={index} />)
            }

        </div>
    }

    if (Error) {
        return (
            <div className="text-red-500 text-center py-10">
                {toast.error(Error)}
            </div>)
    }

    if (post.length === 0) {
        return (
            <div>
                <h1 className='text-2xl font-bold text-zinc-400'>Your Blogs</h1>
                <div className='text-2xl font-bold text-white flex justify-start pt-12 pl-10 text-center'>
                    No Blog publish by you !
                </div>
            </div>
        )
    }

    return (
        <div className='bg-zinc-950 h-[600px] py-10 px-8'>
            <div className='flex flex-col items-center'>
                <h1 className='text-2xl font-bold text-zinc-400'>Your Blogs</h1>

                <div className='flex flex-wrap  gap-6 w-full items-center justify-center pt-10'>

                    {/* Post Cards  */}
                    {
                        post.map((Data) => (
                            <div key={Data.$id}>
                                <PostCard post={Data} />
                            </div>
                        ))
                    }

                </div>
            </div>
        </div>
    )
}

export default MyPost
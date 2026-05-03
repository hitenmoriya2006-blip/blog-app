import React, { useState, useEffect } from 'react'
import PostCard from '../components/PostCard'
import Service from '../appwrite/config'
import authService from '../appwrite/auth'
import { toast } from 'sonner'
import { Spinner } from "@/components/ui/spinner"
import { Badge } from "@/components/ui/badge"
import {useNavigate} from 'react-router-dom'
import { SkeletonCard } from '../components/SkeletonCard'


const Home = () => {

    const [post, setPost] = useState([]);
    const [Loading, setLoading] = useState(true)
    const navigate = useNavigate()


    const getPostData = async () => {
        try {
            setLoading(true)
            await authService.getCurrentUser().then((data) => console.log(data))

            const postData = await Service.getAllPosts()
            if (postData) {
                setPost(postData.documents)
                console.log(postData.documents);
            }
        } catch (error) {
            throw error
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getPostData()
    }, []);



    return (
        <div className='bg-secondary dark:bg-secondary/20'>
            <div className=' dark:bg-secondary/20 py-10  h-fit w-full flex-col items-center flex gap-y-8'>
                <h1 className='text-center font-bold text-sm text-blue-600
               bg-white h-fit py-0.5 px-2 rounded-xl w-fit '>A space to write & share</h1>

                <div className='text-6xl tracking-tight text-white text-centre'>
                    Ideas worth reading, <br />
                    stories worth sharing
                </div>
                <div className=' text-center tracking-wider text-zinc-300 font-medium'>A clean, professional blogging platform. Write your thoughts and <br /> share them with the world.
                </div>
                <div className='space-x-4 mb-4'>
                    <button onClick={() => navigate('/add-posts')} className='border-white border-1 rounded-lg text-white bg-transparent px-4 py-2 font-medium
                    hover:bg-white hover:text-zinc-800'>Start writing</button>
                    <button onClick={() => navigate('/all-posts')} className='border-white border-1 rounded-lg text-white bg-transparent px-4 py-2 font-medium
                    hover:bg-white hover:text-zinc-800'>Explore posts</button>
                </div>
            </div>

            <div className='min-h-90 h-auto bg-zinc-950 py-6 px-10'>
                <div>
                    <h1 className='text-zinc-400 text-md font-bold mb-4'>LATEST POSTS</h1>
                    {
                        Loading ? (
                            <div className='flex justify-center gap-6 items-start'>
                               {
                                Array.from({length : 4}).map((_,index) => <SkeletonCard  key={index}/>) 
                               }
                                
                            </div>
                        ) : (
                            <div className='flex flex-wrap  gap-6 w-full items-center justify-center'>

                                {/* Post Cards  */}
                                {
                                    post.map((Data) => (
                                        <div key={Data.$id}>
                                            <PostCard post={Data} />
                                        </div>
                                    ))
                                }

                            </div>
                        )
                    }

                </div>


            </div>
        </div>
    )
}

export default Home


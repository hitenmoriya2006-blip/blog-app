import React, { useState, useEffect } from 'react'
import authService from '../appwrite/auth'
import Service from '../appwrite/config'
import PostCard from '../components/PostCard'
import { toast } from 'sonner'
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { SkeletonCard } from '../components/SkeletonCard'

const AllPost = () => {

    const [allPost, setAllPost] = useState([])
    const [Loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchAllPost = async () => {
            try {
                setLoading(true)
                const data = await Service.getAllPosts()
                if (data) {
                    setAllPost(data.documents)
                }
            } catch (error) {
                toast.error(error)
                throw error
            } finally {
                setLoading(false)
            }
        }

        fetchAllPost()
    }, [])

    if (Loading) {
        return (
            <div className='flex justify-center gap-6 items-start'>
                {
                    Array.from({ length: 4 }).map((_, index) => <SkeletonCard key={index} />)
                }

            </div>
        )
    }

    return (
        <div className='bg-zinc-950 py-12 px-10'>
            <div className='flex flex-wrap  gap-6 w-full items-center justify-center pt-10'>

                {/* Post Cards  */}
                {
                    allPost.map((Data) => (
                        <div key={Data.$id}>
                            <PostCard post={Data} />
                        </div>
                    ))
                }

            </div>
        </div>
    )
}

export default AllPost
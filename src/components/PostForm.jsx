import React, { useEffect,useCallback } from 'react'
import RTE from './RTE'
import { SelectComponent } from './index'
import { useForm } from 'react-hook-form'
import Service from '../appwrite/config'
import authService from '../appwrite/auth'
import Files from '../appwrite/file'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Input } from "@/components/ui/input"
import { CircleFadingArrowUpIcon } from "lucide-react"
import { Button } from "@/components/ui/button"


const PostForm = ({ post }) => {

  // console.log(post?.featuredImage);


  const { register, handleSubmit, control, getValues, setValue, watch, reset } = useForm({
    defaultValues: {
      title: post?.title || '',
      content: post?.content || '',
      role: post?.role || '',
      featuredImage: post?.featuredImage || '',
      status: post?.status || 'Active',
      slug: post?.$id || ''
    }
  });

  useEffect(() => {
    if (post) {
      reset({
        title: post.title,
        content: post.content,
        role: post.role,
        status: post.status,
        slug: post.$id
      })
    }
  }, [post], reset)

  const navigate = useNavigate()

  const submit = useCallback(async (Data) => {
    if (post) {
      try {
        let fileId = post.featuredImage // default old image

        const newFile = Data.featuredImage?.[0]

        if (newFile) {
          const file = await Files.uploadFile(newFile)

          if (file) {
            fileId = file.$id

            if (post.featuredImage) {
              await Files.deleteFile(post.featuredImage)
            }
          }
        }

        const updateBlog = await Service.updatePost({
          title: Data.title,
          content: Data.content,
          role: Data.role,
          slug: post.$id,
          featuredImage: newFile ? fileId : fileId
        })

        if (updateBlog) {
          navigate('/')
          toast.success('Blog Updated', { position: "top-center" })
        }

      } catch (error) {
        console.log(error)
        toast.error('Update Unseccessful', { position: "top-center" })
      }
    } else {
      try {
        const selectedFile = Data.featuredImage?.[0]

        if (!selectedFile) {
          console.log('No file selected');
        }

        const user = await authService.getCurrentUser();
        const file = await Files.uploadFile(selectedFile);

        if (file) {
          const createBlog = await Service.createPost({
            title: Data.title,
            content: Data.content,
            slug: Data.slug,
            role: Data.role,
            featuredImage: file.$id,
            status: Data.status,
            userId: user.$id,
            userName: user.name
          })
          if (createBlog) {
            console.log(createBlog);
            toast.success('Blog created', { position: "top-center" })
            navigate('/')
          }
        }
      } catch (error) {
        toast.error('Creation Unseccessful', { position: "top-center" })
        throw error
      }
    }
  })

  const slugTransform =useCallback( (value) => {
    if (!value) return ''

    return value
      .toString()
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-+|-+$/g, "")
  })

  const titleValue = watch('title')

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === 'title') {
        setValue('slug', slugTransform(value.title))
      }
    })

    return () => subscription.unsubscribe();
  },[watch, setValue, slugTransform])

  return (
    <form onSubmit={handleSubmit(submit)}>
      <div className='flex h-[647px]'>
        <div className='flex-2 bg-zinc-900 p-10 space-y-6'>
          <div className='space-y-4'>
            <Input
              type='text'
              placeholder="Enter title here..."
              className='text-lg font-medium w-[500px] bg-neutral-800 h-12'
              {...register('title', {
                required: 'Enter the title...'
              })}
            />
            {/* <Input
              title='Title'
              type='text'
              placeholder='Enter title here...'
              className='text-lg font-medium w-[500px] bg-neutral-800 h-12'
              {...register('title', {
                required: 'Enter the title...'
              })}
            /> */}

            <Input
              title='Slug'
              type='text'
              placeholder='Enter slug here...'
              className='text-lg font-medium w-[500px] bg-neutral-800 h-12'
              {...register('slug', {
                required: 'Enter the slug...'
              })}
              onInput={(e) => {
                setValue('slug', slugTransform(e.currentTarget.value), { shouldValidate: true })
              }}
            />
          </div>
          <hr className='text-zinc-700' />
          <div>
            <RTE label='content' name='content' control={control} defaultValue='' />
          </div>
        </div>
        <div className='flex-1 bg-neutral-800 pl-15 pt-10 '>

          <div className='space-y-10'>
            <SelectComponent
              {...register('status')}
              options={['Active', 'Inactive']} label='STATUS' className='w-32 px-2 py-2 rounded-lg bg-neutral-700' />

            <Input type='text' label='ROLE' className='w-32 px-2 py-2 rounded-lg bg-neutral-700' placeholder='Your role'
              {...register('role')} />

            <div className='flex flex-col gap-y-2'>
              <label htmlFor="image" className='text-md font-medium text-zinc-300'>FEATURED IMAGE</label>
              <input
                type="file"
                className='border border-dashed content-center pl-6 text-zinc-300 border-zinc-500 h-30 w-60 rounded-lg'
                id='image'
                placeholder='Click to upload image PNG, JPG, GIF'
                {...register('featuredImage', {
                  required: 'upload the image here...'
                })}
              />
            </div>

            <Button variant="outline" >
              {post ? 'Update post' : 'Public post'}
              <CircleFadingArrowUpIcon />
            </Button>
            {/* <Button type='submit' children={post ? 'Update post' : 'Public post'} className='w-40 h-10 hover:bg-neutral-900' /> */}

            <div className='text-lg font-md text-zinc-400'>
              Public your blog and <br /> Let's everyone see your log
            </div>

          </div>
        </div>
      </div>
    </form>
  )
}

export default PostForm


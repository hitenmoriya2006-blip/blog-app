import React, { useEffect } from 'react'
import Files from '../appwrite/file'
import {Link,useNavigate} from 'react-router-dom'
import dayJs from 'dayjs'
import relativeTime from "dayjs/plugin/relativeTime"
import authService from '../appwrite/auth'
import {getAvatar} from '../appwrite/avatar'

const PostCard =React.memo( ({post}) => {
    console.log('posts',post);

    dayJs.extend(relativeTime)

    const htmlToText = (html) => {
    const temp = document.createElement("div");
    temp.innerHTML = html;
    return temp.textContent || temp.innerText || "";
  };

  const getPreview = (html) => {
    const text = htmlToText(html);
    return text.length > 100 ? text.slice(0, 100) + "..." : text;
  };

  return (
      <Link to={`/my-posts/${post.$id}`}>
      <div className='bg-neutral-800 h-auto w-[340px] rounded-lg border border-zinc-600'>
                            <img className='h-40 object-cover w-full rounded-t-lg' src={Files.getFile(post.featuredImage)} alt="" />
                           <div className='my-4 mx-4 flex flex-col gap-y-1'>
                               <p className='text-center font-bold text-sm text-blue-600
                              bg-white h-fit py-0.5 px-2 rounded-lg w-fit'>{post.role}</p>

                                <h1 className='text-white text-lg font-medium'>{post.title}</h1>

                                <div className='text-zinc-400 font-medium h-auto text-md'>{getPreview(post.content)}</div>
                                <hr className='text-zinc-600' />

                                <div className='flex items-center my-2 justify-between'>
                                    <div className='flex gap-4 items-center'>
                                        <div className=' rounded-full h-8 w-8'>
                                            <img src={getAvatar(post?.userName)} className='rounded-full h-8 w-8' alt="" />
                                        </div>
                                        <h1 className='text-zinc-400 font-medium text-sm'>{post.userName}</h1>
                                    </div>
                                    <div className='text-zinc-400 font-medium text-sm'>{dayJs(post?.$createdAt).format("DD MMM YYYY")}</div>
                                </div>
                           </div>
                        </div>
      </Link>
  )
})

export default PostCard

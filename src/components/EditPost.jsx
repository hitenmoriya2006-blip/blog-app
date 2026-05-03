import React, { useState,useEffect } from 'react'
import {useParams,useNavigate} from 'react-router-dom'
import Service from '../appwrite/config';
import PostForm from './PostForm';

const EditPost = () => {

const [post, setPost] = useState(null)    
const {slug} = useParams();
const Navigate = useNavigate()

useEffect(() =>{
    if(slug){
        Service.getPost(slug)
        .then((postData) =>{
         if(postData){
            setPost(postData)
         }else {
            Navigate('/')
         }
        }).catch((error) =>{
            throw error
        })
    }
},[slug,Navigate])

  return (
    <>
    <PostForm post={post} />
    </>
  )
}

export default EditPost
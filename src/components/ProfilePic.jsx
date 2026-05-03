import React from 'react'
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { getAvatar } from '../appwrite/avatar'

const ProfilePic = ( name ) => {
    const avatarURL = getAvatar(name)
    return (
        <Avatar size='sm' >
            <AvatarImage src={avatarURL} />
            <AvatarFallback> {name?.slice(0, 1).toUpperCase()}</AvatarFallback>
        </Avatar>
    )
}

export default ProfilePic
import { Client, Avatars } from "appwrite"
import conf from "../conf/conf"

const client = new Client()
    .setEndpoint(conf.appwriteURL)
    .setProject(conf.appwriteProjectID)

const avatars = new Avatars(client)

export const getAvatar = (name) => {
    return avatars.getInitials(name || "User")
}
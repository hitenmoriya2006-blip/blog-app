import {Databases,Client,} from 'appwrite'
import conf from '../conf/conf.js'

export class UserData {
    client = new Client
    databases 

    constructor(){
        this.client
          .setEndpoint(conf.appwriteURL)
          .setProject(conf.appwriteProjectID)

        this.databases = new Databases(this.client)
    }

    async createUserData (userId,{username,bio,location,github,twitter,linkedin,website}){
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseID,
                conf.appwriteUserDataID,
                userId,
                {
                 username,
                 bio,
                 location,
                 github,
                 twitter,
                 linkedin,
                 website
                }
            )
        } catch (error) {
            throw error
        }
    }

    async getUserData (userId){
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseID,
                conf.appwriteUserDataID,
                userId
            )
         } catch (error) {
            
            if (error.code === 404) {
                return null
            }
            console.log(error);
            
         }
    }

    async updateUserData (userId,{username,bio,location,github,twitter,linkedin}){
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseID,
                conf.appwriteUserDataID,
                userId,
                {
                    username,
                    bio,
                    location,
                    github,
                    twitter,
                    linkedin
                }
            )
        } catch (error) {
            
        }
    }

    async deleteUserData (userId){
        try {
             return await this.databases.deleteDocument(
                conf.appwriteDatabaseID,
                conf.appwriteUserDataID,
                userId
            )
        } catch (error) {
             if (error.code === 404) {
            return null // 
        }
            throw error
        }
    }
}

const userDataService = new UserData();
export default userDataService;


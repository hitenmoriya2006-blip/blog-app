import {Client,ID,Storage} from 'appwrite'
import conf from '../conf/conf.js'

export class fileStorage {
    client = new Client();
    storage
    constructor(){
        this.client
             .setEndpoint(conf.appwriteURL)
             .setProject(conf.appwriteProjectID)

             this.storage = new Storage(this.client)
    }


    async  uploadFile(file){
        try {
            return await this.storage.createFile(
                conf.appwriteStorageID,
                ID.unique(),
                file
            )
        } catch (error) {
            console.log(error);
            
        }
    }

    async deleteFile(fileId){
        try {
            return await this.storage.deleteFile(
                conf.appwriteStorageID,
                fileId
            )
        } catch (error) {
            console.log(error);
            
        }
    }

     getFile(fileId){
       if(!fileId) return ''
        return  this.storage.getFileView(
        conf.appwriteStorageID,
        fileId
       )
    }
}

const Files = new fileStorage()
export default Files
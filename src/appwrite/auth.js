import { Client, Account, ID } from 'appwrite'
import conf from '../conf/conf.js'

export class AuthService {
    client = new Client();
    account;

    constructor() {

        this.client
            .setEndpoint(conf.appwriteURL)
            .setProject(conf.appwriteProjectID)

        this.account = new Account(this.client)
    }


    async create({ email, password, name }) {
        try {

            // try {
            //     await this.account.deleteSessions();
            // } catch (error) {
            // }
            const user = await this.account.create(ID.unique(), email, password, name)

            if (user) {
                return await  this.login({ email, password })
            } else {
                return user
            }
        } catch (error) {
            throw error
        }
    }

    async login({ email, password }) {
        try {
            return await this.account.createEmailPasswordSession(email, password)
        } catch (error) {
            throw error
        }
    }

    async logout() {
        try {
            return await this.account.deleteSessions()
        } catch (error) {
            throw error

        }
    }

    async getCurrentUser() {
        try {
            return await this.account.get()
        } catch (error) {
            console.log(error);

        }
    }

    async updataUserName(newName){
        try {
            return await this.account.updateName(newName)
        } catch (error) {
            console.log(error);
        }
    }

    async updateUserEmail(email,password){
        try {
            return await this.account.updateEmail(email,password)
        } catch (error) {
            console.log(error);
            
        }
    }

    async updateUserPass (newPass,oldPass){
        try {
            return await this.account.updatePassword(newPass,oldPass)
        } catch (error) {
            console.log(error);
            
        }
    }

    async deleteUserAccount(){
        try {
            return await this.account.updateStatus()
        } catch (error) {
            console.log(error);
            
        }
    }
}

const authService = new AuthService()

export default authService
import { Client, Databases, Query } from 'appwrite'
import conf from '../conf/conf.js'
import Files from './file.js';

export class DatabaseService {
    client = new Client;
    databases;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteURL)
            .setProject(conf.appwriteProjectID)

        this.databases = new Databases(this.client);
    }

    async createPost({ title, content, status, featuredImage, slug, role, userId, userName }) {
        try {
            const created = await this.databases.createDocument(
                conf.appwriteDatabaseID,
                conf.appwriteCollectionID,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    role,
                    userId,
                    userName
                }
            )

            return created
        } catch (error) {
            throw error

        }
    }

    async updatePost({ slug, title, content, featuredImage, status, role }) {
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseID,
                conf.appwriteCollectionID,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    role
                }
            )
        } catch (error) {
            console.log(error);

        }
    }

    async getPost(slug) {
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseID,
                conf.appwriteCollectionID,
                slug
            )
        } catch (error) {
            console.log(error);

        }
    }

    async getAllPosts() {
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseID,
                conf.appwriteCollectionID,
                [
                    Query.orderDesc("$createdAt")
                ]
            )
        } catch (error) {
            console.log(error);
        }
    }

    async getUserPosts(userId) {
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseID,
                conf.appwriteCollectionID,
                [
                    Query.equal('userId', userId),
                    Query.orderDesc("$createdAt")
                ]
            )
        } catch (error) {
            console.log(error);
        }
    }

    async deletePost(slug) {
        try {
            return await this.databases.deleteDocument(
                conf.appwriteDatabaseID,
                conf.appwriteCollectionID,
                slug
            )
        } catch (error) {
            console.log(error);

        }
    }

    async deleteUserPost(userId) {
        try {
            const res = await this.databases.listDocuments(
                conf.appwriteDatabaseID,
                conf.appwriteCollectionID,
                [Query.equal('userId', userId)]
            )
            const posts = res.documents

            await Promise.all(
                posts.map(async (post) => {
                    if (post.featuredImage) {
                        await Files.deleteFile(
                           conf.appwriteStorageID,
                            post.featuredImage
                        )
                    }

                    await this.databases.deleteDocument(
                        conf.appwriteDatabaseID,
                        conf.appwriteCollectionID,
                        post.$id)
                })
            )
        } catch (error) {
            console.log(error);
            throw error
        }
    }
}

const Service = new DatabaseService()

export default Service
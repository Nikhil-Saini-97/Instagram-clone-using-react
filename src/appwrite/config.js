import {Client, ID, Storage, Databases, Query} from 'appwrite';
import conf from '../conf/conf';


class Service {
    client =  new Client();
    database
    bucket

    constructor() {
        this.client.setEndpoint(conf.appwriteUrl);
        this.client.setProject(conf.appwriteProjectId);
        this.bucket = new Storage(this.client);
        this.database = new Databases(this.client);
    }

    async createPost({title, content, imageId, status, userId}) {
        try {
            return await this.database.createDocument(
                conf.appwriteDatabaseId, 
                conf.appwriteTableId,
                url,
                {
                    title,
                    content, 
                    imageId,
                    status,
                    userId
                }
            )
        } catch (error) {
            console.log("Appwrite service :: Database Create Post :: error", error);
        }
    }

    async updatePost(url, {title, content, imageId, status}) {
        try {
            return await this.database.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteTableId,
                url,
                {
                    title,
                    content,
                    imageId,
                    status
                }
        )   
        } catch (error) {
            console.log("Appwrite service :: Database Update Post :: error", error);
        }
    }

    async deletePost(url) {
        try {
            return await this.database.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteTableId,
                url
            );
        } catch (error) {   
            console.log("Appwrite service :: Database delte Post :: error", error);
        }
    }

    async getPost(url) {
        try {
            return await this.database.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteTableId,
                url
            )
        } catch (error) {
            console.log("Appwrite service :: Database get post :: error", error);
        }
    }

    async getPosts(queries = [Query.equal("status", "active")]) {
        try {
            return await this.database.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteTableId,
                queries
            )
        } catch (error) {
            console.log("Appwrite service :: Database get posts :: error", error);
        }
    }

    // Storage services:

    async uploadFile(file) {
        try {
            return await this.bucket.createFile(
                conf.appwriteBucket_Id,
                ID.unique(),
                file
            )
        } catch (error) {   
            console.log("Appwrite service :: Storage upload file :: error: ", error);
        }
    }

    async getFilePreview(fileId) {
        try {
            return await this.bucket.getFileView(conf.appwriteBucket_Id, fileId);
        } catch (error) {
            console.log("Appwrite service :: Storage get file preview :: error: ", error);
        }
    }
}

// just make the object of the class and export it:
const service = new Service();
export default service;
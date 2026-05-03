const  conf = {
    appwriteURL: String(import.meta.env.VITE_APPWRITE_URL),
    appwriteProjectID: String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
    appwriteCollectionID: String(import.meta.env.VITE_APPWRITE_COLLECTION_ID),
    appwriteDatabaseID: String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
    appwriteStorageID: String(import.meta.env.VITE_APPWRITE_STORAGE_ID),
    appwriteUserDataID: String(import.meta.env.VITE_APPWRITE_USERDATA_ID)
}

export default conf;
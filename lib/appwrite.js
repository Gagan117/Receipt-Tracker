import { Client, Databases, Account, Storage, Avatars } from "appwrite";

export const client = new Client();
client
    .setEndpoint("https://nyc.cloud.appwrite.io/v1")
    .setProject("6865adca002fc4e31928"); // Replace with your project ID

export const account = new Account(client);
export const avatars = new Account(client)
export const databases = new Databases(client);
export const storage = new Storage(client);

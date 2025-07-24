import {createContext, useEffect, useState} from "react";
import {databases} from "@/lib/appwrite";
import {ID} from "react-native-appwrite";
import {useUser} from "@/hooks/useUser";
import {Permission, Query, Role} from "appwrite";

const DATABASE_ID = "6865b500002a35d16de0"
const COLLECTION_ID = "6880ef17002db418f97b"

export const ReceiptContext = createContext()

export function ReceiptProvider({ children }) {
    const [receipts, setReceipts] = useState([])
    const { user } = useUser()

    async function fetchReceipts() {
        try {
            const response = await databases.listDocuments(
                DATABASE_ID,
                COLLECTION_ID,
                [
                    Query.equal('userId', user.$id)
                ]
            )

            setReceipts(response.documents)
            console.log(response.documents)
        } catch(error){
            console.error(error.message)
        }
    }

    async function fetchReceiptById(id) {
        try {

        } catch(error){
            console.error(error.message)
        }
    }

    async function createReceipt(data){
        try {
            const newBook = await databases.createDocument(
                DATABASE_ID,
                COLLECTION_ID,
                ID.unique(),
                {...data, userId: user.$id},
                [
                    Permission.read(Role.user(user.$id)),
                    Permission.update(Role.user(user.$id)),
                    Permission.delete(Role.user(user.$id)),
                ]
            )
        } catch(error){
            console.error(error.message)
        }
    }

    async function deleteReceipt(id){
        try {

        } catch(error){
            console.error(error.message)
        }
    }

    useEffect(() => {
        if (user){
            fetchReceipts()
        } else{
            setReceipts([])
        }
    }, [user]);

    return(
        <ReceiptContext.Provider
            value={{receipts, fetchReceipts, fetchReceiptById, createReceipt, deleteReceipt}}
        >
            {children}
        </ReceiptContext.Provider>
    )
}
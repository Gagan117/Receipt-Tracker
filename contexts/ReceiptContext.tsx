import {createContext, useEffect, useState} from "react";
import {databases, client} from "@/lib/appwrite";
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
            const response = await databases.getDocument(
                DATABASE_ID,
                COLLECTION_ID,
                id,
            )

            return response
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
            await databases.deleteDocument(
                DATABASE_ID,
                COLLECTION_ID,
                id,
            )
        } catch(error){
            console.error(error.message)
        }
    }

    useEffect(() => {
        let unsubscribe
        const channel = `databases.${DATABASE_ID}.collections.${COLLECTION_ID}.documents`
        if (user){
            fetchReceipts()
            unsubscribe = client.subscribe(channel, (response) => {
                const { payload, events } = response

                if(events[0].includes('create')){
                    setReceipts((prevReceipts) => [...prevReceipts, payload])
                }

                if(events[0].includes('delete')){
                    setReceipts((prevReceipts) => prevReceipts.filter((book) => book.$id != payload.$id))
                }
            })
        } else{
            setReceipts([])
        }

        return () => {
            if(unsubscribe) unsubscribe()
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

import { createContext, useState } from "react";

export const ReceiptContext = createContext()

export function ReceiptProvider({ children }) {
    const [receipts, setRecepts] = useState([])

    async function fetchReceipts() {
        try {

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

    return(
        <ReceiptContext.Provider
            value={{receipts, fetchReceipts, fetchReceiptById, createReceipt, deleteReceipt}}
        >
            {children}
        </ReceiptContext.Provider>
    )
}
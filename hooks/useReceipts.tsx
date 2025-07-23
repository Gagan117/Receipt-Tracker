import { useContext } from "react";
import {ReceiptContext} from "@/contexts/ReceiptContext";

export function useReceipts() {
    const context = useContext(ReceiptContext)

    if(!context){
        throw new Error("useUser must be used with in the ReceiptProvider")
    }

    return context
}
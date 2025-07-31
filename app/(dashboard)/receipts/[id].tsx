import {StyleSheet, Text} from "react-native";
import ThemedText from "@/components/ThemedText";
import ThemedView from "@/components/ThemedView";
import {useLocalSearchParams, useRouter} from "expo-router";
import {useEffect, useState} from "react";
import {useReceipts} from "@/hooks/useReceipts";
import Spacer from "@/components/ui/Spacer";
import ThemedCard from "@/components/ThemedCard";
import ThemedLoader from "@/components/ThemedLoader";
import ThemedButton from "@/components/ThemedButton";
import {Colors} from "@/constants/Colors";

const ReceiptDetails = () => {
    const[receipt, setReceipt] = useState(null)

    const { id } = useLocalSearchParams()
    const { fetchReceiptById, deleteReceipt } = useReceipts()
    const router = useRouter()

    const handleDelete = async() => {
        await deleteReceipt(id)
        setReceipt(null)
        router.replace('/receipt')
    }

    useEffect(() => {
        async function loadReceipt() {
            const receiptData = await fetchReceiptById(id)
            setReceipt(receiptData)
        }

        loadReceipt()
    }, [id])

    if(!receipt){
        return (
            <ThemedView style={styles.container} safe={true}>
                <ThemedLoader />
            </ThemedView>
        )
    }

    return (
        <ThemedView safe={true} style={styles.container}>
            <ThemedCard style={styles.card}>
                <ThemedText style={styles.title}>{receipt.storeName}</ThemedText>
                <Spacer />

                <ThemedText style={undefined}>{receipt.amount}</ThemedText>
                <Spacer />

                <ThemedText style={undefined}>{receipt.datePurchased}</ThemedText>
            </ThemedCard>

            <ThemedButton style={styles.delete} onPress={handleDelete}>
                <Text style={{color: "#fff", textAlign: "center"}}>
                    Delete Receipt
                </Text>
            </ThemedButton>
        </ThemedView>
    )
}

export default ReceiptDetails
const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'stretch'
    },
    title: {
        fontSize: 22,
        marginVertical: 10,
    },
    card: {
        margin: 20
    },
    delete: {
        marginTop: 40,
        backgroundColor: Colors.warning,
        width: 200,
        alignSelf: 'center'
    }
})
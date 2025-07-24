import ThemedView from "@/components/ThemedView";
import {Keyboard, StyleSheet, Text, TouchableWithoutFeedback} from "react-native";
import ThemedText from "@/components/ThemedText";
import Spacer from "@/components/ui/Spacer";
import {useState} from "react";
import {useReceipts} from "@/hooks/useReceipts";
import {useRouter} from "expo-router";
import ThemedTextInput from "@/components/ThemedTextInput";
import ThemedButton from "@/components/ThemedButton";
import {awaitExpression} from "@babel/types";

const Create = () => {
    const[storeName, setStoreName] = useState("")
    const[amount, setAmount] = useState("")
    const[datePurchased, setDatePurchased] = useState(new Date())
    const[userId, setUserId] = useState("")
    const[loading, setLoading] = useState(false)

    const { createReceipt } = useReceipts()
    const router = useRouter()

    const handleSubmit = async () => {
        if(!storeName.trim()) return

        setLoading(true)

        //parsed amount
        const parsedAmount = parseFloat(amount)
        await createReceipt({amount: parsedAmount, storeName, datePurchased})
        console.log(storeName, amount, datePurchased)

        setAmount("")
        // setDatePurchased("")
        setStoreName("")

        //redirect
        router.replace('/receipt')

        //reset loading state
        setLoading(false)
    }

    return(
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ThemedView style={styles.container}>
                <ThemedText title={true} style={styles.heading}>
                    Add A New Receipt
                </ThemedText>
                <Spacer />

                <ThemedTextInput
                    style={styles.input}
                    placeholder="store name"
                    value={storeName}
                    onChangeText={setStoreName}
                />

                <Spacer />

                <ThemedTextInput
                    style={styles.input}
                    placeholder="amount"
                    value={amount}
                    onChangeText={setAmount}
                    keyboardType="decimal-pad"
                />
                <Spacer />

                {/*<ThemedTextInput*/}
                {/*    style={styles.input}*/}
                {/*    placeholder="date purchased"*/}
                {/*    value={datePurchased}*/}
                {/*    onChangeText={setDatePurchased}*/}
                {/*/>*/}

                <ThemedButton onPress={handleSubmit} disabled={loading} style={undefined}>
                    <Text>
                        {loading ? "Saving..." : "Create Receipt"}
                    </Text>
                </ThemedButton>
            </ThemedView>
        </TouchableWithoutFeedback>
    )
}

export default Create

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    heading: {
        fontWeight: 'bold',
        fontSize: 18,
        textAlign: 'center'
    },
    input: {
        padding: 20,
        borderRadius: 6,
        alignSelf: "center",
        marginHorizontal: 40,
    },
    multiline: {
        padding: 20,
        borderRadius: 6,
        minHeight: 100,
        alignSelf: 'stretch',
        marginHorizontal: 40
    }
})

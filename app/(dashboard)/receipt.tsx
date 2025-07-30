import ThemedView from "@/components/ThemedView";
import ThemedText from "@/components/ThemedText";
import Spacer from "@/components/ui/Spacer";
import {FlatList, Pressable, StyleSheet} from "react-native";
import {useReceipts} from "@/hooks/useReceipts";
import ThemedCard from "@/components/ThemedCard";
import {Colors} from "@/constants/Colors";

const Receipt = () => {
    const { receipts } = useReceipts()
    return(
        <ThemedView style={styles.container} safe={true}>
            <Spacer />
            <ThemedText style={styles.heading}>
                Your Receipts
            </ThemedText>

            <Spacer />

            <FlatList
                data={receipts}
                keyExtractor={(item) => item.$id}
                contentContainerStyle={styles.list}
                renderItem={({item}) => (
                    <Pressable>
                        <ThemedCard style={styles.card}>
                            <ThemedText style={styles.title}>{item.storeName}</ThemedText>
                            <ThemedText style={undefined}>{item.amount}</ThemedText>
                        </ThemedCard>
                    </Pressable>
                )}
            />

        </ThemedView>
    )
}

export default Receipt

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
    card: {
        width: "90%",
        marginHorizontal: "5%",
        marginVertical: 10,
        padding: 10,
        paddingLeft: 14,
        borderLeftColor: Colors.primary,
        borderLeftWidth: 4
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 10,
    },
    list: {
        marginTop: 40
    }
})
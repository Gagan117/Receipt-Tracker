import {StyleSheet} from "react-native";
import ThemedText from "@/components/ThemedText";
import ThemedView from "@/components/ThemedView";
import {useLocalSearchParams} from "expo-router";

const ReceiptDetails = () => {
    const { id } = useLocalSearchParams()
    return (
        <ThemedView safe={true} style={styles.container}>
            <ThemedText style={undefined}>Receipt Details - {id}</ThemedText>
        </ThemedView>
    )
}

export default ReceiptDetails
const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'stretch'
    },
})
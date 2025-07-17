import ThemedView from "@/components/ThemedView";
import ThemedText from "@/components/ThemedText";
import Spacer from "@/components/ui/Spacer";
import {StyleSheet} from "react-native";

const Receipt = () => {
    return(
        <ThemedView style={styles.container} safe={true}>
            <ThemedText style={styles.heading}>
                Your Receipts
            </ThemedText>
            <Spacer />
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
    }
})
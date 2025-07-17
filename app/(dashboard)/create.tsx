import ThemedView from "@/components/ThemedView";
import {StyleSheet} from "react-native";
import ThemedText from "@/components/ThemedText";
import Spacer from "@/components/ui/Spacer";

const Create = () => {
    return(
        <ThemedView style={styles.container}>
            <ThemedText style={styles.heading}>
                Add a receipt
            </ThemedText>
            <Spacer />
        </ThemedView>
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
    }
})

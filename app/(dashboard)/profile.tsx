import ThemedView from "@/components/ThemedView";
import ThemedText from "@/components/ThemedText";
import Spacer from "@/components/ui/Spacer";
import {StyleSheet} from "react-native";

const Profile = () => {
    return(
        <ThemedView style={styles.container}>
            <ThemedText style={styles.heading}>
                Your Email
            </ThemedText>
            <Spacer />

            <ThemedText style={undefined}>Time to start adding receipts</ThemedText>
            <Spacer />

        </ThemedView>
    )
}

export default Profile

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
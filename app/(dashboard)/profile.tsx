import ThemedView from "@/components/ThemedView";
import ThemedText from "@/components/ThemedText";
import Spacer from "@/components/ui/Spacer";
import {StyleSheet, Text} from "react-native";
import {useUser} from "@/hooks/useUser";
import ThemedButton from "@/components/ThemedButton";

const Profile = () => {
    const { logout, user } = useUser()
    return(
        <ThemedView style={styles.container}>
            <ThemedText style={styles.heading}>
                {user.email}
            </ThemedText>
            <Spacer />

            <ThemedButton onPress={logout} style={undefined}>
                <Text style={{ color: "f2f2f2" }}>Logout</Text>
            </ThemedButton>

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
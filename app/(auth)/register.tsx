import ThemedView from "@/components/ThemedView";
import ThemedText from "@/components/ThemedText";
import {StyleSheet} from "react-native";
import Spacer from "@/components/ui/Spacer";
import {Link} from "expo-router";

const Register = () => {
    return(
        <ThemedView style={styles.container}>
            <Spacer />
            <ThemedText title={true} style={styles.title}>
                Register for an Account
            </ThemedText>

            <Spacer height={100}/>
            <Link href="/login">
                <ThemedText style={{textAlign: 'center'}}>
                    Login Instead
                </ThemedText>
            </Link>
        </ThemedView>
    )
}

export default Register

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center'
    },
    title: {
        textAlign: 'center',
        fontSize: 18,
        marginBottom: 30,
    },
})
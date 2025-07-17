import { SafeAreaView, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router'
import ThemedView from "@/components/ThemedView";
import Spacer from "@/components/ui/Spacer";
import ThemedText from "@/components/ThemedText";

export default function Home() {
    return (
        <ThemedView style={styles.container}>
            <ThemedText style={undefined}>The Number One App</ThemedText>
            <Spacer />
            <ThemedText style={styles.text}>Receipt Tracker App</ThemedText>

            <Link style={styles.link} href="/login">
                <ThemedText style={undefined}>Login Page</ThemedText>
            </Link>
            <Link style={styles.link} href="/register">
                <ThemedText style={undefined}>Register Page</ThemedText>
            </Link>
            <Link style={styles.link} href="/profile">
                <ThemedText style={undefined}>Profile Page</ThemedText>
            </Link>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        fontWeight: 'bold',
        fontSize: 24,
    },
    link: {
        marginVertical: 10,
        borderBottomWidth: 1
    }
});
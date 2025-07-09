import { SafeAreaView, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router'
import ThemedView from "@/components/ThemedView";
import Spacer from "@/components/ui/Spacer";

export default function Home() {
    return (
        <ThemedView style={styles.container}>
            <Text>The Number One App</Text>
            <Spacer />
            <Text style={styles.text}>Receipt Tracker App</Text>
            <Link style={styles.link} href="/about">About Page</Link>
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
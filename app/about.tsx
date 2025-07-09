import {StyleSheet, Text, useColorScheme, View} from "react-native";
import {Link} from "expo-router";

const About = () => {

    return(
        <View style={styles.container}>
            <Text style={styles.text}>About Page</Text>
            <Link style={styles.link} href="/">Home</Link>
        </View>
    )
}

export default About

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
import {StyleSheet, Text, useColorScheme, View} from "react-native";
import {Stack} from "expo-router";
import {Colors} from "@/constants/Colors"

const RootLayout = () => {
    const colorScheme = useColorScheme()
    const theme = Colors[colorScheme] ?? Colors.light

    return(
        <>
            <Stack screenOptions={{
                headerStyle: {backgroundColor: theme.background},
                headerTintColor: theme.text,
            }}>
                <Stack.Screen name="(auth)" options={{headerShown: false}}/>
                <Stack.Screen name="index" options={{title: 'Home'}}/>
            </Stack>
        </>
    )
}

export default RootLayout
const styles = StyleSheet.create({

})
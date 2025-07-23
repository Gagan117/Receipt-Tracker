import {StyleSheet, Text, useColorScheme, View} from "react-native";
import {Stack} from "expo-router";
import {Colors} from "@/constants/Colors"
import {UserProvider} from "@/contexts/UserContext";
import {ReceiptProvider} from "@/contexts/ReceiptContext";

const RootLayout = () => {
    const colorScheme = useColorScheme()
    const theme = Colors[colorScheme] ?? Colors.light

    return(
        <UserProvider>
            <ReceiptProvider>
                <Stack
                    initialRouteName="index"
                    screenOptions={{
                        headerStyle: {backgroundColor: theme.background},
                        headerTintColor: theme.text,
                    }}>
                    <Stack.Screen name="(auth)" options={{headerShown: false}}/>
                    <Stack.Screen name="(dashboard)" options={{headerShown: false}}/>
                    <Stack.Screen name="index" options={{title: 'Home'}}/>
                </Stack>
            </ReceiptProvider>
        </UserProvider>
    )
}

export default RootLayout
const styles = StyleSheet.create({

})
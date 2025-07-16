import {StatusBar} from "react-native";
import {Stack} from "expo-router";


export default function AuthLayout() {
    return(
        <>
            <StatusBar />
            <Stack
                screenOptions={{animation: "none"}}
            />
        </>
    )
}
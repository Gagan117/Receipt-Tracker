import ThemedView from "@/components/ThemedView";
import ThemedText from "@/components/ThemedText";
import {Keyboard, StyleSheet, Text, TouchableWithoutFeedback} from "react-native";
import Spacer from "@/components/ui/Spacer";
import {Link} from "expo-router";
import ThemedButton from "@/components/ThemedButton";
import ThemedTextInput from "@/components/ThemedTextInput";
import {useState} from "react";
import {useUser} from "@/hooks/useUser";

const Register = () => {
    const[email, setEmail] = useState('')
    const[password, setPassword] = useState('')

    const {user, register} = useUser()

    const handleSubmit = async () => {
        try {
            await register(email, password)
        } catch(error){

        }
    }

    return(
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ThemedView style={styles.container}>
                <Spacer />
                <ThemedText title={true} style={styles.title}>
                    Register for an Account
                </ThemedText>

                <ThemedTextInput
                    style={{ width: '80%', marginBottom: 20, backgroundColor: '#393939' }}
                    placeholder="Email"
                    keyboardType="email-address"
                    onChangeText={setEmail}
                    value={email}
                />

                <ThemedTextInput
                    style={{ width: '80%', marginBottom: 20, backgroundColor: '#393939' }}
                    placeholder="Password"
                    onChangeText={setPassword}
                    value={password}
                    secureTextEntry
                />

                <ThemedButton onPress={handleSubmit} style={undefined}>
                    <Text style={{color: '#f2f2f2'}}>Register</Text>
                </ThemedButton>

                <Spacer height={100}/>
                <Link href="/login">
                    <ThemedText style={{textAlign: 'center'}}>
                        Login Instead
                    </ThemedText>
                </Link>
            </ThemedView>
        </TouchableWithoutFeedback>
    )
}

export default Register

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        textAlign: 'center',
        fontSize: 18,
        marginBottom: 30,
    },
})
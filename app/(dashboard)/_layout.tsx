import {Tabs} from "expo-router";
import {useColorScheme} from "react-native";
import {Colors} from "@/constants/Colors";
import {Ionicons} from "@expo/vector-icons";
import UserOnly from "@/components/auth/UserOnly";

const DashboardLayout = () => {

    const colorScheme = useColorScheme()
    const theme = Colors[colorScheme] ?? Colors.light
    return (
        <UserOnly>
            <Tabs
                screenOptions={{ headerShown: false, tabBarStyle: {
                        backgroundColor: theme.background,
                        padding: 10,
                        height: 90
                    },
                    tabBarActiveTintColor: theme.tabIconSelected,
                    tabBarInactiveTintColor: theme.tabIconDefault
                }}
            >
                <Tabs.Screen
                    name="profile"
                    options={{ title: 'Profile', tabBarIcon: ({ focused }) => (
                            <Ionicons
                                size={24}
                                name={focused ? "person": "person-outline"}
                                color={focused ? theme.tabIconSelected : theme.tabIconDefault}
                            />
                        )}}
                />
                <Tabs.Screen
                    name="receipt"
                    options={{ title: 'Receipt', tabBarIcon: ({ focused }) => (
                            <Ionicons
                                size={24}
                                name={focused ? "newspaper": "newspaper-outline"}
                                color={focused ? theme.tabIconSelected : theme.tabIconDefault}
                            />
                        )}}
                />
                <Tabs.Screen
                    name="create"
                    options={{ title: 'Create', tabBarIcon: ({ focused }) => (
                            <Ionicons
                                size={24}
                                name={focused ? "create": "create-outline"}
                                color={focused ? theme.tabIconSelected : theme.tabIconDefault}
                            />
                        )}}
                />
                <Tabs.Screen
                    name="receipts/[id]"
                    options={{href:null}}
                />
            </Tabs>
        </UserOnly>
    )
}

export default DashboardLayout
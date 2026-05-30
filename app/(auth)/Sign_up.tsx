import "@/global.css"
import { View, Text } from 'react-native';
import { Link } from 'expo-router';
import { styled } from "nativewind";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

const Sign_up = () => {
    return (
        <SafeAreaView className="flex-1 bg-background p-5 ">
            <Text className="text-xl font-bold ">
                Sign Up
            </Text>
            <Link
                className="mt-4 rounded bg-primary text-white p-4"
                href="/(auth)/Sign_in"
            >
                Sign In
            </Link>
        </SafeAreaView>
    )
}

export default Sign_up;

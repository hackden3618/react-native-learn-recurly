import "@/global.css"
import { View, Text } from 'react-native';
import { Link } from 'expo-router';
import { styled } from "nativewind";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);
const Sign_in = () => {
    return (
        <SafeAreaView className="flex-1 bg-background p-5 ">
            <Text>
                Sign In
            </Text>
            <Link
                className="mt-4 rounded bg-primary text-white p-4"
                href="/(auth)/Sign_up"
            >
                Sign Up
            </Link>
 
            <Link
                className="mt-4 rounded bg-primary text-white p-4"
                href="/"
            >
                Go Home
            </Link>
            {/*<Link href="/(auth)/Sign_up">Sign Up</Link>*/}
        </SafeAreaView>
    )
}

export default Sign_in;

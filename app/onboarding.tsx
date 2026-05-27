import "@/global.css";
import { View, Text } from 'react-native'
import { styled } from "nativewind";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

const onboarding = () => {
    return (
        <SafeAreaView className="flex-1 bg-background p-5 ">
            <Text className="font-sans-semibold text-accent">
                You have reached the Onboarding Screen
            </Text>
            <Text className='text-success font-bold'>Success!</Text>
        </SafeAreaView>
    )
}

export default onboarding;

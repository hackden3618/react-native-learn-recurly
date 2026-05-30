import { useLocalSearchParams, Link } from 'expo-router';
import { View, Text } from 'react-native'

const subscription_details = () => {
    const { id } = useLocalSearchParams<{ id: string }>();

    return (
        <View>
            <Text>Subscription Details : {id}</Text>
            <Link
                className="mt-4 rounded bg-primary text-white p-4"
                href="/"
            >
                Go back
            </Link>

        </View>
    )
}

export default subscription_details;

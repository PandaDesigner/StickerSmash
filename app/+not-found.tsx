import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';


export default function NotFoundScreen() {
    return (
        <>
            <Stack.Screen
                options={{
                    title: 'Ooops! Not Found'
                }}
            />
            <View style={styles.container}>
                <Text style={styles.text}>
                    <Link href="/" style={styles.button}>Go Back
                    </Link> to Home screen!</Text>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#25292e',
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: '#fff',
    },
    button: {
        marginTop: 20,
        textDecorationLine: 'underline',
        color: '#a5d2ff',
    }
})
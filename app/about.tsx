import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';


export default function AboutScreen() {
    return (
        <View style={style.container}>
            <Text style={style.text}>About screen</Text>
            <Link href="/" style={style.button}>Go to Home</Link>
        </View>
    )
}

const style = StyleSheet.create({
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
        color: '#1e90ff',
    }
})
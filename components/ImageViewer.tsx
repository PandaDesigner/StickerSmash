import { Image } from 'expo-image';
import { ImageSourcePropType, StyleSheet } from 'react-native';


type Props = {
    imgSource: ImageSourcePropType;
    selectedImage?: string | null;
}

export function ImageViewer({ imgSource, selectedImage }: Props) {
    return (
        <Image
            source={selectedImage ? { uri: selectedImage } : imgSource}
            style={style.image}
        />
    )
}

const style = StyleSheet.create({
    image: {
        width: 320,
        height: 480,
        maxWidth: '100%',
        borderRadius: 18,
        resizeMode: 'contain',
    }
})
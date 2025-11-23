import { Image } from 'expo-image';
import { ImageSourcePropType, View } from 'react-native';


type Props = {
    imagenSize: number;
    stickySource: ImageSourcePropType;
}

export function EmojiSticker({ imagenSize, stickySource }: Props) {
    return (
        <View style={{ top: -350 }}>
            <Image
                source={stickySource}
                style={{ width: imagenSize, height: imagenSize }}
            />
        </View>
    )
}
import { useState } from 'react';
import { FlatList, Image, ImageSourcePropType, Pressable, StyleSheet } from 'react-native';


type Props = {
    onSelectedEmoji: (emoji: ImageSourcePropType) => void;
    onCloseModal: () => void;
}

const PressableEmoji = ({ emoji, onSelected }: { emoji: ImageSourcePropType; onSelected: (emoji: ImageSourcePropType) => void }) => {
    return (
        <Pressable onPress={() => {
            onSelected(emoji)
        }}>
            <Image
                source={emoji}
                style={styles.image}
            />
        </Pressable>
    )
}


export default function EmojiList({ onSelectedEmoji, onCloseModal }: Props) {
    const [emoji] = useState<ImageSourcePropType[]>([
        require("@/assets/images/emoji1.png"),
        require("@/assets/images/emoji2.png"),
        require("@/assets/images/emoji3.png"),
        require("@/assets/images/emoji4.png"),
        require("@/assets/images/emoji5.png"),
        require("@/assets/images/emoji6.png"),
    ]);

    return (
        <FlatList
            horizontal
            data={emoji}
            contentContainerStyle={styles.listContainer}
            renderItem={({ item }) => <PressableEmoji
                emoji={item} onSelected={onSelectedEmoji} />}
            keyExtractor={(_, index) => index.toString()}
        />
    )
}

const styles = StyleSheet.create({
    listContainer: {
        borderTopRightRadius: 10,
        borderTopLeftRadius: 10,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
    },
    image: {
        width: 100,
        height: 100,
        resizeMode: 'contain',
    }
})
import { LucideEyeClosed } from 'lucide-react-native';
import React, { PropsWithChildren, useEffect } from 'react';
import { Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native';


type Props = PropsWithChildren<{
    isVisible: boolean;
    onClose: () => void;
}>;

export default function EmojiPicker({ isVisible, onClose, children }: Props) {
    useEffect(() => {
        if (Platform.OS !== 'web') return;
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [onClose]);

    return (
        <View>
            <Modal
                animationType="slide"
                transparent={true}
                visible={isVisible}
                onRequestClose={onClose}
            >
                <Pressable style={style.backdrop} onPress={onClose}>
                    <Pressable style={style.modalContent} onPress={() => { }}>
                        <View style={style.titleContainer}>
                            <Text style={style.titleText}>Pick an emoji</Text>
                            <Pressable onPress={onClose} accessibilityLabel="Cerrar">
                                <LucideEyeClosed size={24} color="#fff" />
                            </Pressable>
                        </View>
                        {children}
                    </Pressable>
                </Pressable>
            </Modal>
        </View>
    )
}

const style = StyleSheet.create({
    modalContent: {
        height: '25%',
        width: '100%',
        backgroundColor: '#353839',
        borderTopRightRadius: 18,
        borderTopLeftRadius: 18,
        bottom: 0,
    },
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'flex-end',
    },
    titleContainer: {
        height: '16%',
        backgroundColor: '#464c55',
        borderTopRightRadius: 10,
        borderTopLeftRadius: 10,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    titleText: {
        color: '#fff',
        fontSize: 16
    }
})
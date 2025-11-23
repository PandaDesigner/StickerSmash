import { LucideIcon } from 'lucide-react-native';
import React from 'react';
import { Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';


type Props = {
    label?: string;
    onPress: () => void;
    theme: 'primary' | 'secondary' | 'link' | 'circle' | 'icon';
    styleContainer?: StyleProp<ViewStyle>;
    icon?: LucideIcon;
}

type ButtonBaseProps = Omit<Props, 'theme'>;

const ButtonPrimary: React.FC<ButtonBaseProps> = React.memo(({
    label, onPress, styleContainer, icon }) => {
    const Icon = icon;
    return (
        <View style={[style.buttonContainer, styleContainer]}>
            <Pressable
                style={style.button}
                onPress={onPress}
                accessibilityRole="button"
            >
                {Icon && <Icon size={16} color="#fff" />}
                <Text style={style.buttonLabel}>{label}</Text>
            </Pressable>
        </View>
    )
});

const ButtonSecondary: React.FC<ButtonBaseProps> = React.memo(({ label, onPress, styleContainer, icon }) => {
    const Icon = icon;
    return (
        <View style={[style.buttonContainer, styleContainer]}>
            <Pressable
                style={style.buttonSecondary}
                onPress={onPress}
                accessibilityRole="button"
            >
                {Icon && <Icon size={16} color="#fff" />}
                <Text style={style.buttonLabel}>{label}</Text>
            </Pressable>
        </View>
    )
});

const ButtonLink: React.FC<ButtonBaseProps> = React.memo(({ label, onPress, styleContainer, icon }) => {
    const Icon = icon;
    return (
        <View style={[style.buttonContainer, styleContainer]}>
            <Pressable
                style={style.buttonLink}
                onPress={onPress}
                accessibilityRole="button"
            >
                {Icon && <Icon size={16} color="#fff" />}
                <Text style={style.labelLink}>{label}</Text>
            </Pressable>
        </View>
    )
});

const ButtonCircle: React.FC<ButtonBaseProps> = React.memo(({ label, onPress, styleContainer, icon }) => {
    const Icon = icon;
    return (
        <View style={[style.circleButtonContainer, styleContainer]}>
            <Pressable
                style={style.circleButton}
                onPress={onPress}
                accessibilityRole="button"
            >
                {Icon && <Icon size={32} color="#25292e" />}
            </Pressable>
        </View>
    )
});

const ButtonIcons: React.FC<ButtonBaseProps> = React.memo(({ label, onPress, styleContainer, icon }) => {
    const Icon = icon;
    return (
        <View style={[style.iconButton, styleContainer]}>
            <Pressable
                onPress={onPress}
                accessibilityRole="button"
                style={{ alignItems: 'center', justifyContent: 'center' }}
            >
                {Icon && <Icon size={32} color="#fff" />}
                <Text style={style.iconButtonLabel}>{label}</Text>
            </Pressable>
        </View>
    )
});


export const Button: React.FC<Props> = React.memo(({ label, onPress, theme, styleContainer, icon }) => {
    const buttonMap: Record<Props['theme'], React.FC<ButtonBaseProps>> = {
        primary: ButtonPrimary,
        secondary: ButtonSecondary,
        link: ButtonLink,
        circle: ButtonCircle,
        icon: ButtonIcons,
    };

    const ButtonComponent = buttonMap[theme] || ButtonPrimary;

    return <ButtonComponent
        label={label}
        onPress={onPress}
        styleContainer={styleContainer}
        icon={icon}
    />
});

const style = StyleSheet.create({
    buttonContainer: {
        width: '100%',
        height: 68,
        flexDirection: 'row',
        marginHorizontal: 24,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 3,
        maxWidth: '80%'
    },
    button: {
        width: '100%',
        height: '100%',
        borderRadius: 12,
        backgroundColor: '#1e90ff',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: 8,
        paddingHorizontal: 12,
    },
    buttonSecondary: {
        backgroundColor: '#444c56',
        width: '100%',
        height: '100%',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        gap: 8,
    },
    buttonLink: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        backgroundColor: 'transparent',
        gap: 8,
    },
    buttonLabel: {
        fontSize: 18,
        color: '#fff',
        fontWeight: '600',
    },
    labelLink: {
        fontSize: 16,
        color: '#bddeff',
        fontWeight: '300'
    },
    circleButtonContainer: {
        width: 84,
        height: 84,
        marginHorizontal: 60,
        borderWidth: 4,
        borderColor: '#ffd33d',
        borderRadius: 42,
        padding: 3,
    },
    circleButton: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 42,
        backgroundColor: '#fff',
    },
    iconButton: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconButtonLabel: {
        color: '#fff',
        marginTop: 12,
    },
})
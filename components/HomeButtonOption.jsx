import { Image } from "expo-image";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeButtonOption({ onClick, name, icon }) {
    return (
        <View>
            <TouchableOpacity style={styles.button} onPress={onClick}>
                <View style={styles.iconContainer}>
                    <Image source={icon} style={styles.icon} contentFit="contain" />
                </View>
                <View style={styles.textContainer}>
                    <Text style={styles.text}>{name}</Text>
                </View>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    button: {
        borderRadius: 10,
        backgroundColor: '#628d78',
        alignItems: 'center',
        justifyContent: 'center',
        width: 100,
        height: 100,
        flexDirection: 'column',
    },
    iconContainer: {
        borderRadius: 10,
        backgroundColor: '#628d78',
        padding: 10,
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    icon: {
        width: 40,
        height: 40,
    },
    textContainer: {
        borderBottomLeftRadius: 10,
        borderBottomRightRadius: 10,
        paddingHorizontal: 5,
        paddingVertical: 4,
        backgroundColor: '#cfcf5a',
        width: '100%',
        alignItems: 'center',
    },
    text: {
        fontSize: 12,
        textAlign: 'center',
        color: '#1D1D1D',
        fontWeight: '500',
    },
});

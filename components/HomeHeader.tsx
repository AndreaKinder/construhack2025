import { StyleSheet, Text, View } from "react-native";

interface HomeHeaderProps {
    text: string;
}

export default function HomeHeader({ text }: HomeHeaderProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>{text}</Text>
        </View>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    text: {
        fontSize: 57,
        textAlign: 'center',
        fontWeight: 'bold',
    },
})

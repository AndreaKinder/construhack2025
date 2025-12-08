import { ResizeMode, Video } from 'expo-av';
import React from 'react';
import { StyleSheet, View } from 'react-native';

interface CameraFeedProps {
    source: any;
}

export default function CameraFeed({ source }: CameraFeedProps) {
    const video = React.useRef(null);

    return (
        <View style={styles.container}>
            <Video
                ref={video}
                style={styles.video}
                source={source}
                useNativeControls={false}
                resizeMode={ResizeMode.COVER}
                isLooping
                shouldPlay
                isMuted={true}
            />
            {/* Overlay to simulate a feed look if needed */}
            <View style={styles.overlay} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        justifyContent: 'center',
        alignItems: 'center',
    },
    video: {
        width: '100%',
        height: '100%',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'transparent',
    },
});

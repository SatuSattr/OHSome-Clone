
import { Image, ImageSource } from 'expo-image';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';

interface DynamicBannerProps {
    source: ImageSource | number;
}

export function DynamicBanner({ source }: DynamicBannerProps) {
    const [aspectRatio, setAspectRatio] = useState<number>(1.5); // Default placeholder ratio

    return (
        <View style={styles.container}>
            <Image
                source={source}
                style={[styles.image, { aspectRatio }]}
                contentFit="contain"
                onLoad={(event) => {
                    const { width, height } = event.source;
                    if (width && height) {
                        setAspectRatio(width / height);
                    }
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        backgroundColor: '#fff', // Optional: background while loading
        borderRadius: 8,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        // aspectRatio is set dynamically
    },
});

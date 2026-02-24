
import { ThemedText } from '@/components/themed-text';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

const CATEGORIES = [
    { name: 'News', icon: require('@/assets/images/ohsome/icon-new-arrivals.png') },
    { name: 'Bestsellers', icon: require('@/assets/images/ohsome/icon-bestsellers.png') },
    { name: 'Exclusive', icon: require('@/assets/images/ohsome/icon-exclusive.png') },
    { name: 'OH!SOME', icon: require('@/assets/images/ohsome/icon-ohsome.png') },
    { name: 'Disney', icon: require('@/assets/images/ohsome/icon-disney.png') },
];

export function CategoryGrid() {
    return (
        <View style={styles.container}>
            {CATEGORIES.map((item, index) => (
                <TouchableOpacity key={index} style={styles.item}>
                    <Image source={item.icon} style={styles.icon} contentFit="contain" />
                    <ThemedText style={styles.text}>{item.name}</ThemedText>
                </TouchableOpacity>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        paddingHorizontal: 0, // Remove internal horizontal padding since parent has it
        paddingVertical: 16,
        gap: 2,
        justifyContent: 'center',
        borderRadius: 8, // Add radius if desired for the block
        marginBottom: 12,
    },
    item: {
        alignItems: 'center',
        width: '18%', // 5 items ~20%
    },
    icon: {
        width: 44,
        height: 44,
        marginBottom: 8,
    },
    text: {
        fontSize: 12,
        textAlign: 'center',
        fontFamily: 'Outfit_400Regular',
        color: '#252525ff',
    },
});

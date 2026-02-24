import { IconSymbol } from '@/components/ui/icon-symbol';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export function MeCoinsCard() {
    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Image
                    source={require('@/assets/images/ohsome/coins.png')}
                    style={styles.coinsImage}
                    contentFit="contain"
                />
                <Text style={styles.coinsText}>Coins: 0</Text>
                <IconSymbol name="chevron.right" size={12} color="#666666" style={styles.chevron} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 16,
        marginTop: -30, // Negative margin to overlap the header
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        padding: 12,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2, // For Android shadow
        zIndex: 5, // Ensure it sits above the header gradient
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    coinsImage: {
        width: 36,
        height: 36,
        marginRight: 12,
    },
    coinsText: {
        fontFamily: 'Outfit_500Medium',
        fontSize: 14,
        color: '#000000',
        flex: 1,
    },
    chevron: {
        marginLeft: 4,
        marginTop: 2, // Minor visual adjustment
    }
});


import { ThemedText } from '@/components/themed-text';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export function ServiceGuarantees() {
    return (
        <View style={styles.container}>
            <View style={styles.item}>
                <Image source={require('@/assets/images/ohsome/icon-safe.svg')} style={styles.icon} />
                <ThemedText style={styles.text}>Safe Payment</ThemedText>
            </View>
            <View style={styles.item}>
                <Image source={require('@/assets/images/ohsome/icon-free.svg')} style={styles.icon} />
                <ThemedText style={styles.text}>Free Shipping</ThemedText>
            </View>
            <View style={styles.item}>
                <Image source={require('@/assets/images/ohsome/icon-fast.svg')} style={styles.icon} />
                <ThemedText style={styles.text}>Fast Delivery</ThemedText>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 5,
        paddingBottom: 4,
        backgroundColor: '#fff',
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    icon: {
        width: 16,
        height: 16,
    },
    text: {
        fontSize: 12,
        fontFamily: 'Outfit_400Regular',
        color: '#999999ff', // Green from SVG
    },
});

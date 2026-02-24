import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function CartHeader() {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <View style={styles.headerContent}>
                <Image
                    source={require('@/assets/images/ohsome/logo.svg')}
                    style={styles.logo}
                    contentFit="contain"
                />

                <Text style={styles.title}>Shopping Cart</Text>

                <TouchableOpacity>
                    <Text style={styles.editText}>Edit</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFFFFF',
        width: '100%',
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 16,
    },
    logo: {
        width: 80,
        height: 20,
    },
    title: {
        fontFamily: 'Outfit_700Bold',
        fontSize: 18,
        color: '#000000',
    },
    editText: {
        fontFamily: 'Outfit_500Medium',
        fontSize: 14,
        color: '#333333',
    }
});

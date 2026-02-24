
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { DynamicBanner } from './DynamicBanner';

export function BannerCarousel() {
    return (
        <View style={styles.container}>
            <DynamicBanner source={require('@/assets/images/ohsome/banner-main-1.png')} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginBottom: 12,
        marginTop: 0,
    },
});

import { Colors } from '@/constants/ohsomeTheme';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { DynamicBanner } from './DynamicBanner';

export function PromoBanners() {
    return (
        <View style={styles.container}>
            {/* Tokoh Favorit */}
            <DynamicBanner source={require('@/assets/images/ohsome/banner-tokoh-favorit.png')} />

            {/* Blocktopia */}
            <DynamicBanner source={require('@/assets/images/ohsome/banner-blocktopia.png')} />

            {/* Columns / Perlengkapan */}
            <DynamicBanner source={require('@/assets/images/ohsome/banner-columns.png')} />

            {/* Deep Cleansing */}
            <DynamicBanner source={require('@/assets/images/ohsome/banner-deep-cleansing.png')} />

            {/* Small Promo Banner */}
            <Image source={require('@/assets/images/ohsome/banner-promo-special.jpg')} style={{ height: 34, objectFit: 'cover', marginTop: 12 }} />

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.ohsome.greyBg,
        gap: 12,
        paddingBottom: 8,
        marginHorizontal: 16,
    },
});

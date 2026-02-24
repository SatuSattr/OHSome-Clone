
import { MeCoinsCard } from '@/components/ohsome/MeCoinsCard';
import { MeFeatures } from '@/components/ohsome/MeFeatures';
import { MeHeader } from '@/components/ohsome/MeHeader';
import { MeOrders } from '@/components/ohsome/MeOrders';
import { ProductList2 } from '@/components/ohsome/ProductList2';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function MeScreen() {
    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false} bounces={false}>
            <MeHeader />
            <MeCoinsCard />
            <MeOrders />
            <MeFeatures />

            <View style={styles.recommendationHeader}>
                <Text style={styles.recommendationTitle}>You May Also Like</Text>
            </View>

            <ProductList2 />

            {/* Bottom padding for tab bar visibility */}
            <View style={{ height: 100 }} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5', // Grey background matching image
    },
    recommendationHeader: {
        alignItems: 'center',
        marginTop: 24,
        marginBottom: 16,
    },
    recommendationTitle: {
        fontFamily: 'Outfit_700Bold',
        fontSize: 16,
        color: '#000000',
    }
});

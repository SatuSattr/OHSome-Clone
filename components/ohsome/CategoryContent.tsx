import { Image } from 'expo-image';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const SUBCATEGORIES = [
    { title: 'Disney Pixar', image: null }, // Placeholder for specific icons
    { title: 'Toy Story', image: null },
    { title: 'Disney Frozen', image: null },
    { title: 'Stitch', image: null },
    { title: 'Disney Princess', image: null },
    { title: 'Mickey & Friends', image: null },
    { title: 'Winnie The Pooh', image: null },
];

export function CategoryContent() {
    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Promo Banner */}
            <View style={styles.bannerContainer}>
                <Image
                    source={require('@/assets/images/ohsome/banner-disney.webp')} // Using an existing banner as placeholder
                    style={styles.banner}
                    contentFit="cover"
                />
            </View>

            {/* Category Title */}
            <Text style={styles.categoryTitle}>Disney</Text>

            {/* Grid Items */}
            <View style={styles.gridContainer}>
                {SUBCATEGORIES.map((item, index) => (
                    <View key={index} style={styles.gridItem}>
                        <View style={styles.imageContainer}>
                            {/* Fallback to local ohsome icon if no specific image is set */}
                            <Image
                                source={item.image ?? require('@/assets/images/ohsome/icon-disney.png')}
                                style={styles.itemImage}
                                contentFit="cover"
                            />
                        </View>
                        <Text style={styles.itemTitle}>{item.title}</Text>
                    </View>
                ))}
            </View>

            <View style={{ height: 100 }} />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 12,
    },
    bannerContainer: {
        marginTop: 12,
        marginBottom: 20,
        borderRadius: 8,
        overflow: 'hidden',
        width: '100%',
        aspectRatio: 330 / 100, // Roughly matching the layout
    },
    banner: {
        width: '100%',
        height: '100%',
    },
    categoryTitle: {
        fontFamily: 'Outfit_500Medium',
        fontSize: 16,
        color: '#000000',
        marginBottom: 16,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'flex-start',
    },
    gridItem: {
        width: '33.33%', // 3 columns
        alignItems: 'center',
        marginBottom: 20,
        paddingHorizontal: 4,
    },
    imageContainer: {
        width: 70,
        height: 70,
        borderRadius: 35, // Circular
        backgroundColor: '#F5F5F5',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
        overflow: 'hidden',
    },
    itemImage: {
        width: '100%',
        height: '100%',
    },
    itemTitle: {
        fontFamily: 'Outfit_400Regular',
        fontSize: 12,
        color: '#333333',
        textAlign: 'center',
    }
});

import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const CATEGORIES = [
    'Disney',
    'Balok DIY Kreatif',
    'Mainan',
    'Perawatan Kulit',
    'Perlengkapan\nRumah Tangga',
    'Wewangian',
    'Fashion',
    'Perawatan\nPribadi',
    'Kosmetik',
    'Elektronik',
    'Alat Tulis',
    'Makanan',
];

interface CategorySidebarProps {
    activeIndex: number;
    onSelect: (index: number) => void;
}

export function CategorySidebar({ activeIndex, onSelect }: CategorySidebarProps) {
    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {CATEGORIES.map((category, index) => {
                    const isActive = activeIndex === index;
                    return (
                        <TouchableOpacity
                            key={index}
                            style={[
                                styles.itemContainer,
                                isActive ? styles.activeItem : styles.inactiveItem
                            ]}
                            onPress={() => onSelect(index)}
                        >
                            <Text
                                style={[
                                    styles.itemText,
                                    isActive ? styles.activeText : styles.inactiveText
                                ]}
                            >
                                {category}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: 100,
        backgroundColor: '#F5F5F5',
        height: '100%',
    },
    itemContainer: {
        paddingVertical: 18,
        paddingHorizontal: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    activeItem: {
        backgroundColor: '#FFFFFF',
    },
    inactiveItem: {
        backgroundColor: '#F5F5F5',
    },
    itemText: {
        fontSize: 12,
        fontFamily: 'Outfit_400Regular',
        textAlign: 'center',
    },
    activeText: {
        color: '#000000',
    },
    inactiveText: {
        color: '#666666',
    }
});

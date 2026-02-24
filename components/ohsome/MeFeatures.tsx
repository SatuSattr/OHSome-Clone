import { IconSymbol } from '@/components/ui/icon-symbol';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const FEATURES_MENU = [
    { title: 'Payment Option', icon: 'creditcard' },
    { title: 'Vouchers', icon: 'ticket' },
    { title: 'Address Management', icon: 'mappin.and.ellipse' },
    { title: 'Customer Service', icon: 'headphones' },
] as const;

export function MeFeatures() {
    return (
        <View style={styles.container}>
            <Text style={styles.headerTitle}>Other Features</Text>

            <View style={styles.listContainer}>
                {FEATURES_MENU.map((item, index) => {
                    const isLast = index === FEATURES_MENU.length - 1;
                    return (
                        <TouchableOpacity
                            key={index}
                            style={[styles.listItem, !isLast && styles.borderBottom]}
                        >
                            <View style={styles.itemLeft}>
                                <IconSymbol name={item.icon} size={22} color="#000000" style={styles.itemIcon} />
                                <Text style={styles.itemTitle}>{item.title}</Text>
                            </View>
                            <IconSymbol name="chevron.right" size={16} color="#CCCCCC" />
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        marginHorizontal: 16,
        marginTop: 16,
        paddingTop: 16,
        paddingBottom: 4,
    },
    headerTitle: {
        fontFamily: 'Outfit_700Bold',
        fontSize: 16,
        color: '#000000',
        paddingHorizontal: 16,
        marginBottom: 8,
    },
    listContainer: {
        // List wrapping
    },
    listItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 16,
    },
    borderBottom: {
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    itemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    itemIcon: {
        marginRight: 12,
        fontWeight: '300', // Making icon lines a bit thinner
    },
    itemTitle: {
        fontFamily: 'Outfit_400Regular',
        fontSize: 14,
        color: '#000000',
    }
});

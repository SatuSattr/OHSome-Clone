import { IconSymbol } from '@/components/ui/icon-symbol';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const ORDERS_MENU = [
    { title: 'To Pay', image: require('@/assets/images/ohsome/to_pay.png') },
    { title: 'To Ship', image: require('@/assets/images/ohsome/to_ship.png') },
    { title: 'To Receive', image: require('@/assets/images/ohsome/to_receive.png') },
    { title: 'Returns', image: require('@/assets/images/ohsome/returns.png') },
] as const;

export function MeOrders() {
    return (
        <View style={styles.container}>
            {/* Header Section */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Orders</Text>
                <TouchableOpacity style={styles.headerRight}>
                    <Text style={styles.viewAllText}>All</Text>
                    <IconSymbol name="chevron.right" size={14} color="#666666" style={styles.chevron} />
                </TouchableOpacity>
            </View>

            {/* Menu Icons Section */}
            <View style={styles.menuContainer}>
                {ORDERS_MENU.map((item, index) => (
                    <TouchableOpacity key={index} style={styles.menuItem}>
                        <View style={styles.iconContainer}>
                            <Image
                                source={item.image}
                                style={styles.menuImage}
                                contentFit="contain"
                            />
                        </View>
                        <Text style={styles.menuTitle}>{item.title}</Text>
                    </TouchableOpacity>
                ))}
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
        paddingVertical: 16,
        paddingHorizontal: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    headerTitle: {
        fontFamily: 'Outfit_700Bold',
        fontSize: 16,
        color: '#000000',
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    viewAllText: {
        fontFamily: 'Outfit_400Regular',
        fontSize: 14,
        color: '#666666',
    },
    chevron: {
        marginLeft: 4,
        marginTop: 2,
    },
    menuContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    menuItem: {
        alignItems: 'center',
        flex: 1, // Ensure equal spacing
    },
    iconContainer: {
        width: 48,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    menuImage: {
        width: 44,
        height: 44,
    },
    menuTitle: {
        fontFamily: 'Outfit_400Regular',
        fontSize: 12,
        color: '#000000',
        textAlign: 'center',
    }
});

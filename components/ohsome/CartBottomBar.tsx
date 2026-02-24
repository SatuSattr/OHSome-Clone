import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/ohsomeTheme';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface CartBottomBarProps {
    subtotal: string;
    totalAmount: string; // The numeric string
    selectedAll: boolean;
    onToggleSelectAll?: () => void;
    onCheckout?: () => void;
}

export function CartBottomBar({ subtotal, totalAmount, selectedAll, onToggleSelectAll, onCheckout }: CartBottomBarProps) {
    return (
        <View style={styles.container}>
            {/* Left Box: Select All */}
            <TouchableOpacity style={styles.selectAllContainer} onPress={onToggleSelectAll}>
                <View style={[styles.checkbox, selectedAll && styles.checkboxSelected]}>
                    {selectedAll && <IconSymbol name="checkmark" size={12} color="#000000" style={styles.checkIcon} />}
                </View>
                <Text style={styles.selectAllText}>All</Text>
            </TouchableOpacity>

            {/* Right Group: Total & Button */}
            <View style={styles.rightGroup}>
                <View style={styles.totalContainer}>
                    <Text style={styles.subtotalText}>Subtotal:</Text>
                    <Text style={styles.totalAmount}>{totalAmount}</Text>
                    <IconSymbol name="chevron.up" size={14} color="#666666" style={styles.chevron} />
                </View>

                <TouchableOpacity style={styles.checkoutButton} onPress={onCheckout}>
                    <Text style={styles.checkoutText}>Buy Now</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#EEEEEE',
        // Optional shadow for elevation instead of border
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 10,
    },
    selectAllContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkbox: {
        width: 18,
        height: 18,
        borderRadius: 9,
        borderWidth: 1.5,
        borderColor: '#CCCCCC',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 8,
    },
    checkboxSelected: {
        backgroundColor: '#FFCC00',
        borderColor: '#FFCC00',
    },
    checkIcon: {
        fontWeight: 'bold',
        marginTop: 1,
    },
    selectAllText: {
        fontFamily: 'Outfit_400Regular',
        fontSize: 14,
        color: '#000000',
    },
    rightGroup: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    totalContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 16,
    },
    subtotalText: {
        fontFamily: 'Outfit_400Regular',
        fontSize: 14,
        color: '#333333',
        marginRight: 4,
    },
    totalAmount: {
        fontFamily: 'Outfit_600SemiBold',
        fontSize: 16,
        color: Colors.ohsome.red,
    },
    chevron: {
        marginLeft: 4,
        marginTop: 2,
    },
    checkoutButton: {
        backgroundColor: '#FFCC00',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 24, // highly rounded
    },
    checkoutText: {
        fontFamily: 'Outfit_700Bold',
        fontSize: 16,
        color: '#000000',
    }
});

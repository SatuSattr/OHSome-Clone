import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/ohsomeTheme';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface CartItemProps {
    id: number;
    title: string;
    variant: string;
    price: string | number;
    originalPrice?: string;
    imageSource: any;
    selected: boolean;
    quantity: number;
    onToggleSelect?: () => void;
    onUpdateQuantity?: (delta: number) => void;
    onRemove?: () => void;
}

export function CartItem({
    id,
    title,
    variant,
    price,
    originalPrice,
    imageSource,
    selected,
    quantity,
    onToggleSelect,
    onUpdateQuantity,
    onRemove
}: CartItemProps) {
    return (
        <View style={styles.container}>
            {/* Checkbox */}
            <TouchableOpacity hitSlop={10} style={styles.checkboxContainer} onPress={onToggleSelect}>
                <View style={[styles.checkbox, selected && styles.checkboxSelected]}>
                    {selected && <IconSymbol name="checkmark" size={12} color="#000000" style={styles.checkIcon} />}
                </View>
            </TouchableOpacity>

            {/* Product Image */}
            <View style={styles.imageContainer}>
                <Image source={imageSource} style={styles.image} contentFit="cover" />
            </View>

            {/* Product Info */}
            <View style={styles.infoContainer}>
                <Text style={styles.title} numberOfLines={2}>{title}</Text>

                <View style={styles.variantBadge}>
                    <Text style={styles.variantText}>{variant}</Text>
                    <IconSymbol name="chevron.down" size={10} color="#666666" style={styles.variantChevron} />
                </View>

                <View style={styles.priceRow}>
                    <View style={styles.priceContainer}>
                        <Text style={styles.price}>{price}</Text>
                        {originalPrice && <Text style={styles.originalPrice}>{originalPrice}</Text>}
                    </View>

                    {/* Quantity Selector */}
                    <View style={styles.quantityContainer}>
                        <TouchableOpacity style={styles.qtyButton} onPress={() => onUpdateQuantity && onUpdateQuantity(-1)}>
                            <IconSymbol name="minus" size={12} color="#999999" />
                        </TouchableOpacity>
                        <Text style={styles.qtyText}>{quantity}</Text>
                        <TouchableOpacity style={styles.qtyButton} onPress={() => onUpdateQuantity && onUpdateQuantity(1)}>
                            <IconSymbol name="plus" size={12} color="#000000" />
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        padding: 16,
        backgroundColor: '#FFFFFF',
        alignItems: 'center', // Checkbox is somewhat centered or slightly pushed up
        borderBottomWidth: 1,
        borderBottomColor: '#F5F5F5',
    },
    checkboxContainer: {
        marginRight: 12,
    },
    checkbox: {
        width: 18,
        height: 18,
        borderRadius: 9,
        borderWidth: 1.5,
        borderColor: '#CCCCCC',
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxSelected: {
        backgroundColor: '#FFCC00',
        borderColor: '#FFCC00',
    },
    checkIcon: {
        fontWeight: 'bold',
        marginTop: 1,
    },
    imageContainer: {
        width: 80,
        height: 80,
        borderRadius: 8,
        backgroundColor: '#F5F5F5',
        marginRight: 12,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    infoContainer: {
        flex: 1,
        justifyContent: 'space-between',
        height: 80, // match image height
    },
    title: {
        fontFamily: 'Outfit_600SemiBold',
        fontSize: 14,
        color: '#000000',
        lineHeight: 18,
    },
    variantBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F5F5F5',
        alignSelf: 'flex-start',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        marginTop: 4,
        marginBottom: 4,
    },
    variantText: {
        fontFamily: 'Outfit_400Regular',
        fontSize: 12,
        color: '#666666',
    },
    variantChevron: {
        marginLeft: 4,
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
    },
    price: {
        fontFamily: 'Outfit_600SemiBold',
        fontSize: 14,
        color: Colors.ohsome.red,
        marginRight: 6,
    },
    originalPrice: {
        fontFamily: 'Outfit_400Regular',
        fontSize: 12,
        color: '#999999',
        textDecorationLine: 'line-through',
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#EEEEEE',
        borderRadius: 4,
        height: 28,
    },
    qtyButton: {
        width: 28,
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    qtyText: {
        fontFamily: 'Outfit_600SemiBold',
        fontSize: 14,
        color: '#000000',
        width: 24,
        textAlign: 'center',
    }
});


import { CartBottomBar } from '@/components/ohsome/CartBottomBar';
import { CartHeader } from '@/components/ohsome/CartHeader';
import { CartItem } from '@/components/ohsome/CartItem';
import { ProductList2 } from '@/components/ohsome/ProductList2';
import { ServiceGuarantees } from '@/components/ohsome/ServiceGuarantees';
import { useCart } from '@/context/CartContext';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function CartScreen() {
    const {
        cartItems,
        toggleSelect,
        toggleSelectAll,
        subtotal,
        updateQuantity
    } = useCart();

    const isAllSelected = cartItems.length > 0 && cartItems.every(item => item.selected);

    return (
        <View style={styles.container}>
            <CartHeader />

            <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
                {/* Cart Items */}
                <View style={styles.cartList}>
                    {cartItems.map((item) => (
                        <CartItem
                            key={item.id}
                            id={item.id}
                            title={item.title}
                            variant={item.variant}
                            price={item.price as string}
                            originalPrice={item.originalPrice}
                            imageSource={item.imageSource}
                            quantity={item.quantity}
                            selected={item.selected}
                            onToggleSelect={() => toggleSelect(item.id)}
                            onUpdateQuantity={(delta) => updateQuantity(item.id, delta)}
                        />
                    ))}
                    {cartItems.length === 0 && (
                        <View style={styles.emptyCartContainer}>
                            <Text style={styles.emptyCartText}>Wow, your cart is empty.</Text>
                        </View>
                    )}
                </View>

                {/* Service Guarantees enclosed to give a distinct section look */}
                <View style={styles.guaranteesWrapper}>
                    <ServiceGuarantees />
                </View>

                {/* Recommendations */}
                <View style={styles.recommendationHeader}>
                    <Text style={styles.recommendationTitle}>You May Also Like</Text>
                </View>

                <ProductList2 />

                {/* Scroll Bottom padding */}
                <View style={{ height: 60 }} />
            </ScrollView>

            <View style={styles.bottomBarContainer}>
                <CartBottomBar
                    subtotal="Subtotal:"
                    totalAmount={`Rp${subtotal.toLocaleString('id-ID')}`}
                    selectedAll={isAllSelected}
                    onToggleSelectAll={() => toggleSelectAll(!isAllSelected)}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5', // Grey background matching image
    },
    scrollArea: {
        flex: 1,
    },
    cartList: {
        backgroundColor: '#FFFFFF',
        marginBottom: 12,
    },
    guaranteesWrapper: {
        backgroundColor: '#FFFFFF',
        paddingVertical: 12,
        marginBottom: 12,
    },
    recommendationHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 16,
    },
    recommendationTitle: {
        fontFamily: 'Outfit_700Bold',
        fontSize: 16,
        color: '#000000',
    },
    bottomBarContainer: {
        backgroundColor: '#FFFFFF',
    },
    emptyCartContainer: {
        paddingVertical: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyCartText: {
        fontFamily: 'Outfit_600SemiBold',
        fontSize: 14,
        color: '#999999',
    }
});

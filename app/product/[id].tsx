import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/ohsomeTheme';
import { useCart } from '@/context/CartContext';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ProductDetailScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { addToCart } = useCart();

    const [product, setProduct] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProductDetail = async () => {
            try {
                const response = await fetch(`https://fakestoreapi.com/products/${id}`);
                const data = await response.json();
                setProduct(data);
            } catch (error) {
                console.error("Error fetching product detail:", error);
            } finally {
                setIsLoading(false);
            }
        };

        if (id) {
            fetchProductDetail();
        }
    }, [id]);

    if (isLoading) {
        return (
            <View style={[styles.loadingContainer, { paddingTop: insets.top }]}>
                <ActivityIndicator size="large" color={Colors.ohsome.red} />
                <Text style={styles.loadingText}>Loading Product Details...</Text>
            </View>
        );
    }

    if (!product) {
        return (
            <View style={[styles.loadingContainer, { paddingTop: insets.top }]}>
                <Text style={styles.errorText}>Product not found.</Text>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Text style={styles.backButtonText}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ headerShown: false }} />

            <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollArea}>
                {/* 1:1 Image with Overlays */}
                <View style={styles.imageWrapper}>
                    <Image source={{ uri: product.image }} style={styles.image} contentFit="contain" />

                    {/* Top Floating Header */}
                    <View style={[styles.topOverlay, { top: Math.max(insets.top, 16) }]}>
                        <TouchableOpacity style={styles.overlayIcon} onPress={() => router.back()}>
                            <IconSymbol name="chevron.left" size={20} color="#FFFFFF" />
                        </TouchableOpacity>

                        <View style={styles.topRightIcons}>
                            <TouchableOpacity style={[styles.overlayIcon, { marginRight: 12 }]}>
                                <IconSymbol name="house" size={18} color="#FFFFFF" />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.overlayIcon}>
                                <IconSymbol name="magnifyingglass" size={18} color="#FFFFFF" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Image Counter (e.g. 1/8) */}
                    <View style={styles.imageCounter}>
                        <Text style={styles.imageCounterText}>1/8</Text>
                    </View>
                </View>

                {/* Content Section matching UI Clone */}
                <View style={styles.contentContainer}>
                    <Text style={styles.price}>Rp{Math.round(product.price * 15000).toLocaleString('id-ID')}</Text>
                    <Text style={styles.title}>{product.title}</Text>

                    <View style={styles.divider} />

                    {/* Characteristic Row */}
                    <TouchableOpacity style={styles.sectionRow}>
                        <View style={styles.sectionLeft}>
                            <Text style={styles.sectionTitle}>Characteristic</Text>
                            <Text style={styles.sectionSubtitle} numberOfLines={1}>{product.category}</Text>
                        </View>
                        <IconSymbol name="chevron.right" size={20} color="#333333" />
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    {/* Product Highlights Row */}
                    <TouchableOpacity style={styles.sectionRow}>
                        <View style={styles.sectionLeft}>
                            <Text style={styles.sectionTitle}>Product Highlights</Text>
                            <Text style={styles.sectionSubtitle} numberOfLines={1}>
                                {product.rating ? `Rating: ${product.rating.rate} / 5` : "Highly Recommended"}
                            </Text>
                        </View>
                        <IconSymbol name="chevron.right" size={20} color="#333333" />
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    {/* Safe Payment Guarantees */}
                    <View style={styles.guaranteeRow}>
                        <Text style={styles.guaranteeText}>Safe Payment</Text>
                        <Text style={styles.guaranteeText}>Free Shipping</Text>
                        <Text style={styles.guaranteeText}>Fast Delivery</Text>
                    </View>

                    <View style={styles.blockDivider} />

                    {/* Description Area */}
                    <View style={styles.descriptionSection}>
                        <Text style={styles.descriptionText}>{product.description}</Text>
                    </View>

                    {/* Padding so scrolling doesn't get hidden by bottom bar */}
                    <View style={{ height: 60 }} />
                </View>
            </ScrollView>

            {/* Sticky Bottom Action Bar */}
            <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 16) }]}>
                <View style={styles.actionButtons}>
                    <TouchableOpacity
                        style={styles.addToCartBtn}
                        onPress={() => {
                            addToCart({
                                id: product.id,
                                title: product.title,
                                variant: product.category,
                                price: `Rp${Math.round(product.price * 15000).toLocaleString('id-ID')}`,
                                imageSource: { uri: product.image }
                            });
                            Alert.alert("Success", "Added to Cart!");
                        }}
                    >
                        <Text style={styles.addToCartText}>Add To Cart</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.buyNowBtn}>
                        <Text style={styles.buyNowText}>Buy Now</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
    },
    loadingText: {
        marginTop: 16,
        fontFamily: 'Outfit_600SemiBold',
        color: '#666666',
    },
    errorText: {
        fontFamily: 'Outfit_600SemiBold',
        fontSize: 16,
        color: '#333333',
        marginBottom: 16,
    },
    backButton: {
        backgroundColor: '#FFCC00',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 8,
    },
    backButtonText: {
        fontFamily: 'Outfit_600SemiBold',
        color: '#000000',
    },
    scrollArea: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    imageWrapper: {
        width: '100%',
        aspectRatio: 1, // 1:1 format like IG/Square
        backgroundColor: '#FFFFFF',
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    topOverlay: {
        position: 'absolute',
        top: 16,
        left: 16,
        right: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        zIndex: 10,
    },
    topRightIcons: {
        flexDirection: 'row',
    },
    overlayIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Translucent circular backdrop
        justifyContent: 'center',
        alignItems: 'center',
    },
    imageCounter: {
        position: 'absolute',
        bottom: 16,
        right: 16,
        backgroundColor: 'rgba(0, 0, 0, 0.4)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    imageCounterText: {
        color: '#FFFFFF',
        fontFamily: 'Outfit_600SemiBold',
        fontSize: 12,
        letterSpacing: 1,
    },
    contentContainer: {
        backgroundColor: '#FFFFFF',
        paddingTop: 16,
    },
    price: {
        fontFamily: 'Outfit_700Bold',
        fontSize: 24,
        color: Colors.ohsome.red,
        paddingHorizontal: 16,
        marginBottom: 8,
    },
    title: {
        fontFamily: 'Outfit_400Regular',
        fontSize: 15,
        color: '#333333',
        paddingHorizontal: 16,
        lineHeight: 22,
        marginBottom: 16,
    },
    divider: {
        height: 1,
        backgroundColor: '#EEEEEE',
        marginHorizontal: 16,
    },
    blockDivider: {
        height: 8,
        backgroundColor: '#F5F5F5',
    },
    sectionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 16,
    },
    sectionLeft: {
        flex: 1,
        paddingRight: 16,
    },
    sectionTitle: {
        fontFamily: 'Outfit_700Bold',
        fontSize: 15,
        color: '#000000',
        marginBottom: 4,
    },
    sectionSubtitle: {
        fontFamily: 'Outfit_400Regular',
        fontSize: 14,
        color: '#777777',
    },
    guaranteeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 12,
        flexWrap: 'wrap',
    },
    guaranteeText: {
        fontFamily: 'Outfit_400Regular',
        fontSize: 12,
        color: '#777777',
    },
    descriptionSection: {
        padding: 16,
        backgroundColor: '#FFFFFF',
    },
    descriptionText: {
        fontFamily: 'Outfit_400Regular',
        fontSize: 15,
        color: '#333333',
        lineHeight: 24,
    },
    bottomBar: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingTop: 12,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#EEEEEE',
    },
    actionButtons: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 12,
    },
    addToCartBtn: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#333333',
        borderRadius: 24,
        paddingVertical: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
    },
    addToCartText: {
        fontFamily: 'Outfit_600SemiBold',
        fontSize: 14,
        color: '#333333',
    },
    buyNowBtn: {
        flex: 1,
        backgroundColor: '#FFCC00',
        borderRadius: 24,
        paddingVertical: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buyNowText: {
        fontFamily: 'Outfit_700Bold',
        fontSize: 14,
        color: '#000000',
    }
});

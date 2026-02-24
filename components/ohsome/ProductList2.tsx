import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/ohsomeTheme';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, TouchableOpacity, View } from 'react-native';

export function ProductList2() {
    const [products, setProducts] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [favorites, setFavorites] = useState<Record<number, boolean>>({});
    const router = useRouter();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // Fetching slightly different list for variety using sort
                const response = await fetch('https://fakestoreapi.com/products?sort=desc&limit=4');
                const data = await response.json();
                setProducts(data);
            } catch (error) {
                console.error("Error fetching products for grid:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const toggleFavorite = (id: number) => {
        setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
    };

    if (isLoading) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center', height: 200 }]}>
                <ActivityIndicator size="large" color={Colors.ohsome.red} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.gridContainer}>
                {products.map((product) => (
                    <View key={product.id} style={styles.card}>
                        <TouchableOpacity
                            onPress={() => router.push(`/product/${product.id}` as any)}
                        >
                            <View style={styles.imageContainer}>
                                <Image source={{ uri: product.image }} style={styles.image} contentFit="contain" />
                            </View>
                            <View style={styles.info}>
                                <ThemedText style={styles.name} numberOfLines={2}>{product.title}</ThemedText>
                                <ThemedText style={styles.price}>Rp{Math.round(product.price * 15000).toLocaleString('id-ID')}</ThemedText>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.favoriteButton}
                            onPress={() => toggleFavorite(product.id)}
                            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                        >
                            <IconSymbol
                                name={favorites[product.id] ? "heart.fill" : "heart"}
                                size={16}
                                color={favorites[product.id] ? Colors.ohsome.red : "#999999"}
                            />
                        </TouchableOpacity>
                    </View>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: 16,
        backgroundColor: '#F5F5F5', // Match background
        marginBottom: 12,
        borderRadius: 8,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 16,
        justifyContent: 'space-between',
    },
    card: {
        width: '48%', // 2 columns with spacing
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        paddingBottom: 12,
        marginBottom: 16,
        overflow: 'hidden',
    },
    imageContainer: {
        width: '100%',
        aspectRatio: 1, // Keep it square
        backgroundColor: '#FFFFFF', // Clean white background for contain fit
        marginBottom: 8,
        padding: 4, // Padding for containment 
    },
    favoriteButton: {
        position: 'absolute',
        top: 6,
        right: 6,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderRadius: 14,
        padding: 6,
        zIndex: 2, // Ensure it sits on top for touch detection
    },
    image: {
        width: '100%',
        height: '100%',
    },
    info: {
        paddingHorizontal: 8,
        gap: 4,
    },
    name: {
        fontSize: 12,
        color: '#333333',
        fontFamily: 'Outfit_400Regular'
    },
    price: {
        fontSize: 14,
        color: Colors.ohsome.red,
        fontFamily: 'Outfit_600SemiBold',
    },
});

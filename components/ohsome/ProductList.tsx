import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/ohsomeTheme';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

export function ProductList() {
    const [products, setProducts] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [favorites, setFavorites] = useState<Record<number, boolean>>({});
    const router = useRouter();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('https://fakestoreapi.com/products?limit=8');
                const data = await response.json();
                setProducts(data);
            } catch (error) {
                console.error("Error fetching products:", error);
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
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center', height: 180 }]}>
                <ActivityIndicator size="large" color={Colors.ohsome.red} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {products.map((product) => (
                    <View key={product.id} style={styles.card}>
                        <TouchableOpacity
                            onPress={() => router.push(`/product/${product.id}` as any)}
                        >
                            <View style={styles.imageContainer}>
                                <Image source={{ uri: product.image }} style={styles.image} contentFit="contain" />
                            </View>
                            <View style={styles.info}>
                                <ThemedText style={styles.name} numberOfLines={1}>{product.title}</ThemedText>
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
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: 16,
        backgroundColor: '#ffffffff',
        marginBottom: 12,
        borderRadius: 8,
    },
    header: {
        paddingHorizontal: 16,
        marginBottom: 12,
        alignItems: 'center',
    },
    title: {
        fontFamily: 'Outfit_700Bold',
        fontSize: 18,
        textAlign: 'center',
    },
    scrollContent: {
        paddingHorizontal: 16,
        gap: 12,
    },
    card: {
        width: 120,
    },
    imageContainer: {
        width: 120,
        height: 120,
        backgroundColor: '#F5F5F5',
        borderRadius: 8,
        overflow: 'hidden',
        borderWidth: 0.5,
        borderColor: '#eee',
        marginBottom: 8,
        padding: 4, // Add padding to image container for contain fit
    },
    favoriteButton: {
        position: 'absolute',
        top: 6,
        right: 6,
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        borderRadius: 14,
        padding: 6,
        zIndex: 2,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    info: {
        gap: 4,
    },
    name: {
        fontSize: 12,
        color: '#7D7C7B',
        fontFamily: 'Outfit_400Regular'
    },
    price: {
        fontSize: 14,
        color: Colors.ohsome.red,
        fontFamily: 'Outfit_600SemiBold',
    },
});

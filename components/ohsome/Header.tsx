
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/ohsomeTheme';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useRouter } from 'expo-router';

interface HeaderProps {
    variant?: 'transparent' | 'white';
    placeholder?: string;
    showBack?: boolean;
}

export function Header({ variant = 'transparent', placeholder = 'Topi', showBack = false }: HeaderProps) {
    const insets = useSafeAreaInsets();
    const isWhite = variant === 'white';
    const router = useRouter();

    const containerStyle: ViewStyle[] = [
        styles.container,
        { paddingTop: insets.top + (isWhite ? 12 : 8) },
        isWhite ? styles.containerWhite : styles.containerTransparent
    ];

    return (
        <View style={containerStyle}>
            <View style={styles.content}>
                {showBack ? (
                    <TouchableOpacity onPress={() => router.back()} hitSlop={10}>
                        <IconSymbol name="chevron.left" size={24} color={isWhite ? "#000" : "#FFF"} />
                    </TouchableOpacity>
                ) : (
                    <Image
                        style={styles.logo}
                        source={require('@/assets/images/ohsome/logo.svg')}
                        contentFit="contain"
                        tintColor={isWhite ? '#000000' : undefined}
                    />
                )}

                <View style={[styles.searchContainer, isWhite && styles.searchContainerWhite]}>
                    <IconSymbol name="magnifyingglass" size={20} color={isWhite ? "#000" : "#999"} />
                    <TextInput
                        style={[styles.searchInput, isWhite && styles.searchInputWhite]}
                        placeholder={placeholder}
                        placeholderTextColor={isWhite ? "#000" : "#999"}
                    />
                </View>

                <Image
                    source={require('@/assets/images/ohsome/bell.png')}
                    style={{ width: 24, height: 24 }}
                    contentFit="contain"
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingBottom: 8,
        paddingHorizontal: 12,
        width: '100%',
        zIndex: 10,
    },
    containerTransparent: {
        backgroundColor: 'transparent',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
    },
    containerWhite: {
        backgroundColor: '#FFFFFF',
        // White header often looks better relatively positioned so content naturally flows below it
        position: 'relative',
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    logo: {
        width: 70, // Adjust size
        height: 24,
    },
    searchContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.ohsome.searchBg,
        borderRadius: 20,
        paddingHorizontal: 12,
        height: 36,
        gap: 8,
    },
    searchContainerWhite: {
        backgroundColor: '#F5F5F5', // Lighter grey for white header
    },
    searchInput: {
        flex: 1,
        fontFamily: 'Outfit_400Regular',
        fontSize: 14,
        color: Colors.ohsome.textGray,
        paddingVertical: 0, // Fix alignment on Android
    },
    searchInputWhite: {
        color: '#000',
    },
    bellIcon: {
        // dynamic color set in component
    }
});

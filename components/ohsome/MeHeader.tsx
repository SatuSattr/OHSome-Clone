import { IconSymbol } from '@/components/ui/icon-symbol';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function MeHeader() {
    const insets = useSafeAreaInsets();

    return (
        <LinearGradient
            colors={['#FFD13B', '#FFE58F', '#FFFDE6']} // Approximate gradient from screenshot
            style={[styles.container, { paddingTop: insets.top + 16 }]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
        >
            {/* Top Right Icons */}
            <View style={styles.topRightIcons}>
                <Image
                    source={require('@/assets/images/ohsome/bell.png')}
                    style={{ width: 24, height: 24 }}
                    contentFit="contain"
                />
                <IconSymbol name="gear" size={24} color="#000000" style={styles.icon} />
            </View>

            {/* Profile Info Section */}
            <View style={styles.profileSection}>
                <View style={styles.avatarContainer}>
                    <Image
                        source={require('@/assets/images/icon.png')}
                        style={styles.avatarImage}
                        contentFit="cover"
                    />
                </View>

                <View style={styles.textContainer}>
                    <Text style={styles.titleText}>Log In/Sign Up</Text>
                    <Text style={styles.subtitleText}>Log in to unlock member coins</Text>
                </View>
            </View>

            {/* Bottom padding to account for the overlapping card */}
            <View style={{ height: 40 }} />
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingHorizontal: 16,
    },
    topRightIcons: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 16,
        marginBottom: 20,
    },
    icon: {
        fontWeight: '300', // Making them look slightly lighter like the screenshot
    },
    profileSection: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 4,
    },
    avatarContainer: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: '#FFD13B',
        borderWidth: 2,
        borderColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
        overflow: 'hidden',
    },
    avatarImage: {
        width: '100%',
        height: '100%',
    },
    avatarTextLine1: {
        fontFamily: 'Outfit_800ExtraBold',
        fontSize: 16,
        lineHeight: 16,
        color: '#000000',
    },
    avatarTextLine2: {
        fontFamily: 'Outfit_800ExtraBold',
        fontSize: 16,
        lineHeight: 16,
        color: '#000000',
    },
    textContainer: {
        flex: 1,
        justifyContent: 'center',
    },
    titleText: {
        fontFamily: 'Outfit_700Bold',
        fontSize: 18,
        color: '#000000',
        marginBottom: 4,
    },
    subtitleText: {
        fontFamily: 'Outfit_400Regular',
        fontSize: 12,
        color: '#333333',
    }
});

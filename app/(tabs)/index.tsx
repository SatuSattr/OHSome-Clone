
import { BannerCarousel } from '@/components/ohsome/BannerCarousel';
import { CategoryGrid } from '@/components/ohsome/CategoryGrid';
import { DynamicBanner } from '@/components/ohsome/DynamicBanner';
import { Header } from '@/components/ohsome/Header';
import { ProductList } from '@/components/ohsome/ProductList';
import { ProductList2 } from '@/components/ohsome/ProductList2';
import { PromoBanners } from '@/components/ohsome/PromoBanners';
import { ServiceGuarantees } from '@/components/ohsome/ServiceGuarantees';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/ohsomeTheme';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <Header />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <BannerCarousel />
        <ServiceGuarantees />
        <CategoryGrid />
        <PromoBanners />
        <ProductList />

        {/* Perlengkapan */}
        <View style={{ marginHorizontal: 16 }}>
          <DynamicBanner source={require('@/assets/images/ohsome/perlengkapan.png')} />
        </View>

        <ProductList2 />


        {/* Padding for tab bar */}
        <View style={{ height: 80 }} />
      </ScrollView>

      {/* Floating Open App Button (Optional based on HTML) */}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.ohsome.greyBg,
  },
  scrollContent: {
    backgroundColor: Colors.ohsome.greyBg,
    paddingBottom: 24,
  },
  footer: {
    marginTop: 8,
    backgroundColor: '#fff',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
  footerLink: {
    fontFamily: 'Outfit_400Regular',
    fontSize: 14,
  },
  copyright: {
    padding: 16,
    alignItems: 'center',
  },
  copyrightText: {
    fontSize: 12,
    color: '#999',
    fontFamily: 'Outfit_400Regular',
  },
});

import { CategoryContent } from '@/components/ohsome/CategoryContent';
import { CategorySidebar } from '@/components/ohsome/CategorySidebar';
import { Header } from '@/components/ohsome/Header';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CategoryScreen() {
    const [activeCategory, setActiveCategory] = useState(0);
    const insets = useSafeAreaInsets();

    return (
        <View style={styles.container}>
            <Header placeholder="Parfum" />

            <View style={[styles.contentWrapper, { paddingTop: insets.top + 60 }]}>
                <CategorySidebar
                    activeIndex={activeCategory}
                    onSelect={setActiveCategory}
                />

                <CategoryContent />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF', // Setting white instead of grey
    },
    contentWrapper: {
        flex: 1,
        flexDirection: 'row',
    }
});

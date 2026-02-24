import { Image } from 'expo-image';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#000000', // active text is dark
        tabBarInactiveTintColor: '#7b95b4', // inactive text is grayish-blue
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: Platform.select({
          ios: {
            position: 'absolute',
            borderTopWidth: 0,
            elevation: 0,
            backgroundColor: '#ffffff',
            paddingBottom: 2,
          },
          default: {
            borderTopWidth: 0,
            elevation: 0,
            backgroundColor: '#ffffff',
            paddingBottom: 2,
            height: 60,
          },
        }),
        tabBarLabelStyle: {
          fontFamily: 'Outfit_400Regular',
          fontSize: 12,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <Image
              source={
                focused
                  ? require('@/assets/images/ohsome/tabs/active/home.png')
                  : require('@/assets/images/ohsome/tabs/inactive/home.png')
              }
              style={{ width: 28, height: 28, marginTop: 4 }}
              contentFit="contain"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="category"
        options={{
          title: 'Category',
          tabBarIcon: ({ focused }) => (
            <Image
              source={
                focused
                  ? require('@/assets/images/ohsome/tabs/active/category.png')
                  : require('@/assets/images/ohsome/tabs/inactive/category.png')
              }
              style={{ width: 28, height: 28, marginTop: 4 }}
              contentFit="contain"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Cart',
          tabBarIcon: ({ focused }) => (
            <Image
              source={
                focused
                  ? require('@/assets/images/ohsome/tabs/active/cart.png')
                  : require('@/assets/images/ohsome/tabs/inactive/cart.png')
              }
              style={{ width: 28, height: 28, marginTop: 4 }}
              contentFit="contain"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="me"
        options={{
          title: 'Me',
          tabBarIcon: ({ focused }) => (
            <Image
              source={
                focused
                  ? require('@/assets/images/ohsome/tabs/active/me.png')
                  : require('@/assets/images/ohsome/tabs/inactive/me.png')
              }
              style={{ width: 28, height: 28, marginTop: 4 }}
              contentFit="contain"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}

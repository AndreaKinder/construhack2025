import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, View } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: Platform.select({
          ios: {
            position: 'absolute',
            height: 100,
            paddingTop: 10,
            paddingBottom: 30,
          },
          default: {
            height: 90,
            paddingTop: 10,
            paddingBottom: 10,
          },
        }),
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginBottom: 5,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Area Personal',
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: focused ? (colorScheme === 'dark' ? '#2f363d' : '#e6f2ed') : 'transparent',
              borderRadius: 5,
              paddingVertical: 0,
              paddingHorizontal: 5,
              minWidth: 160,
              marginBottom: 0,
            }}>
              <IconSymbol size={28} name="house.fill" color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="comunity"
        options={{
          title: 'Area Comunitaria',
          tabBarIcon: ({ color, focused }) => (
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: focused ? (colorScheme === 'dark' ? '#2f363d' : '#e6f2ed') : 'transparent',
              borderRadius: 5,
              paddingVertical: 0,
              paddingHorizontal: 5,
              minWidth: 160,
              marginBottom: 0,
            }}>
              <IconSymbol size={28} name="people.fill" color={color} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

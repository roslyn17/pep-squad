import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { Platform, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useLayout } from '@/lib/layout';

import { colors, fonts } from '@/theme';

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const { wide } = useLayout();
  const { width } = useWindowDimensions();
  // In a browser the default tab bar is too short for the icon and its label, so the web
  // version sets its own height (plus room for the iPhone's home indicator when it's saved
  // to the home screen). On wide screens the tabs move to the top, like a website menu.
  // The iPhone app keeps the default.
  const webTabBar = wide
    ? {
        height: 64,
        borderTopWidth: 0,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        // The two tabs sit together in the middle (about 160px each) instead of spreading out.
        paddingHorizontal: Math.max(0, (width - 2 * 160) / 2),
      }
    : Platform.OS === 'web'
      ? { height: 62 + insets.bottom, paddingBottom: insets.bottom }
      : {};
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          ...webTabBar,
        },
        tabBarLabelStyle: { fontFamily: fonts.bodyMedium, fontSize: wide ? 15 : 12 },
        ...(wide && {
          tabBarPosition: 'top' as const,
          tabBarLabelPosition: 'beside-icon' as const,
        }),
        sceneStyle: { backgroundColor: colors.background },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Squad',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'people' : 'people-outline'} size={26} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: 'Saved',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'bookmark' : 'bookmark-outline'} size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

import Feather from '@expo/vector-icons/Feather';
import { Tabs } from 'expo-router';

import { colors } from '@/theme/tokens';

export const unstable_settings = { anchor: 'reading' };

export default function TabsLayout() {
  return (
    <Tabs
      backBehavior="initialRoute"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.secondaryText,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
      }}
    >
      <Tabs.Screen
        name="reading"
        options={{
          title: 'Home',
          tabBarAccessibilityLabel: 'Home',
          tabBarIcon: ({ focused, size }) => (
            <Feather name="home" color={focused ? colors.primary : colors.secondaryText} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="favourites"
        options={{
          title: 'Favourites',
          tabBarAccessibilityLabel: 'Favourites',
          tabBarIcon: ({ focused, size }) => (
            <Feather name="heart" color={focused ? colors.primary : colors.secondaryText} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}

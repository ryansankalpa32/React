import Feather from '@expo/vector-icons/Feather';
import { Tabs, useRouter } from 'expo-router';
import { useEffect } from 'react';

import { bookDetailsHref } from '@/features/books/bookRoutes';
import { takePendingBook } from '@/features/books/pendingBook';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { usePalette } from '@/theme/usePalette';

export const unstable_settings = { anchor: 'reading' };

export default function TabsLayout() {
  const colors = usePalette();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pendingId = useAppSelector((state) => state.pendingBook.id);
  const signedIn = useAppSelector((state) => state.auth.status === 'signedIn');

  useEffect(() => {
    if (!signedIn || !pendingId) return;
    const id = dispatch(takePendingBook());
    if (id) router.push(bookDetailsHref(id));
  }, [dispatch, pendingId, router, signedIn]);

  return (
    <Tabs
      backBehavior="initialRoute"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.secondaryText,
        tabBarStyle: { minHeight: 56, backgroundColor: colors.surface, borderTopColor: colors.border },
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

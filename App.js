import React, { useEffect } from 'react';
import { Text, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Notifications from 'expo-notifications';

import HomeScreen from './src/screens/HomeScreen';
import AlbumDetailScreen from './src/screens/AlbumDetailScreen';
import WebPlayerScreen from './src/screens/WebPlayerScreen';
import DownloadsScreen from './src/screens/DownloadsScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import { requestAllPermissions, scheduleDailyNotification } from './src/services/notifService';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, cardStyle: { backgroundColor: '#0a0a0f' } }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="AlbumDetail" component={AlbumDetailScreen} />
      <Stack.Screen name="WebPlayer" component={WebPlayerScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
    </Stack.Navigator>
  );
}

function DownloadsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, cardStyle: { backgroundColor: '#0a0a0f' } }}>
      <Stack.Screen name="DownloadsList" component={DownloadsScreen} />
    </Stack.Navigator>
  );
}

const NAV_THEME = {
  dark: true,
  colors: {
    primary: '#ff6b00',
    background: '#0a0a0f',
    card: '#12071a',
    text: '#ffffff',
    border: 'rgba(255,107,0,0.2)',
    notification: '#ff3c6e',
  },
};

export default function App() {
  useEffect(() => {
    (async () => {
      const perms = await requestAllPermissions();
      if (perms.notifications) await scheduleDailyNotification();
    })();

    const sub = Notifications.addNotificationReceivedListener((n) => {
      console.log('📬 Notificação recebida:', n.request.content.title);
    });
    return () => sub.remove();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0f" />
      <NavigationContainer theme={NAV_THEME}>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarStyle: {
              backgroundColor: '#12071a',
              borderTopColor: 'rgba(255,107,0,0.2)',
              borderTopWidth: 1,
              paddingBottom: 8,
              paddingTop: 6,
              height: 66,
            },
            tabBarActiveTintColor: '#ff6b00',
            tabBarInactiveTintColor: '#444',
            tabBarLabelStyle: { fontSize: 10, letterSpacing: 0.5, marginTop: 0 },
            tabBarIcon: ({ focused }) => {
              const icons = {
                HomeTab: '🎵',
                DownloadsTab: '⬇️',
              };
              return (
                <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.5 }}>
                  {icons[route.name]}
                </Text>
              );
            },
          })}
        >
          <Tab.Screen name="HomeTab" component={HomeStack} options={{ tabBarLabel: 'Músicas' }} />
          <Tab.Screen name="DownloadsTab" component={DownloadsStack} options={{ tabBarLabel: 'Downloads' }} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

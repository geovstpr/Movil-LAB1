import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeStackNavigator from './HomeStackNavigator';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import DrawerMenuButton from '../components/DrawerMenuButton';
import type { TabParamList } from './types';

const Tab = createBottomTabNavigator<TabParamList>();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#4B6BFB',
        tabBarInactiveTintColor: 'gray',
        tabBarIcon: ({ color, size }) => {
          const icons: Record<keyof TabParamList, keyof typeof Ionicons.glyphMap> = {
            HomeTab: 'home-outline',
            ProfileTab: 'person-outline',
            SettingsTab: 'settings-outline',
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeStackNavigator} options={{ title: 'Inicio' }} />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          headerShown: true,
          title: 'Perfil',
          headerStyle: { backgroundColor: '#4B6BFB' },
          headerTintColor: '#fff',
          headerLeft: () => <DrawerMenuButton />,
        }}
      />
      <Tab.Screen
        name="SettingsTab"
        component={SettingsScreen}
        options={{
          headerShown: true,
          title: 'Ajustes',
          headerStyle: { backgroundColor: '#4B6BFB' },
          headerTintColor: '#fff',
          headerLeft: () => <DrawerMenuButton />,
        }}
      />
    </Tab.Navigator>
  );
}
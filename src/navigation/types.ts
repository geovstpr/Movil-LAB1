import { NavigatorScreenParams } from '@react-navigation/native';

// Stack interno (dentro del Tab "HomeTab")
export type HomeStackParamList = {
  HomeList: undefined;
  Detail: { id: string; title: string };
};

// Tabs (dentro de la screen "MainTabs" del Drawer)
export type TabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  ProfileTab: undefined;
  SettingsTab: undefined;
};

// Drawer (raíz)
export type DrawerParamList = {
  MainTabs: NavigatorScreenParams<TabParamList>;
  About: undefined;
};
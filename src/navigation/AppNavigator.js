import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import RingkasanScreen from '../screens/RingkasanScreen';
import PertemuanScreen from '../screens/PertemuanScreen';
import JadwalScreen from '../screens/JadwalScreen';
import { colors } from '../data/theme';

const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  Ringkasan: '📋',
  Pertemuan: '📖',
  Jadwal: '📅',
};

function TabIcon({ name, focused }) {
  return (
    <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
      <Text style={{ fontSize: 20 }}>{TAB_ICONS[name]}</Text>
    </View>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarActiveTintColor: colors.primaryPale,
          tabBarInactiveTintColor: colors.textDim,
          tabBarLabelStyle: styles.tabLabel,
          tabBarIcon: ({ focused }) => (
            <TabIcon name={route.name} focused={focused} />
          ),
        })}
      >
        <Tab.Screen
          name="Ringkasan"
          component={RingkasanScreen}
          options={{ title: 'Ringkasan' }}
        />
        <Tab.Screen
          name="Pertemuan"
          component={PertemuanScreen}
          options={{ title: 'Pertemuan' }}
        />
        <Tab.Screen
          name="Jadwal"
          component={JadwalScreen}
          options={{ title: 'Jadwal' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.bgCard,
    borderTopColor: colors.border,
    borderTopWidth: 1,
    height: 70,
    paddingBottom: 8,
    paddingTop: 4,
  },
  tabLabel: { fontSize: 11, fontWeight: '600' },
  iconWrap: {
    width: 44, height: 32,
    alignItems: 'center', justifyContent: 'center',
    borderRadius: 10,
  },
  iconWrapActive: { backgroundColor: colors.primary + '30' },
});

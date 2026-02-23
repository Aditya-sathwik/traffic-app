import React from 'react';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import ESPDetailScreen from '../screens/ESPDetailScreen';
import {COLORS} from '../constants/theme';

const Tab = createMaterialTopTabNavigator();

const JunctionTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarScrollEnabled: true,
        tabBarActiveTintColor: COLORS.white,
        tabBarInactiveTintColor: COLORS.slate700,
        tabBarIndicatorStyle: {
          height: '100%',
          backgroundColor: COLORS.primary,
          borderRadius: 25,
        },
        tabBarItemStyle: {
          width: 100,
          marginHorizontal: 4,
          minHeight: 40,
        },
        tabBarStyle: {
          backgroundColor: 'transparent',
          elevation: 0,
          shadowOpacity: 0,
          paddingHorizontal: 12,
        },
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: '600',
          textTransform: 'none',
        },
        tabBarContentContainerStyle: {
          alignItems: 'center',
        },
      }}>
      <Tab.Screen name="ESP 1" component={ESPDetailScreen} initialParams={{id: 1}} />
      <Tab.Screen name="ESP 2" component={ESPDetailScreen} initialParams={{id: 2}} />
      <Tab.Screen name="ESP 3" component={ESPDetailScreen} initialParams={{id: 3}} />
      <Tab.Screen name="ESP 4" component={ESPDetailScreen} initialParams={{id: 4}} />
    </Tab.Navigator>
  );
};

export default JunctionTabs;

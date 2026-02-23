import React, {Suspense, lazy} from 'react';
import {View, ActivityIndicator} from 'react-native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {COLORS} from '../constants/theme';

const HomeScreen = lazy(() => import('../screens/HomeScreen'));
const JunctionDetailScreen = lazy(() => import('../screens/JunctionDetailScreen'));
const SignalContentScreen = lazy(() => import('../screens/SignalContentScreen'));
const AmbulanceScreen = lazy(() => import('../screens/AmbulanceScreen'));

const Stack = createNativeStackNavigator();

const Loading = () => (
  <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
    <ActivityIndicator size="large" color={COLORS.primary} />
  </View>
);

const RootNavigator = () => {
  return (
    <Suspense fallback={<Loading />}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="JunctionDetail" component={JunctionDetailScreen} />
        <Stack.Screen name="SignalContent" component={SignalContentScreen} />
        <Stack.Screen name="Ambulance" component={AmbulanceScreen} />
      </Stack.Navigator>
    </Suspense>
  );
};

export default RootNavigator;

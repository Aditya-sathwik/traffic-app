import React, {useCallback} from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import SignalCard from '../components/SignalCard';
import {COLORS} from '../constants/theme';

const ESPDetailScreen = ({navigation}) => {
  const handleSignalPress = useCallback((type) => {
    if (type === 'emergency') {
      navigation.navigate('Ambulance');
    } else {
      navigation.navigate('SignalContent', {type});
    }
  }, [navigation]);

  const handleRedPress = useCallback(() => handleSignalPress('red'), [handleSignalPress]);
  const handleAmberPress = useCallback(() => handleSignalPress('amber'), [handleSignalPress]);
  const handleGreenPress = useCallback(() => handleSignalPress('green'), [handleSignalPress]);
  const handlePedestrianPress = useCallback(() => handleSignalPress('pedestrian'), [handleSignalPress]);
  const handleEmergencyPress = useCallback(() => handleSignalPress('emergency'), [handleSignalPress]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.sectionTitle}>SIGNAL CONTROLS</Text>
      <View style={styles.grid}>
        <SignalCard
          type="red"
          title="Red Signal"
          description="Halts all oncoming traffic flow"
          onPress={handleRedPress}
        />
        <SignalCard
          type="amber"
          title="Amber Signal"
          description="Caution: transition state"
          onPress={handleAmberPress}
        />
      </View>
      <View style={styles.grid}>
        <SignalCard
          type="green"
          title="Green Signal"
          description="Currently allowing traffic flow"
          isActive={true}
          onPress={handleGreenPress}
        />
        <SignalCard
          type="pedestrian"
          title="Pedestrian"
          description="Pedestrian crossing sequence"
          onPress={handlePedestrianPress}
        />
      </View>
      <SignalCard
        type="emergency"
        title="Emergency / Ambulance"
        description="Instantly clear all lanes for emergency vehicle access"
        onPress={handleEmergencyPress}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 32,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.slate500,
    letterSpacing: 2,
    marginBottom: 16,
    marginLeft: 8,
  },
  grid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
});

export default ESPDetailScreen;

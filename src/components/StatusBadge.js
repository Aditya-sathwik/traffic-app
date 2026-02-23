import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {COLORS} from '../constants/theme';

const StatusBadge = React.memo(({status}) => {
  const isOnline = status === 'online';
  return (
    <View style={styles.container}>
      <View
        style={[
          styles.dot,
          {backgroundColor: isOnline ? COLORS.primary : COLORS.red500},
        ]}
      />
      <Text
        style={[
          styles.text,
          {color: isOnline ? COLORS.primary : COLORS.red500},
        ]}>
        {isOnline ? 'ONLINE' : 'OFFLINE'}
      </Text>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  text: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
});

export default StatusBadge;

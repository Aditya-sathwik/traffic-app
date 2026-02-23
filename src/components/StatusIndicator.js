import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {COLORS} from '../constants/theme';

const StatusIndicator = React.memo(({message}) => {
  return (
    <View style={styles.container}>
      <View style={styles.dotContainer}>
        <View style={styles.ping} />
        <View style={styles.dot} />
      </View>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(51, 199, 88, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(51, 199, 88, 0.2)',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  dotContainer: {
    width: 12,
    height: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },
  ping: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
    opacity: 0.75,
  },
  text: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.primary,
  },
});

export default StatusIndicator;

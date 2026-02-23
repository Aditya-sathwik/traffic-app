import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {COLORS} from '../constants/theme';
import StatusBadge from './StatusBadge';

const JunctionCard = React.memo(({junction, onPress}) => {
  const isOffline = junction.status === 'offline';

  return (
    <TouchableOpacity
      onPress={() => onPress(junction)}
      activeOpacity={0.7}
      style={[
        styles.container,
        isOffline && styles.offlineOpacity,
      ]}>
      <View style={styles.content}>
        <View style={styles.imageContainer}>
          {junction.image ? (
            <Image
              source={{uri: junction.image}}
              style={[styles.image, isOffline && styles.grayscale]}
            />
          ) : (
            <View style={styles.placeholderImage}>
              <Icon name="traffic" size={32} color={COLORS.primary} />
            </View>
          )}
          <View style={styles.imageOverlay} />
        </View>
        <View style={styles.info}>
          <Text style={styles.name}>{junction.name}</Text>
          <View style={styles.statusRow}>
            <StatusBadge status={junction.status} />
            <Text style={styles.dot}>•</Text>
            <Text style={styles.espCount}>{junction.espCount} ESP Devices</Text>
          </View>
        </View>
      </View>
      <View style={styles.rightAction}>
        {isOffline && (
          <Text style={styles.needsAttention}>NEEDS ATTENTION</Text>
        )}
        <Icon
          name="chevron-right"
          size={24}
          color={isOffline ? COLORS.slate400 : COLORS.primary}
        />
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.slate200,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  offlineOpacity: {
    opacity: 0.8,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  imageContainer: {
    width: 64,
    height: 64,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: COLORS.slate200,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(51, 199, 88, 0.1)',
  },
  grayscale: {
    // Note: Grayscale filter is not directly available in React Native Image
    // for Android without external libs. We'll use a semi-transparent overlay instead.
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(51, 199, 88, 0.1)',
  },
  info: {
    marginLeft: 16,
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.slate900,
    marginBottom: 4,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    marginHorizontal: 8,
    color: COLORS.slate400,
  },
  espCount: {
    fontSize: 14,
    color: COLORS.slate500,
  },
  rightAction: {
    alignItems: 'flex-end',
  },
  needsAttention: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.red500,
    marginBottom: 4,
  },
});

export default JunctionCard;

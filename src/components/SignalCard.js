import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {COLORS} from '../constants/theme';

const SignalCard = React.memo(({type, title, description, isActive, onPress}) => {
  const getIcon = () => {
    switch (type) {
      case 'red': return 'back-hand';
      case 'amber': return 'warning';
      case 'green': return 'arrow-upward';
      case 'pedestrian': return 'directions-walk';
      case 'emergency': return 'emergency';
      default: return 'traffic';
    }
  };

  const getColors = () => {
    switch (type) {
      case 'red': return {bg: 'rgba(239, 68, 68, 0.2)', text: COLORS.red500};
      case 'amber': return {bg: 'rgba(245, 158, 11, 0.2)', text: COLORS.amber500};
      case 'green': return {bg: COLORS.primary, text: COLORS.white};
      case 'pedestrian': return {bg: 'rgba(59, 130, 246, 0.2)', text: COLORS.blue500};
      case 'emergency': return {bg: COLORS.red500, text: COLORS.white};
      default: return {bg: COLORS.slate200, text: COLORS.slate900};
    }
  };

  const colors = getColors();

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.container,
        isActive && styles.activeContainer,
        type === 'emergency' && styles.emergencyContainer,
      ]}>
      <View style={styles.header}>
        <View style={[styles.iconContainer, {backgroundColor: colors.bg}]}>
          <Icon name={getIcon()} size={32} color={colors.text} />
        </View>
        <View style={[styles.badge, {backgroundColor: colors.text}]}>
          <Text style={styles.badgeText}>
            {type === 'green' && isActive ? 'ACTIVE' : title.split(' ')[0].toUpperCase()}
          </Text>
        </View>
      </View>
      <View style={styles.footer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.slate200,
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'transparent',
    flex: 1,
    marginHorizontal: 8,
  },
  activeContainer: {
    backgroundColor: 'rgba(51, 199, 88, 0.2)',
    borderColor: COLORS.primary,
    borderWidth: 2,
    elevation: 4,
    shadowColor: COLORS.primary,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  emergencyContainer: {
    borderStyle: 'dashed',
    borderColor: 'rgba(239, 68, 68, 0.3)',
    backgroundColor: COLORS.slate200,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  iconContainer: {
    padding: 12,
    borderRadius: 8,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '700',
  },
  footer: {
    marginTop: 'auto',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.slate900,
  },
  description: {
    fontSize: 14,
    color: COLORS.slate500,
    marginTop: 4,
  },
});

export default SignalCard;

import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {COLORS} from '../constants/theme';
import StatusBadge from './StatusBadge';

const Header = React.memo(({title, status, onBack, onSettings, showBack = true}) => {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.container, {paddingTop: insets.top + 8}]}>
      <View style={styles.leftContainer}>
        {showBack && (
          <TouchableOpacity onPress={onBack} style={styles.iconButton}>
            <Icon name="arrow-back" size={24} color={COLORS.slate900} />
          </TouchableOpacity>
        )}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{title}</Text>
          {status && <StatusBadge status={status} />}
        </View>
      </View>
      {onSettings && (
        <TouchableOpacity onPress={onSettings} style={[styles.iconButton, styles.settingsButton]}>
          <Icon name="settings" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: 'rgba(246, 248, 246, 0.8)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(51, 199, 88, 0.1)',
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconButton: {
    padding: 8,
    borderRadius: 20,
  },
  titleContainer: {
    marginLeft: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.slate900,
  },
  settingsButton: {
    backgroundColor: 'rgba(51, 199, 88, 0.1)',
  },
});

export default Header;

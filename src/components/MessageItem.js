import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {COLORS} from '../constants/theme';

const MessageItem = React.memo(({item, isSelected, onPress}) => {
  return (
    <TouchableOpacity
      onPress={() => onPress(item)}
      activeOpacity={0.7}
      style={[
        styles.container,
        isSelected && styles.selectedContainer,
      ]}>
      <View style={styles.leftContent}>
        <View style={styles.iconContainer}>
          <Icon name="chat" size={20} color={COLORS.red500} />
        </View>
        <View style={styles.info}>
          <Text style={[styles.title, isSelected && styles.selectedText]}>
            {item.title}
          </Text>
          <Text style={styles.subtitle}>{item.subtitle}</Text>
        </View>
      </View>
      <Icon
        name={isSelected ? 'check-circle' : 'radio-button-unchecked'}
        size={24}
        color={isSelected ? COLORS.primary : COLORS.slate400}
      />
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.slate200,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: COLORS.slate200,
  },
  selectedContainer: {
    backgroundColor: 'rgba(51, 199, 88, 0.05)',
    borderColor: 'rgba(51, 199, 88, 0.4)',
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    marginLeft: 16,
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.slate900,
  },
  selectedText: {
    color: COLORS.primary,
  },
  subtitle: {
    fontSize: 12,
    color: COLORS.slate500,
    marginTop: 2,
  },
});

export default MessageItem;

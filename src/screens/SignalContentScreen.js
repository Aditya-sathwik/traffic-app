import React, {useCallback, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {COLORS, MOCK_MESSAGES} from '../constants/theme';
import Header from '../components/Header';
import MessageItem from '../components/MessageItem';
import StatusIndicator from '../components/StatusIndicator';

const SignalContentScreen = ({route, navigation}) => {
  const insets = useSafeAreaInsets();
  const {type} = route.params;
  const [selectedId, setSelectedId] = useState('1');

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleSelect = useCallback((item) => {
    setSelectedId(item.id);
  }, []);

  const renderMessage = useCallback(
    ({item}) => (
      <MessageItem
        item={item}
        isSelected={item.id === selectedId}
        onPress={handleSelect}
      />
    ),
    [selectedId, handleSelect],
  );

  const handleApply = useCallback(() => {
    // Apply logic
  }, []);

  const keyExtractor = useCallback((item) => item.id, []);

  return (
    <View style={styles.container}>
      <Header
        title={`${type.charAt(0).toUpperCase() + type.slice(1)} Signal - Select Message`}
        onBack={handleBack}
      />
      <View style={styles.content}>
        <StatusIndicator message="System Online: ESP-32 connected" />

        <Text style={styles.sectionTitle}>ACTIVE SELECTION</Text>
        <View style={styles.activeCard}>
          <View style={styles.activeHeader}>
            <View>
              <Text style={styles.activeTitle}>Stop</Text>
              <Text style={styles.activeSubtitle}>Fixed high-intensity red display</Text>
            </View>
            <Icon name="check-circle" size={32} color={COLORS.primary} />
          </View>
          <View style={[styles.preview, {backgroundColor: COLORS.red500}]}>
            <Text style={styles.previewText}>STOP</Text>
            <View style={styles.previewPattern} />
          </View>
          <View style={styles.activeBadge}>
            <Text style={styles.activeBadgeText}>CURRENTLY ACTIVE</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>OTHER MESSAGES</Text>
        <FlatList
          data={MOCK_MESSAGES.filter(m => m.id !== selectedId)}
          renderItem={renderMessage}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.listContent}
        />
      </View>

      <View style={[styles.footer, {paddingBottom: insets.bottom + 16}]}>
        <TouchableOpacity style={styles.applyButton} activeOpacity={0.8} onPress={handleApply}>
          <Icon name="file-upload" size={24} color={COLORS.backgroundDark} />
          <Text style={styles.applyButtonText}>APPLY TO ESP</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundLight,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.slate500,
    letterSpacing: 2,
    marginVertical: 16,
  },
  activeCard: {
    backgroundColor: 'rgba(51, 199, 88, 0.1)',
    borderRadius: 20,
    padding: 20,
    borderWidth: 2,
    borderColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  activeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  activeTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.slate900,
  },
  activeSubtitle: {
    fontSize: 14,
    color: COLORS.slate500,
  },
  preview: {
    height: 120,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  previewText: {
    fontSize: 40,
    fontWeight: '900',
    color: COLORS.white,
    letterSpacing: -2,
  },
  previewPattern: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.1,
  },
  activeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginTop: 12,
  },
  activeBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.backgroundDark,
  },
  listContent: {
    paddingBottom: 100,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.slate200,
    backgroundColor: COLORS.backgroundLight,
  },
  applyButton: {
    backgroundColor: COLORS.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    shadowColor: COLORS.primary,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  applyButtonText: {
    marginLeft: 8,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.backgroundDark,
  },
});

export default SignalContentScreen;

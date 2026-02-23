import React, {useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {COLORS, MOCK_JUNCTIONS} from '../constants/theme';
import Header from '../components/Header';
import JunctionCard from '../components/JunctionCard';

const HomeScreen = ({navigation}) => {
  const insets = useSafeAreaInsets();
  const handleJunctionPress = useCallback(
    (junction) => {
      navigation.navigate('JunctionDetail', {junction});
    },
    [navigation],
  );

  const renderJunction = useCallback(
    ({item}) => (
      <JunctionCard junction={item} onPress={handleJunctionPress} />
    ),
    [handleJunctionPress],
  );

  const keyExtractor = useCallback((item) => item.id, []);
  const handleSettingsPress = useCallback(() => {
    // Navigate to settings or open settings modal
  }, []);

  const renderHeader = useCallback(() => (
    <View style={styles.statsGrid}>
      <View style={styles.statCard}>
        <Text style={styles.statLabel}>TOTAL ACTIVE</Text>
        <Text style={styles.statValue}>12</Text>
      </View>
      <View style={styles.statCard}>
        <Text style={styles.statLabel}>ALERTS</Text>
        <Text style={[styles.statValue, {color: COLORS.amber500}]}>2</Text>
      </View>
    </View>
  ), []);

  const renderFooter = useCallback(() => (
    <TouchableOpacity style={styles.addButton} activeOpacity={0.7}>
      <Icon name="add-circle" size={24} color={COLORS.slate500} />
      <Text style={styles.addButtonText}>Add New Junction</Text>
    </TouchableOpacity>
  ), []);

  return (
    <View style={styles.container}>
      <Header title="Junction Overview" showBack={false} onSettings={handleSettingsPress} />
      <FlatList
        data={MOCK_JUNCTIONS}
        renderItem={renderJunction}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
      />
      <View style={[styles.bottomNav, {paddingBottom: insets.bottom + 8, height: 64 + insets.bottom}]}>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="home" size={24} color={COLORS.primary} />
          <Text style={[styles.navText, {color: COLORS.primary}]}>HOME</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="analytics" size={24} color={COLORS.slate500} />
          <Text style={styles.navText}>LOGS</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="settings" size={24} color={COLORS.slate500} />
          <Text style={styles.navText}>SETTINGS</Text>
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
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(226, 232, 240, 0.5)',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.slate200,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.slate500,
    letterSpacing: 1,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.primary,
  },
  addButton: {
    width: '100%',
    paddingVertical: 16,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: COLORS.slate200,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  addButtonText: {
    marginLeft: 8,
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.slate500,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.slate200,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 4,
    color: COLORS.slate500,
    letterSpacing: 1,
  },
});

export default HomeScreen;

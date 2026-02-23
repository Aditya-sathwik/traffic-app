import React, {useCallback, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {COLORS} from '../constants/theme';

const AmbulanceScreen = ({navigation}) => {
  const insets = useSafeAreaInsets();
  const [seconds, setSeconds] = useState(85); // 01:25

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndMode = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={[styles.topStatus, {paddingTop: insets.top + 16}]}>
        <View style={styles.statusLeft}>
          <View style={styles.pulseDot} />
          <Text style={styles.statusText}>SYSTEM ACTIVE • UNIT 402</Text>
        </View>
        <View style={styles.statusRight}>
          <Icon name="wifi" size={16} color={COLORS.slate400} />
          <Icon name="battery-full" size={16} color={COLORS.slate400} />
          <Text style={styles.timeText}>14:28</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.alertHeader}>
          <View style={styles.emergencyIconContainer}>
            <Icon name="emergency" size={48} color={COLORS.white} />
          </View>
          <Text style={styles.alertTitle}>EMERGENCY MODE ACTIVATED</Text>
          <Text style={styles.alertSubtitle}>PRIORITY 1 DISPATCH • CLEARING TRAFFIC ROUTES</Text>
        </View>

        <View style={styles.timerCard}>
          <Text style={styles.timerLabel}>ACTIVE DURATION</Text>
          <View style={styles.timerValueContainer}>
            <Text style={styles.timerValue}>{formatTime(seconds)}</Text>
            <Text style={styles.timerUnit}>s</Text>
          </View>
          <View style={styles.timerProgress}>
            <View style={styles.progressActive} />
            <View style={styles.progressInactive} />
            <View style={styles.progressInactive} />
          </View>
        </View>

        <View style={styles.actionGrid}>
          <TouchableOpacity style={[styles.actionButton, styles.actionActive]}>
            <Icon name="volume-up" size={32} color={COLORS.red500} />
            <Text style={styles.actionLabel}>SIREN ON</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="traffic" size={32} color={COLORS.primary} />
            <Text style={styles.actionLabel}>OPTICOM</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="call" size={32} color={COLORS.white} />
            <Text style={styles.actionLabel}>DISPATCH</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="map" size={32} color={COLORS.white} />
            <Text style={styles.actionLabel}>REROUTE</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.mapSnippet}>
          <View style={styles.mapOverlay}>
            <View style={styles.destinationInfo}>
              <Text style={styles.destLabel}>DESTINATION</Text>
              <Text style={styles.destName}>St. Mary's General Hospital</Text>
            </View>
          <Text style={styles.distanceText}>0.4 <Text style={styles.unitText}>mi</Text></Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.footer, {paddingBottom: insets.bottom + 24}]}>
        <TouchableOpacity
          style={styles.endButton}
          activeOpacity={0.8}
          onPress={handleEndMode}>
          <Icon name="cancel" size={24} color={COLORS.backgroundDark} />
          <Text style={styles.endButtonText}>END EMERGENCY MODE</Text>
        </TouchableOpacity>
        <Text style={styles.footerHint}>Press and hold to confirm deactivation</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.backgroundDark,
  },
  topStatus: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(239, 68, 68, 0.2)',
  },
  statusLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pulseDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
    marginRight: 12,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.slate400,
    letterSpacing: 2,
  },
  statusRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.slate400,
  },
  scrollContent: {
    padding: 16,
  },
  alertHeader: {
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    paddingVertical: 32,
    borderRadius: 24,
    marginBottom: 24,
  },
  emergencyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.red500,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  alertTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.red500,
    textAlign: 'center',
    letterSpacing: -1,
    marginBottom: 8,
  },
  alertSubtitle: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(239, 68, 68, 0.8)',
    letterSpacing: 1,
  },
  timerCard: {
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.2)',
    marginBottom: 24,
  },
  timerLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.slate400,
    letterSpacing: 4,
    marginBottom: 16,
  },
  timerValueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  timerValue: {
    fontSize: 72,
    fontWeight: '900',
    color: COLORS.white,
    letterSpacing: -2,
  },
  timerUnit: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.red500,
    marginLeft: 8,
  },
  timerProgress: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 24,
  },
  progressActive: {
    width: 48,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.red500,
  },
  progressInactive: {
    width: 48,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.red500,
    opacity: 0.3,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  actionButton: {
    width: '48%',
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  actionActive: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderColor: 'rgba(239, 68, 68, 0.2)',
  },
  actionLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.slate300,
    letterSpacing: 2,
    marginTop: 12,
  },
  mapSnippet: {
    height: 200,
    borderRadius: 24,
    backgroundColor: COLORS.slate900,
    overflow: 'hidden',
    marginBottom: 32,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  mapOverlay: {
    ...StyleSheet.absoluteFillObject,
    padding: 20,
    justifyContent: 'flex-end',
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  destinationInfo: {
    flex: 1,
  },
  destLabel: {
    fontSize: 8,
    fontWeight: '800',
    color: COLORS.slate400,
    letterSpacing: 2,
  },
  destName: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
  },
  distanceText: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.primary,
  },
  unitText: {
    fontSize: 14,
  },
  footer: {
    padding: 24,
    backgroundColor: COLORS.backgroundDark,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.05)',
  },
  endButton: {
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    borderRadius: 20,
  },
  endButtonText: {
    marginLeft: 12,
    fontSize: 20,
    fontWeight: '900',
    color: COLORS.backgroundDark,
    letterSpacing: 2,
  },
  footerHint: {
    textAlign: 'center',
    fontSize: 10,
    color: COLORS.slate500,
    fontWeight: '600',
    letterSpacing: 2,
    marginTop: 16,
    textTransform: 'uppercase',
  },
});

export default AmbulanceScreen;

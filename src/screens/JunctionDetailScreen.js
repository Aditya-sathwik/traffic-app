import React, {useCallback} from 'react';
import {View, StyleSheet} from 'react-native';
import Header from '../components/Header';
import JunctionTabs from '../navigation/JunctionTabs';
import {COLORS} from '../constants/theme';

const JunctionDetailScreen = ({route, navigation}) => {
  const {junction} = route.params;

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleSettings = useCallback(() => {
    // Navigate to settings
  }, []);

  return (
    <View style={styles.container}>
      <Header
        title={junction.name}
        status={junction.status}
        onBack={handleBack}
        onSettings={handleSettings}
      />
      <View style={styles.content}>
        <JunctionTabs />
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
    paddingTop: 16,
  },
});

export default JunctionDetailScreen;

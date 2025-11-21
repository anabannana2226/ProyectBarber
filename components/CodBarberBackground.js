import React from 'react';
import { View, StyleSheet, Text, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { BarberPole } from './BarberPole';
import { AppColors } from '../constants/colors';

export const CodBarberBackground = ({ children, showMonogram = false }) => {
  return (
    <LinearGradient
      colors={['#000815', AppColors.midnight]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        {showMonogram && (
          <View style={styles.monogram}>
            <BarberPole size={30} speed={2500} style={styles.barberPole} />
            <Text style={styles.monogramText}>CB</Text>
          </View>
        )}
        <View style={styles.content}>{children}</View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
    paddingBottom: 40,
  },
  monogram: {
    position: 'absolute',
    top: Platform.OS === 'android' ? (StatusBar.currentHeight || 0) + 10 : 10,
    right: 24,
    zIndex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  barberPole: {
    marginRight: 4,
  },
  monogramText: {
    fontSize: 20,
    letterSpacing: 2,
    color: AppColors.silver,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});



import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { CodBarberBackground } from '../components/CodBarberBackground';
import { BarberPole } from '../components/BarberPole';
import { AppColors } from '../constants/colors';

export const SplashScreen = () => {
  const navigation = useNavigation();
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.05,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 0.9,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <CodBarberBackground>
      <View style={styles.content}>
        <Text style={styles.title}>CodBarber</Text>
        <View style={styles.logoSection}>
          <BarberPole size={50} speed={2000} style={styles.barberPole} />
          <Animated.View
            style={[
              styles.logoContainer,
              {
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <View style={styles.logo}>
              <Text style={styles.logoIcon}>✂</Text>
            </View>
          </Animated.View>
        </View>
      </View>
    </CodBarberBackground>
  );
};

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    color: AppColors.silver,
    fontWeight: '600',
    marginBottom: 40,
  },
  logoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  barberPole: {
    marginRight: 10,
  },
  logoContainer: {
    width: 80,
    height: 80,
  },
  logo: {
    width: 80,
    height: 80,
    backgroundColor: AppColors.card,
    borderRadius: 40,
    borderWidth: 1.5,
    borderColor: AppColors.neonBlue,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoIcon: {
    fontSize: 42,
    color: AppColors.silver,
  },
});



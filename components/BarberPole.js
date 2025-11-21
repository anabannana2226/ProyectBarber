import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { AppColors } from '../constants/colors';

export const BarberPole = ({ 
  size = 60, 
  speed = 2000,
  style 
}) => {
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: speed,
        useNativeDriver: true,
      })
    ).start();
  }, [speed]);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const stripeWidth = size * 0.2;
  const stripeCount = 6;
  const poleHeight = size * 2.5;

  return (
    <View style={[styles.container, { width: size * 1.3, height: poleHeight }, style]}>
      {/* Poste principal con rayas en espiral */}
      <View style={[styles.poleContainer, { width: size, height: poleHeight }]}>
        <Animated.View
          style={[
            styles.spiralContainer,
            {
              width: size,
              height: poleHeight,
              transform: [{ rotate: spin }],
            },
          ]}
        >
          {/* Rayas rojas y blancas en espiral */}
          {Array.from({ length: stripeCount }).map((_, index) => {
            const isRed = index % 2 === 0;
            const angle = (360 / stripeCount) * index;
            
            return (
              <View
                key={index}
                style={[
                  styles.stripe,
                  {
                    width: stripeWidth,
                    height: poleHeight * 1.5,
                    backgroundColor: isRed ? AppColors.danger : AppColors.silver,
                    transform: [
                      { translateX: size / 2 - stripeWidth / 2 },
                      { rotate: `${angle}deg` },
                      { translateY: -poleHeight * 0.25 },
                    ],
                  },
                ]}
              />
            );
          })}
        </Animated.View>
      </View>
      
      {/* Tapas superior e inferior decorativas */}
      <View style={[styles.cap, styles.topCap, { 
        width: size * 1.3, 
        height: size * 0.25,
        top: -size * 0.1,
      }]} />
      <View style={[styles.cap, styles.bottomCap, { 
        width: size * 1.3, 
        height: size * 0.25,
        bottom: -size * 0.1,
      }]} />
      
      {/* Base del poste */}
      <View style={[styles.base, { 
        width: size * 1.1, 
        height: size * 0.3,
        bottom: -size * 0.35,
      }]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  poleContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderRadius: 6,
    backgroundColor: AppColors.graphite,
    borderWidth: 2,
    borderColor: AppColors.silver,
  },
  spiralContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stripe: {
    position: 'absolute',
    borderRadius: 3,
    opacity: 0.9,
  },
  cap: {
    position: 'absolute',
    backgroundColor: AppColors.jet,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: AppColors.silver,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  topCap: {
    zIndex: 10,
  },
  bottomCap: {
    zIndex: 10,
  },
  base: {
    position: 'absolute',
    backgroundColor: AppColors.jet,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: AppColors.silver,
    zIndex: 5,
  },
});


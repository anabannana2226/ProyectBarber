import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { AppColors } from '../constants/colors';

const { width } = Dimensions.get('window');
const cardMaxWidth = Math.min(360, width - 48);

export const CardShell = ({ children }) => {
  return <View style={styles.card}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    width: cardMaxWidth,
    maxWidth: '100%',
    paddingHorizontal: 24,
    paddingVertical: 32,
    backgroundColor: AppColors.card,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.4)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.54,
    shadowRadius: 40,
    elevation: 10,
  },
});



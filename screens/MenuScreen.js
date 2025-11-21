import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { CodBarberBackground } from '../components/CodBarberBackground';
import { CardShell } from '../components/CardShell';
import { AppColors } from '../constants/colors';

export const MenuScreen = () => {
  const navigation = useNavigation();

  return (
    <CodBarberBackground showMonogram>
      <CardShell>
        <Text style={styles.title}>CodBarber</Text>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate('Schedule')}
        >
          <Text style={styles.menuButtonText}>Agendar cita</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate('Appointments')}
        >
          <Text style={styles.menuButtonText}>Detalle de citas</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => navigation.navigate('Payment')}
        >
          <Text style={styles.menuButtonText}>Método de Pago</Text>
        </TouchableOpacity>
      </CardShell>
    </CodBarberBackground>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: AppColors.silver,
    textAlign: 'center',
    marginBottom: 24,
  },
  menuButton: {
    backgroundColor: AppColors.silver,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
    height: 50,
    justifyContent: 'center',
  },
  menuButtonText: {
    color: AppColors.jet,
    fontSize: 16,
    fontWeight: '600',
  },
});



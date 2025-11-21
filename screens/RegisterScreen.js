import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { CodBarberBackground } from '../components/CodBarberBackground';
import { CardShell } from '../components/CardShell';
import { AppColors } from '../constants/colors';

export const RegisterScreen = () => {
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [barbershop, setBarbershop] = useState('');

  const handleRegister = () => {
    if (!name.trim() || !lastName.trim() || !email.trim() || !phone.trim() || !barbershop.trim()) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }
    Alert.alert('Éxito', 'Usuario registrado con éxito');
    navigation.goBack();
  };

  return (
    <CodBarberBackground>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <CardShell>
          <Text style={styles.title}>CodBarber</Text>
          <Text style={styles.subtitle}>Registro</Text>

          <TextInput
            style={styles.input}
            placeholder="Nombre(s)"
            placeholderTextColor={AppColors.slate}
            value={name}
            onChangeText={setName}
          />

          <TextInput
            style={styles.input}
            placeholder="Apellido(s)"
            placeholderTextColor={AppColors.slate}
            value={lastName}
            onChangeText={setLastName}
          />

          <TextInput
            style={styles.input}
            placeholder="Correo electrónico"
            placeholderTextColor={AppColors.slate}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Teléfono"
            placeholderTextColor={AppColors.slate}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          <TextInput
            style={styles.input}
            placeholder="Barberia"
            placeholderTextColor={AppColors.slate}
            value={barbershop}
            onChangeText={setBarbershop}
          />

          <TouchableOpacity style={styles.button} onPress={handleRegister}>
            <Text style={styles.buttonText}>Registrar</Text>
          </TouchableOpacity>
        </CardShell>
      </ScrollView>
    </CodBarberBackground>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: AppColors.silver,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 20,
    color: AppColors.silver,
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    backgroundColor: AppColors.graphite,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: AppColors.silver,
    fontSize: 14,
    marginBottom: 12,
  },
  button: {
    backgroundColor: AppColors.silver,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: AppColors.jet,
    fontSize: 16,
    fontWeight: '600',
  },
});




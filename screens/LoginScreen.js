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

export const LoginScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }
    navigation.replace('Menu');
  };

  return (
    <CodBarberBackground>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <CardShell>
          <Text style={styles.title}>CodBarber</Text>
          <Text style={styles.subtitle}>Iniciar Sesión</Text>

          <TextInput
            style={styles.input}
            placeholder="correo electrónico"
            placeholderTextColor={AppColors.slate}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="contraseña"
            placeholderTextColor={AppColors.slate}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Entrar</Text>
          </TouchableOpacity>

          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>¿No tienes cuenta? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.registerLink}>Regístrate</Text>
            </TouchableOpacity>
          </View>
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
    marginBottom: 16,
  },
  buttonText: {
    color: AppColors.jet,
    fontSize: 16,
    fontWeight: '600',
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  registerText: {
    color: AppColors.slate,
    fontSize: 14,
  },
  registerLink: {
    color: AppColors.silver,
    fontSize: 14,
    fontWeight: '600',
  },
});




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
import RNPickerSelect from 'react-native-picker-select';
import { useNavigation } from '@react-navigation/native';
import { CodBarberBackground } from '../components/CodBarberBackground';
import { CardShell } from '../components/CardShell';
import { AppColors } from '../constants/colors';

const PAYMENT_METHODS = [
  { label: 'Tarjeta', value: 'Tarjeta' },
  { label: 'Efectivo', value: 'Efectivo' },
];

export const PaymentMethodScreen = () => {
  const navigation = useNavigation();
  const [amount, setAmount] = useState('1000.00');
  const [paymentMethod, setPaymentMethod] = useState(null);

  const handleConfirm = () => {
    if (!paymentMethod) {
      Alert.alert('Error', 'Selecciona el método de pago deseado');
      return;
    }
    Alert.alert('Éxito', `Se registró el pago vía ${paymentMethod}`);
  };

  return (
    <CodBarberBackground showMonogram>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <CardShell>
          <Text style={styles.title}>Pago</Text>

          <Text style={styles.label}>Monto</Text>
          <TextInput
            style={styles.input}
            placeholder="Monto"
            placeholderTextColor={AppColors.slate}
            value={amount ? `$${amount}` : ''}
            onChangeText={(text) => {
              const numericValue = text.replace(/[^0-9.]/g, '');
              setAmount(numericValue);
            }}
            keyboardType="numeric"
          />

          <View style={styles.pickerContainer}>
            <RNPickerSelect
              onValueChange={setPaymentMethod}
              items={PAYMENT_METHODS}
              placeholder={{ label: 'Método de pago', value: null }}
              style={pickerSelectStyles}
              value={paymentMethod}
            />
          </View>

          <TouchableOpacity style={styles.button} onPress={handleConfirm}>
            <Text style={styles.buttonText}>Confirmar pago</Text>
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
    marginBottom: 24,
  },
  label: {
    color: AppColors.silver,
    fontSize: 14,
    marginBottom: 8,
  },
  input: {
    backgroundColor: AppColors.silver,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: AppColors.jet,
    fontSize: 14,
    marginBottom: 12,
  },
  pickerContainer: {
    backgroundColor: AppColors.silver,
    borderRadius: 14,
    marginBottom: 24,
    overflow: 'hidden',
  },
  button: {
    backgroundColor: AppColors.graphite,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: AppColors.silver,
    fontSize: 16,
    fontWeight: '600',
  },
});

const pickerSelectStyles = {
  inputIOS: {
    backgroundColor: AppColors.silver,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: AppColors.jet,
    fontSize: 14,
  },
  inputAndroid: {
    backgroundColor: AppColors.silver,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: AppColors.jet,
    fontSize: 14,
  },
  placeholder: {
    color: AppColors.slate,
  },
};



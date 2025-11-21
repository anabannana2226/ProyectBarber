import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  Alert,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import RNPickerSelect from 'react-native-picker-select';
import { useNavigation } from '@react-navigation/native';
import { CodBarberBackground } from '../components/CodBarberBackground';
import { CardShell } from '../components/CardShell';
import { AppColors } from '../constants/colors';

const SERVICES = [
  { label: 'Corte de Cabello', value: 'Corte de Cabello', price: 150 },
  { label: 'Barba', value: 'Barba', price: 120 },
];

const BARBERS = [
  { label: 'Moises Segura', value: 'Moises Segura' },
  { label: 'Diego Chavez', value: 'Diego Chavez' },
];

const TIMES = [
  { label: '2:00 PM', value: '2:00 PM' },
  { label: '3:00 PM', value: '3:00 PM' },
  { label: '4:00 PM', value: '4:00 PM' },
  { label: '5:00 PM', value: '5:00 PM' },
  { label: '6:00 PM', value: '6:00 PM' },
];

export const ScheduleAppointmentScreen = () => {
  const navigation = useNavigation();
  const [selectedBarber, setSelectedBarber] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedServices, setSelectedServices] = useState([]);
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [price, setPrice] = useState(0);

  const calculatePrice = (services) => {
    const total = services.reduce((sum, serviceName) => {
      const service = SERVICES.find((s) => s.value === serviceName);
      return sum + (service ? service.price : 0);
    }, 0);
    setPrice(total);
  };

  const handleServiceToggle = (serviceValue) => {
    const newServices = selectedServices.includes(serviceValue)
      ? selectedServices.filter((s) => s !== serviceValue)
      : [...selectedServices, serviceValue];
    setSelectedServices(newServices);
    calculatePrice(newServices);
  };

  const handleDateChange = (event, date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    if (event.type !== 'dismissed' && date) {
      setSelectedDate(date);
      if (Platform.OS === 'ios') {
        setShowDatePicker(false);
      }
    } else if (Platform.OS === 'ios') {
      setShowDatePicker(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return '';
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  const handleAccept = () => {
    if (!selectedBarber || !selectedDate || !selectedTime || selectedServices.length === 0) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }
    Alert.alert('Éxito', 'Cita agendada');
    navigation.goBack();
  };

  return (
    <CodBarberBackground showMonogram>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <CardShell>
          <Text style={styles.title}>CodBarber</Text>
          <Text style={styles.subtitle}>Agendar cita</Text>

          <View style={styles.pickerContainer}>
            <RNPickerSelect
              onValueChange={setSelectedBarber}
              items={BARBERS}
              placeholder={{ label: 'Seleccionar barbero', value: null }}
              style={pickerSelectStyles}
              value={selectedBarber}
            />
          </View>

          <TouchableOpacity
            style={styles.dateInput}
            onPress={() => setShowDatePicker(true)}
          >
            <Text
              style={[
                styles.dateText,
                !selectedDate && { color: AppColors.slate },
              ]}
            >
              {selectedDate ? formatDate(selectedDate) : 'Fecha'}
            </Text>
          </TouchableOpacity>

          {Platform.OS === 'ios' && showDatePicker && (
            <Modal
              visible={showDatePicker}
              transparent
              animationType="slide"
              onRequestClose={() => setShowDatePicker(false)}
            >
              <View style={styles.datePickerModal}>
                <View style={styles.datePickerContainer}>
                  <View style={styles.datePickerHeader}>
                    <TouchableOpacity
                      onPress={() => setShowDatePicker(false)}
                      style={styles.datePickerButton}
                    >
                      <Text style={styles.datePickerButtonText}>Cancelar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => {
                        if (selectedDate) {
                          setShowDatePicker(false);
                        }
                      }}
                      style={styles.datePickerButton}
                    >
                      <Text style={styles.datePickerButtonText}>Aceptar</Text>
                    </TouchableOpacity>
                  </View>
                  <DateTimePicker
                    value={selectedDate || new Date()}
                    mode="date"
                    display="spinner"
                    minimumDate={new Date()}
                    maximumDate={new Date(Date.now() + 180 * 24 * 60 * 60 * 1000)}
                    onChange={handleDateChange}
                    style={styles.datePicker}
                  />
                </View>
              </View>
            </Modal>
          )}
          {Platform.OS === 'android' && showDatePicker && (
            <DateTimePicker
              value={selectedDate || new Date()}
              mode="date"
              display="default"
              minimumDate={new Date()}
              maximumDate={new Date(Date.now() + 180 * 24 * 60 * 60 * 1000)}
              onChange={handleDateChange}
            />
          )}

          <View style={styles.pickerContainer}>
            <RNPickerSelect
              onValueChange={setSelectedTime}
              items={TIMES}
              placeholder={{ label: 'Horario', value: null }}
              style={pickerSelectStyles}
              value={selectedTime}
            />
          </View>

          <TouchableOpacity
            style={styles.serviceInput}
            onPress={() => setShowServiceModal(true)}
          >
            <Text
              style={[
                styles.serviceText,
                selectedServices.length === 0 && { color: AppColors.slate },
              ]}
            >
              {selectedServices.length === 0
                ? 'Selecciona uno o ambos servicios'
                : selectedServices.join(' • ')}
            </Text>
          </TouchableOpacity>

          <TextInput
            style={styles.input}
            placeholder="Precio $"
            placeholderTextColor={AppColors.slate}
            value={`$${price.toFixed(2)}`}
            editable={false}
          />

          <TouchableOpacity style={styles.button} onPress={handleAccept}>
            <Text style={styles.buttonText}>Aceptar</Text>
          </TouchableOpacity>
        </CardShell>

        <Modal
          visible={showServiceModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowServiceModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Servicio</Text>
              {SERVICES.map((service) => (
                <TouchableOpacity
                  key={service.value}
                  style={styles.serviceOption}
                  onPress={() => handleServiceToggle(service.value)}
                >
                  <View style={styles.checkbox}>
                    {selectedServices.includes(service.value) && (
                      <View style={styles.checkboxInner} />
                    )}
                  </View>
                  <Text style={styles.serviceOptionText}>{service.label}</Text>
                  <Text style={styles.servicePrice}>${service.price}</Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => setShowServiceModal(false)}
              >
                <Text style={styles.modalButtonText}>Aceptar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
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
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 20,
    color: AppColors.silver,
    textAlign: 'center',
    marginBottom: 20,
  },
  pickerContainer: {
    backgroundColor: AppColors.graphite,
    borderRadius: 14,
    marginBottom: 12,
    overflow: 'hidden',
  },
  dateInput: {
    backgroundColor: AppColors.graphite,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 12,
    justifyContent: 'center',
  },
  dateText: {
    color: AppColors.silver,
    fontSize: 14,
  },
  serviceInput: {
    backgroundColor: AppColors.graphite,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 12,
    justifyContent: 'center',
  },
  serviceText: {
    color: AppColors.silver,
    fontSize: 14,
  },
  input: {
    backgroundColor: AppColors.graphite,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: AppColors.silver,
    fontSize: 14,
    marginBottom: 20,
  },
  button: {
    backgroundColor: AppColors.silver,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: AppColors.jet,
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: AppColors.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
  },
  modalTitle: {
    fontSize: 20,
    color: AppColors.silver,
    textAlign: 'center',
    marginBottom: 16,
    fontWeight: '600',
  },
  serviceOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.graphite,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: AppColors.silver,
    borderRadius: 4,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxInner: {
    width: 14,
    height: 14,
    backgroundColor: AppColors.silver,
    borderRadius: 2,
  },
  serviceOptionText: {
    flex: 1,
    color: AppColors.silver,
    fontSize: 16,
  },
  servicePrice: {
    color: AppColors.silver,
    fontSize: 16,
    fontWeight: '600',
  },
  modalButton: {
    backgroundColor: AppColors.silver,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  modalButtonText: {
    color: AppColors.jet,
    fontSize: 16,
    fontWeight: '600',
  },
  datePickerModal: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  datePickerContainer: {
    backgroundColor: AppColors.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 20,
  },
  datePickerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.graphite,
  },
  datePickerButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  datePickerButtonText: {
    color: AppColors.silver,
    fontSize: 16,
    fontWeight: '600',
  },
  datePicker: {
    height: 200,
    backgroundColor: AppColors.card,
  },
});

const pickerSelectStyles = {
  inputIOS: {
    backgroundColor: AppColors.graphite,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: AppColors.silver,
    fontSize: 14,
  },
  inputAndroid: {
    backgroundColor: AppColors.graphite,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: AppColors.silver,
    fontSize: 14,
  },
  placeholder: {
    color: AppColors.slate,
  },
};



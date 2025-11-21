import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { CodBarberBackground } from '../components/CodBarberBackground';
import { CardShell } from '../components/CardShell';
import { AppColors } from '../constants/colors';

const APPOINTMENTS = [
  {
    date: '25/11/2025',
    time: '10:30 AM',
    client: 'Luis',
    status: 'Pendiente',
    statusColor: AppColors.silver,
  },
  {
    date: '07/11/2025',
    time: '11:50 AM',
    client: 'Antonio',
    status: 'Realizada',
    statusColor: AppColors.success,
  },
  {
    date: '10/11/2025',
    time: '05:30 PM',
    client: 'Manuel',
    status: 'Cancelada',
    statusColor: AppColors.danger,
  },
  {
    date: '12/11/2025',
    time: '04:15 PM',
    client: 'María',
    status: 'Pendiente',
    statusColor: AppColors.silver,
  },
  {
    date: '14/11/2025',
    time: '02:45 PM',
    client: 'Carlos',
    status: 'Realizada',
    statusColor: AppColors.success,
  },
  {
    date: '15/11/2025',
    time: '06:00 PM',
    client: 'Ana',
    status: 'Cancelada',
    statusColor: AppColors.danger,
  },
];

const groupByDate = (appointments) => {
  const grouped = {};
  appointments.forEach((apt) => {
    if (!grouped[apt.date]) {
      grouped[apt.date] = [];
    }
    grouped[apt.date].push(apt);
  });
  return grouped;
};

export const AppointmentDetailScreen = () => {
  const grouped = groupByDate(APPOINTMENTS);

  return (
    <CodBarberBackground showMonogram>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <CardShell>
          <Text style={styles.title}>CodBarber</Text>
          <Text style={styles.subtitle}>Citas</Text>

          {Object.keys(grouped).map((date) => (
            <View key={date} style={styles.dateGroup}>
              <View style={styles.dateContainer}>
                <Text style={styles.dateText}>{date}</Text>
              </View>
              {grouped[date].map((apt, index) => (
                <View key={index} style={styles.appointmentCard}>
                  <View style={styles.appointmentInfo}>
                    <Text style={styles.timeText}>{apt.time}</Text>
                    <Text style={styles.clientText}>{apt.client}</Text>
                  </View>
                  <View
                    style={[
                      styles.statusBadge,
                      { 
                        backgroundColor: apt.statusColor === AppColors.silver 
                          ? 'rgba(226, 228, 234, 0.16)'
                          : apt.statusColor === AppColors.success
                          ? 'rgba(46, 204, 113, 0.16)'
                          : 'rgba(235, 87, 87, 0.16)'
                      },
                    ]}
                  >
                    <Text
                      style={[styles.statusText, { color: apt.statusColor }]}
                    >
                      {apt.status}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          ))}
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
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 20,
    color: AppColors.silver,
    textAlign: 'center',
    marginBottom: 20,
  },
  dateGroup: {
    width: '100%',
    marginBottom: 16,
  },
  dateContainer: {
    backgroundColor: AppColors.graphite,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 8,
  },
  dateText: {
    color: AppColors.silver,
    fontSize: 14,
    fontWeight: '600',
  },
  appointmentCard: {
    backgroundColor: AppColors.graphite,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  appointmentInfo: {
    flex: 1,
  },
  timeText: {
    color: AppColors.silver,
    fontSize: 14,
    marginBottom: 4,
  },
  clientText: {
    color: AppColors.silver,
    fontSize: 14,
    fontWeight: '500',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
});



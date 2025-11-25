  import React from 'react';
  import { NavigationContainer } from '@react-navigation/native';
  import { createNativeStackNavigator } from '@react-navigation/native-stack';
  import { StatusBar } from 'expo-status-bar';

  import { SplashScreen } from './screens/SplashScreen';
  import { LoginScreen } from './screens/LoginScreen';
  import { RegisterScreen } from './screens/RegisterScreen';
  import { MenuScreen } from './screens/MenuScreen';
  import { ScheduleAppointmentScreen } from './screens/ScheduleAppointmentScreen';
  import { AppointmentDetailScreen } from './screens/AppointmentDetailScreen';
  import { PaymentMethodScreen } from './screens/PaymentMethodScreen';

  const Stack = createNativeStackNavigator();

  export default function App() {
    return (
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator
          initialRouteName="Splash"
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#020E1F' },
          }}
        >
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="Menu" component={MenuScreen} />
          <Stack.Screen name="Schedule" component={ScheduleAppointmentScreen} />
          <Stack.Screen
            name="Appointments"
            component={AppointmentDetailScreen}
          />
          <Stack.Screen name="Payment" component={PaymentMethodScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    );
  }




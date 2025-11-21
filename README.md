# CodBarber - React Native

Aplicación móvil multiplataforma para gestión de citas en barberías, desarrollada con React Native y Expo.

## Características

- **Pantalla de Splash**: Animación de carga al iniciar la aplicación
- **Login**: Autenticación de usuarios registrados
- **Registro**: Creación de nuevas cuentas con 5 campos (nombre, apellido, correo, teléfono, barbería)
- **Menú Principal**: Navegación a las diferentes funcionalidades
- **Agendar Cita**: Selección de barbero, fecha, horario, servicios y cálculo automático de precio
- **Detalle de Citas**: Visualización de citas agrupadas por fecha con estados (Pendiente, Realizada, Cancelada)
- **Método de Pago**: Selección informativa de método de pago (Tarjeta/Efectivo)

## Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Inicia el servidor de desarrollo:
```bash
npm start
```

3. Ejecuta en tu dispositivo/emulador:
- Para Android: `npm run android`
- Para iOS: `npm run ios`
- Para Web: `npm run web`

## Estructura del Proyecto

```
codbarber_rn/
├── App.js                    # Punto de entrada principal
├── components/               # Componentes reutilizables
│   ├── CardShell.js
│   └── CodBarberBackground.js
├── constants/                # Constantes y configuraciones
│   └── colors.js
├── screens/                 # Pantallas de la aplicación
│   ├── SplashScreen.js
│   ├── LoginScreen.js
│   ├── RegisterScreen.js
│   ├── MenuScreen.js
│   ├── ScheduleAppointmentScreen.js
│   ├── AppointmentDetailScreen.js
│   └── PaymentMethodScreen.js
└── package.json
```

## Tecnologías Utilizadas

- React Native
- Expo
- React Navigation
- @react-native-community/datetimepicker
- react-native-picker-select
- expo-linear-gradient

## Notas

- El método de pago es solo informativo, no realiza transacciones reales
- Los datos se manejan localmente (sin backend)
- La aplicación está optimizada para dispositivos móviles




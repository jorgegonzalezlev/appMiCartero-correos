# App MiCartero

Aplicación móvil para gestión de envíos, seguimiento y notificaciones de CorreosChile, desarrollada con Expo y React Native.

---

## Requisitos previos

- Node.js y npm instalados.
- Cuenta en Expo (para usar EAS Build y publicar).
- Xcode (para iOS) y/o Android Studio (para Android), si vas a usar simuladores/emuladores.

---

## Configuración de entorno (.env)

Para el entorno de desarrollo se utiliza un archivo `.env` en la raíz del proyecto con, al menos, la siguiente variable:

```dotenv
EXPO_PUBLIC_API_URL = https://dev-mwmicartero.correos.cl
```

---

## Instalación y ejecución rápida

1. Instala las dependencias:
   ```bash
   npm install
   ```

2. Inicia la app en modo desarrollo:
   ```bash
   npx expo start
   ```

3. Ejecuta en iOS o Android desde el servidor de Expo:
   - iOS Simulator: selecciona "Run on iOS simulator" en la interfaz de Expo o sigue la guía oficial.
   - Android Emulator: selecciona "Run on Android device/emulator" o usa un emulador abierto desde Android Studio.
   - Dispositivo físico: escanea el QR con la app Expo Go.

4. Para ejecutar directamente un build nativo local en iOS:
   ```bash
   npx expo run:ios
   ```

5. Para regenerar el proyecto nativo de iOS (por ejemplo, después de cambiar dependencias nativas):
   ```bash
   npx expo prebuild --clean --platform ios
   ```

---

## EAS Build

1. Instala EAS CLI globalmente:
   ```bash
   npm install -g eas-cli
   ```

2. Inicia sesión en tu cuenta de Expo:
   ```bash
   eas login
   ```

3. Descarga las variables de entorno desde Expo:
   ```bash
   eas env:pull
   ```

4. Construye para desarrollo:
   ```bash
   eas build --profile development --platform android
   eas build --profile development --platform ios
   ```

5. Construye para producción:
   ```bash
   eas build --platform android
   eas build --platform ios
   ```

6. Instala y ejecuta un build de desarrollo en un dispositivo o emulador:
   ```bash
   eas build:run -p android
   eas build:run -p ios
   ```

Referencias útiles para emuladores y simuladores:
- [Android Emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS Simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go)

---

## Estructura del proyecto

- `app/`: pantallas y rutas principales (file-based routing con Expo Router).
- `components/`: componentes UI reutilizables (átomos, moléculas, organismos).
- `stores/`: estado global (por dominio: auth, addresses, tracking, etc.).
- `constants/`: temas, paleta de colores y estilos globales.
- `assets/`: imágenes, fuentes y otros recursos estáticos.
- `hooks/`: hooks personalizados (temas, snackbar, lógica de formularios, etc.).
- `common/`: funciones compartidas, servicios y utilidades.

---

## Scripts útiles

- `npm run reset-project`: restaura el proyecto a un estado limpio (útil cuando hay problemas de caché o dependencias corruptas).

---

## Diseño

- Prototipo principal en Figma: [Ver prototipo](https://www.figma.com/design/5YBdcuRYYEWq4fyaFnQ393/APP-3?node-id=699-18657&m=dev)
- Flujos de Buzón: [Ver diseño de Buzón](https://www.figma.com/design/apu8WrM0MSAugLe6GNUIey/📮-Buzón?node-id=239-5435&m=dev)
- Flujo de envío (Precarga + pasos): [Ver flujo de envío](https://www.figma.com/design/5YBdcuRYYEWq4fyaFnQ393/✅-📱⭐APP-3?node-id=1205-23555&p=f&t=lxcUoygP7hJSw6jH-0)

Para generar componentes SVG en React Native, se recomienda usar como referencia la herramienta en línea:
- https://www.svgviewer.dev/svg-to-react-native-jsx

---

## Recursos recomendados

- [Documentación Expo](https://docs.expo.dev/)
- [Guía de routing con Expo Router](https://docs.expo.dev/router/introduction/)
- [Tutorial paso a paso de Expo](https://docs.expo.dev/tutorial/introduction/)

---

## Comunidad

- [Expo en GitHub](https://github.com/expo/expo)

---

## Notas

- En flujo de 'send_shipping' se dejo otra pantalla de payment, el por que, debido que pueden haber cambios a futuro, y se solicito, que queden iguales pero separadas. 

---

## Developers

- Bruno Otarola
- Lino Botto

---

Actualizado: 30/01/2026
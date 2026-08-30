# mi-perfil-dev

App de perfil de desarrollador creada con **Expo** y **React Native** usando el template `blank-typescript`.

## Funcionalidades

- Avatar o foto de perfil con el componente `Image`.
- Nombre completo, rol/carrera y breve biografía.
- Lista de 3 tecnologías o habilidades favoritas representadas como badges.
- Contador de reacciones funcional con `useState<number>` y el componente `Pressable`.

## Requisitos

- Node.js 18 o superior.
- Expo Go en tu dispositivo o un emulador configurado.

## Cómo ejecutar

```bash
npm install
npx expo start
```

Escanea el código QR con Expo Go, o presiona `a` para Android y `i` para iOS.

## Personalización

Edita la constante `PROFILE` en `App.tsx` para cambiar el avatar, nombre, rol, biografía y las habilidades mostradas.

## Estructura

```
mi-perfil-dev/
├── App.tsx          # Interfaz principal
├── assets/          # Recursos e iconos
├── app.json         # Configuración de la app
└── package.json     # Dependencias
```
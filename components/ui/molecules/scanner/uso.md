# Manual de Uso - Componente Scanner

## Descripción

El componente `Scanner` permite escanear códigos QR y códigos de barra dentro de tu aplicación. Este componente se
adapta automáticamente al contenedor `View` padre, ocupando el espacio disponible según las dimensiones del mismo.

## Propiedades

- `tipo`: Define el tipo de escaneo (`"qr"` o `"barcode"`)
- `onScan`: Función callback que se ejecuta cuando se detecta un código válido

## Adaptación al Contenedor

El componente Scanner se ajusta completamente a las dimensiones del contenedor `View` en el que se coloque, respetando
el alto y ancho definidos por el padre. Esto permite una integración flexible en diferentes layouts de la aplicación.

### Ejemplo:
```tsx
<View style={{ height: 300, width: '100%' }}>
    <Scanner tipo="qr" onScan={(result) => console.log(result.data)} />
</View>
```
## Ejemplos de Uso

### Escaneo de Códigos

Para escanear únicamente códigos QR cortos:

```tsx
<Scanner tipo="qr" onScan={(res) => console.log(res.data)} />
```

Para escanear únicamente códigos de barra de 11 dígitos (2 letras + 9 números):

```tsx
<Scanner tipo="barcode" onScan={(res) => console.log(res.data)} />
```
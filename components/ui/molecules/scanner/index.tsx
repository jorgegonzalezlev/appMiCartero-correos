import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ActivityIndicator, Linking } from 'react-native';
import { CameraView, useCameraPermissions, BarcodeScanningResult } from 'expo-camera';
import { ColorManager } from '@/constants/ColorManager';
import { Ionicons } from '@expo/vector-icons';

interface ScannerProps {
  onScan: (result: BarcodeScanningResult) => void;
  isActive?: boolean;
  tipo?: 'qr' | 'barcode';
  paquete?: boolean;
}

const Scanner: React.FC<ScannerProps> = ({ onScan, isActive = true, tipo, paquete }) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    if (isActive) {
      setScanned(false);
    }
  }, [isActive]);

  useEffect(() => {
    if (isActive && (!permission || !permission.granted)) {
      requestPermission();
    }
  }, [isActive, permission, requestPermission]);

  if (!permission) {
    // Cámara cargando permisos
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={ColorManager.primary} />
      </View>
    );
  }

  if (!permission.granted) {
    // Permisos no concedidos (Empty State)
    return (
      <View style={[styles.container, styles.emptyState]}>
        <Ionicons name="camera-outline" size={64} color={ColorManager.secondary40} />
        <Text style={styles.emptyTitle}>Sin acceso a la cámara</Text>
        <Text style={styles.message}>
          Para escanear códigos necesitamos que habilites el permiso de uso de la cámara.
        </Text>
        {permission.canAskAgain ? (
          <TouchableOpacity style={styles.button} onPress={requestPermission}>
            <Text style={styles.buttonText}>Conceder permiso</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.button} onPress={() => Linking.openSettings()}>
            <Text style={styles.buttonText}>Ir a ajustes</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  const handleBarCodeScanned = (result: BarcodeScanningResult) => {
    if (!scanned && isActive) {
      // Validaciones según el tipo solicitado
      if (tipo === 'qr') {
        // QR: debe ser tipo qr y no superior a 3 letras (caracteres)
        if (result.type === 'qr' && result.data.length <= 3) {
          setScanned(true);
          onScan(result);
        }
      } else if (tipo === 'barcode') {
        // Barcode: 11 dígitos que empiecen con dos letras si paquete es false
        // Si paquete es true, permite hasta 26 caracteres alfanuméricos
        const barcodeRegex = paquete ? /^[a-zA-Z0-9]{1,26}$/ : /^[a-zA-Z]{2}[0-9]{9}$/;
        if (result.type !== 'qr' && barcodeRegex.test(result.data)) {
          setScanned(true);
          onScan(result);
        }
      } else {
        // Si no se especifica tipo, se comporta como antes (acepta todo)
        setScanned(true);
        onScan(result);
      }
    }
  };

  const getBarcodeTypes = () => {
    if (tipo === 'qr') {
      return ['qr'];
    }
    if (tipo === 'barcode') {
      return [
        "ean13",
        "ean8",
        "code128",
        "code39",
        "upc_a",
        "upc_e",
        "pdf417",
        "itf14",
        "codabar"
      ];
    }
    // Default: todos los soportados
    return [
      "qr",
      "ean13",
      "ean8",
      "code128",
      "code39",
      "upc_a",
      "upc_e",
      "pdf417",
      "aztec",
      "datamatrix",
      "itf14",
      "codabar"
    ];
  };

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        facing="back"
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: getBarcodeTypes() as any,
        }}
      />
      {/* Overlay opcional para centrar la vista */}
      <View style={styles.overlay}>
        <View style={styles.unfocusedContainer}></View>
        <View style={styles.middleContainer}>
          <View style={styles.unfocusedContainer}></View>
          <View style={styles.focusedContainer}></View>
          <View style={styles.unfocusedContainer}></View>
        </View>
        <View style={styles.unfocusedContainer}></View>
      </View>
      
      {scanned && (
        <TouchableOpacity style={styles.rescanButton} onPress={() => setScanned(false)}>
          <Text style={styles.rescanButtonText}>Toca para escanear de nuevo</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
  },
  emptyState: {
    backgroundColor: '#fff',
    padding: 24,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: ColorManager.secondary40,
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 24,
    color: ColorManager.secondary40,
    fontSize: 16,
    lineHeight: 22,
  },
  button: {
    backgroundColor: ColorManager.primary,
    padding: 15,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  unfocusedContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  middleContainer: {
    flexDirection: 'row',
    flex: 2,
  },
  focusedContainer: {
    flex: 6,
    borderWidth: 2,
    borderColor: ColorManager.primary,
    backgroundColor: 'transparent',
    borderRadius: 12,
  },
  rescanButton: {
    position: 'absolute',
    bottom: 40,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 15,
    borderRadius: 10,
  },
  rescanButtonText: {
    color: '#fff',
    fontSize: 16,
  }
});

export default Scanner;

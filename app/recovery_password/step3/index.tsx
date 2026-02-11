import { LogoCorreos } from '@/assets/svg/logo-correos';
import { InfoSnackbarAlert } from '@/components/ui/molecules/info_snackbar_alert';
import OtpCode from '@/components/ui/molecules/otp_code';
import SteperRecovery from '@/components/ui/molecules/steper/steper_recovery';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from "@/components/ui/atoms/MerkenButton";
import { SafeAreaView } from 'react-native-safe-area-context';

interface RecoveryStep3ScreenProps {
  onBack: () => void;
  onContinue?: () => void;
  contador: number;
  resetContador: () => void;
}

export default function RecoveryStep3Screen({ onBack, onContinue, contador, resetContador }: RecoveryStep3ScreenProps) {
  const [step, setStep] = useState(1);
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStep(2);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={{ flex: 1 }}>
        <View style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
            <View style={styles.logoContainer}>
              <LogoCorreos />
            </View>
            <SteperRecovery activeStep={step} labels={["Registro", "Contraseña", "Confirmación"]} icons={["edit-note", "password", "mark-email-read"]} />
            <Text style={styles.title}>Para finalizar verificaremos tu correo electrónico</Text>

            <Text style={styles.passwordInfo}>
              <Text style={styles.normal}>@name hemos enviado un código de verificación a tu mail @mailusuario{"\n"}Ingresalo a continuación: </Text>
              <Text style={styles.bold}>NO</Text>
              <Text style={styles.normal}> acepta caracteres especiales.</Text>
            </Text>

            <OtpCode
              length={5}
              correctCode='12345'
              onChangeCode={({ isValid }) => {
                setIsValid(isValid);
                setStep(isValid ? 3 : 2);
              }}
            />

            {isValid && (
              <View style={styles.successMessage}>
                <InfoSnackbarAlert
                  icon="done"
                  text="Código correcto"
                  backgroundColor='#C2E7C5'
                  textColor='#155724'
                  iconColor='#155724'
                  responsive={true}
                />
              </View>
            )}

            <View style={{ alignItems: 'center', marginTop: 32, marginBottom: 32 }}>
              <Text style={styles.linkVerificationText}>Reenviar link de verificación en:</Text>
              {contador > 0 ? (
                <Text style={styles.secondsVerificationText}>{contador}seg</Text>
              ) : (
                <Text style={styles.resendCode} onPress={resetContador}>Volver a enviar</Text>
              )}
            </View>

          </ScrollView>
        </View>
        <View style={[styles.buttonRow, { paddingHorizontal: 16 }]}>
          <View style={{ width: '48%' }}>
            <Button disabled={false} text={"Cancelar"} outlined={true} onPress={onBack} />
          </View>
          <View style={{ width: '48%' }}>
            <Button disabled={!isValid} text={"Continuar"} onPress={onContinue ?? (() => { })} />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  passwordInfo: {
    fontFamily: 'Roboto',
    fontSize: 16,
    fontStyle: 'normal',
    fontWeight: '700',
    lineHeight: 28,
    letterSpacing: 0.1,
    color: '#474747',
    marginHorizontal: 16,
    marginTop: 17,
    marginBottom: 32,
  },
  bold: {
    fontWeight: '700',
    color: '#474747',
  },
  normal: {
    fontWeight: '400',
    color: '#474747',
  },
  mainContainer: {
    flex: 1,
    backgroundColor: '#F8F8F8',
  },
  contentContainer: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  title: {
    paddingTop: 28,
    textAlign: 'center',
    color: '#262626',
    fontFamily: 'Roboto',
    fontSize: 26,
    fontStyle: 'normal',
    fontWeight: '600',
    lineHeight: 35,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    marginBottom: 8,
  },
  successMessage: {
    marginTop: 32,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  linkVerificationText: {
    fontFamily: 'Roboto',
    fontSize: 14,
    fontStyle: 'normal',
    fontWeight: '400',
    lineHeight: 21,
    letterSpacing: 0.25,
    color: '#262626',
    textAlign: 'center',
    marginBottom: 8,
  },
  secondsVerificationText: {
    color: '#A4A4A4',
    fontFamily: 'Roboto',
    fontSize: 24,
    fontStyle: 'normal',
    fontWeight: '400',
    lineHeight: 32,
    letterSpacing: 0.18,
    textAlign: 'center',
    alignItems: 'center',
  },
  resendCode: {
    fontFamily: 'Roboto',
    fontSize: 18,
    fontStyle: 'normal',
    fontWeight: '400',
    lineHeight: 32,
    letterSpacing: 0.18,
    textAlign: 'center',
    alignItems: 'center',
    color: '#0033A0',
    textDecorationLine: 'underline',
  }
});

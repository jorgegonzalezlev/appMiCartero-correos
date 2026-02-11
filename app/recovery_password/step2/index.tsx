import { LogoCorreos } from '@/assets/svg/logo-correos';
import { CheckList } from '@/components/ui/molecules/check_list';
import SteperRecovery from '@/components/ui/molecules/steper/steper_recovery';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from "@/components/ui/atoms/MerkenButton";
import { TextInput } from "@/components/ui/atoms/MerkenInput";
import { SafeAreaView } from 'react-native-safe-area-context';

interface RecoveryStep2ScreenProps {
  onBack: () => void;
  onContinue?: () => void;
  email?: string;
  name?: string;
  lastName?: string;
  rut?: string;
  password?: string;
  setPassword?: (text: string) => void;
  confirmPassword?: string;
  setConfirmPassword?: (text: string) => void;
  termsAccepted?: boolean;
  setTermsAccepted?: (val: boolean) => void;
  infoAccepted?: boolean;
  setInfoAccepted?: (val: boolean) => void;
  isPasswordValid?: boolean;
  doPasswordsMatch?: boolean;
  isContinueDisabled?: boolean;
}

export default function RecoveryStep2Screen({
  onBack,
  onContinue,
  email,
  name,
  lastName,
  rut,
  password = "",
  setPassword = () => { },
  confirmPassword = "",
  setConfirmPassword = () => { },
  termsAccepted = false,
  setTermsAccepted = () => { },
  infoAccepted = false,
  setInfoAccepted = () => { },
  isPasswordValid = false,
  doPasswordsMatch = false,
  isContinueDisabled = true
}: RecoveryStep2ScreenProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStep(1);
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
            <Text style={styles.title}>Creación de contraseña</Text>
            <Text style={styles.passwordInfo}>
              <Text style={styles.normal}>Debe contener mínimo</Text> <Text style={styles.bold}>8 caracteres</Text><Text style={styles.normal}>, </Text><Text style={styles.bold}>1 letra mayúscula</Text><Text style={styles.normal}>, </Text><Text style={styles.bold}>1 letra minúscula</Text><Text style={styles.normal}> y </Text><Text style={styles.bold}>1 número</Text>.
              {'\n'}<Text style={styles.bold}>NO</Text><Text style={styles.normal}> acepta caracteres especiales.</Text>
            </Text>
            <Text></Text>

            <TextInput
              secureTextEntry={true}
              success={isPasswordValid}
              error={!isPasswordValid && password.length > 0}
              value={password}
              onChangeText={setPassword}
              label={"Contraseña"}
              placeholder={"*********"}
              leadingIcon={"password"}
              style={{ marginBottom: 32 }}
            />
            <TextInput
              secureTextEntry={true}
              success={doPasswordsMatch}
              error={!doPasswordsMatch && confirmPassword.length > 0}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              label={"Repetir contraseña"}
              placeholder={"*********"}
              leadingIcon={"password"}
              style={{ marginBottom: 32 }}
            />
            <View style={{ marginBottom: 24 }}>
              <CheckList
                text="Acepto términos y condiciones"
                onChange={setTermsAccepted}
                value={termsAccepted}
              />
              <CheckList
                text="Acepto recibir información de Correos"
                onChange={setInfoAccepted}
                value={infoAccepted}
              />
            </View>
          </ScrollView>
        </View>
        <View style={[styles.buttonRow, { paddingHorizontal: 16 }]}>
          <View style={{ width: '48%' }}>
            <Button disabled={false} text={"Cancelar"} outlined={true} onPress={onBack} />
          </View>
          <View style={{ width: '48%' }}>
            <Button disabled={isContinueDisabled} text={"Continuar"} onPress={onContinue ?? (() => { })} />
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
    marginTop: 20,
    marginBottom: 20,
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
});

import { LogoCorreos } from '@/assets/svg/logo-correos';
import { ChipHorizontal } from '@/components/ui/molecules/chip_horizontal';
import { InfoSnackbarAlert } from '@/components/ui/molecules/info_snackbar_alert';
import SteperRecovery from '@/components/ui/molecules/steper/steper_recovery';
import { MaterialIcons } from '@expo/vector-icons';
import { formatRut } from "@/common/utils/rut";
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from "@/components/ui/atoms/MerkenButton";
import { TextInput } from "@/components/ui/atoms/MerkenInput";
import { SafeAreaView } from 'react-native-safe-area-context';

interface RecoveryStep1ScreenProps {
  onBack: () => void;
  onContinue?: () => void;
  userTextField: string;
  setUserTextField: (text: string) => void;
  errorEmailTextField: boolean;
  successEmailTextField: boolean;
  nameTextField: string;
  setNameTextField: (text: string) => void;
  errorNameTextField: boolean;
  successNameTextField: boolean;
  lastNameTextField: string;
  setLastNameTextField: (text: string) => void;
  errorLastNameTextField: boolean;
  successLastNameTextField: boolean;
  rut: string;
  setRut: (text: string) => void;
  rutActive: boolean;
  setRutActive: (bool: boolean) => void;
  rutValid: boolean;
  setRutValid: (bool: boolean) => void;
}

export default function RecoveryStep1Screen({ onBack, onContinue, userTextField, setUserTextField, errorEmailTextField, successEmailTextField, nameTextField, setNameTextField, errorNameTextField, successNameTextField, lastNameTextField, setLastNameTextField, errorLastNameTextField, successLastNameTextField, rutActive, setRutActive, rutValid, setRutValid, rut, setRut }: RecoveryStep1ScreenProps) {
  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={{ flex: 1 }}>
        <View style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
            <View style={styles.logoContainer}>
              <LogoCorreos />
            </View>
            <SteperRecovery activeStep={0} labels={["Registro", "Contraseña", "Confirmación"]} icons={["edit-note", "password", "mark-email-read"]}
            />
            <Text style={styles.title}>Registro de usuario</Text>
            <View style={{ marginTop: 24, marginBottom: 26 }}>
              <InfoSnackbarAlert
                icon="info"
                text="No se ha creado cuenta con este mail"
              />
            </View>
            <TextInput
              success={successEmailTextField}
              error={errorEmailTextField}
              value={userTextField}
              onChangeText={(text) => {
                if (!text.includes('@')) {
                  setUserTextField(formatRut(text));
                } else {
                  setUserTextField(text);
                }
              }}
              label={"Correo electrónico"}
              placeholder={"correos@correos.cl"}
              leadingIcon={"person"}
              trailing={successEmailTextField && <MaterialIcons name="check" size={20} color="#37994C" />}
              style={{ marginBottom: 32 }}
            />
            <TextInput
              disabled={!successEmailTextField}
              success={successNameTextField}
              error={errorNameTextField}
              value={nameTextField}
              onChangeText={setNameTextField}
              label={"Nombre"}
              placeholder={"Kai Antonio"}
              leadingIcon={"person"}
              trailing={successNameTextField && <MaterialIcons name="check" size={20} color="#37994C" />}
              style={{ marginBottom: 32 }}
            />
            <TextInput
              disabled={!successNameTextField}
              success={successLastNameTextField}
              error={errorLastNameTextField}
              value={lastNameTextField}
              onChangeText={setLastNameTextField}
              label={"Apellido"}
              placeholder={"Urrutia Fernandez"}
              leadingIcon={"person"}
              trailing={successLastNameTextField && <MaterialIcons name="check" size={20} color="#37994C" />}
              style={{ marginBottom: 32 }}
            />
            <View style={{ alignItems: 'center', marginBottom: 32 }}>
              <ChipHorizontal
              options={["RUT", "Pasaporte"]}
              initialSelected={0}
              onSelect={(idx: number) => {
                const isRut = idx === 0;
                setRutActive(isRut);
                // Al cambiar el tipo, eliminamos la precarga del campo dejándolo vacío para ingresar uno nuevo
                setRut('');
              }}
              />
            </View>
            <TextInput
              disabled={!successLastNameTextField}
              success={rutValid}
              error={!rutValid}
              value={rut}
              onChangeText={(text) => {
                if (rutActive) {
                  setRut(formatRut(text));
                } else {
                  setRut(text);
                }
              }}
              label={rutActive ? 'RUT' : 'Pasaporte'}
              placeholder={rutActive ? "12.345.678-9" : 'ECLP0101'}
              leadingIcon={"badge"}
              trailing={rutValid && <MaterialIcons name="check" size={20} color="#37994C" />}
              style={{ marginBottom: 32 }}
            />
          </ScrollView>
        </View>
        <View style={[styles.buttonRow, { paddingHorizontal: 16 }]}>
          <View style={{ width: '48%', marginRight: 12 }}>
            <Button disabled={false} text={"Cancelar"} outlined={true} onPress={onBack} />
          </View>
          <View style={{ width: '48%' }}>
            <Button disabled={!(successEmailTextField && successNameTextField && successLastNameTextField && rutValid)} text={"Continuar"} onPress={onContinue ?? (() => { })} />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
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

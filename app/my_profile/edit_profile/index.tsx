import React from 'react';
import {StyleSheet, View, Text} from "react-native";
import AppBar from "@/components/ui/molecules/appbar";
import {ColorManager} from "@/constants/ColorManager";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {useNavigation} from "expo-router";
import Avatar from "@/components/ui/atoms/avatar";
import useProfileStore from "@/stores/auth/profile";
import {TextInput} from "@/components/ui/atoms/MerkenInput";
import {WigglySpringConfig} from "react-native-reanimated";
import Button from "@/components/ui/atoms/button";
import LoadingContainer from "@/components/ui/molecules/loadingContainer";
import {useSnackbar} from "@/hooks/useSnackbar";

const EditProfileScreen = () => {
    const insets = useSafeAreaInsets();
    const { showSnackbar } = useSnackbar();
    const { name, last_name, mail, image, doc, phone, loading } = useProfileStore();
    const updateUser = useProfileStore(state => state.updateUser);
    const [nameValue, setNameValue] = React.useState(name);
    const [lastNameValue, setLastNameValue] = React.useState(last_name);
    const [mailValue, setMailValue] = React.useState(mail);
    const [docValue, setDocValue] = React.useState(doc);
    // Estado interno solo con dígitos (máx 9) y formateo visual "+56 9 XXXX XXXX"
    const [phoneDigits, setPhoneDigits] = React.useState<string>(() => {
        const initial = phone !== undefined && phone !== null ? String(phone) : '';
        let d = initial.replace(/\D/g, '');
        // Si viene con prefijo país (56 / +56), lo removemos antes de limitar a 9
        if (d.startsWith('56')) {
            d = d.slice(2);
        }
        return d.slice(0, 9);
    });
    const navigation = useNavigation();

    // Validaciones simples
    const nameSuccess = (nameValue ?? '').trim().length > 0;
    const lastNameSuccess = (lastNameValue ?? '').trim().length > 0;

    // Formatea a "+56 9 9876 5443" progresivamente según la cantidad de dígitos
    const formatPhoneCL = (digits: string) => {
        const d = (digits || '').replace(/\D/g, '').slice(0, 9);
        if (d.length === 0) return '';
        const first = d.slice(0, 1); // primer dígito (usualmente 9)
        const middle = d.slice(1, 5); // siguientes 4
        const last = d.slice(5, 9); // últimos 4
        let out = `+56 ${first}`;
        if (middle.length) out += ` ${middle}`;
        if (last.length) out += ` ${last}`;
        return out;
    };

    // Handler: permite solo dígitos y máximo 9 (guardamos solo dígitos)
    const handlePhoneChange = (text: string) => {
        let digitsOnly = text.replace(/\D/g, '');
        // Ignoramos prefijo país si el usuario pega/escribe "+56" o "56"
        if (digitsOnly.startsWith('56')) {
            digitsOnly = digitsOnly.slice(2);
        }
        setPhoneDigits(digitsOnly.slice(0, 9));
    };

    const formattedPhone = formatPhoneCL(phoneDigits);

    return(
        <LoadingContainer loading={loading} >
        <View style={[styles.container, {paddingBottom: insets.bottom}]}>
            <AppBar
                title="Editar Perfil"
                onBack={()=> navigation.goBack()}
            />
            <View style={{flex: 1, padding: 16, justifyContent: "space-between", alignItems: "center"}}>
                <View style={{paddingTop: 8, width:"100%"}}>
                    <View style={{width: "100%", alignItems: "center"}}>
                        <Avatar
                        image={image}
                        radius={52}
                        editEnabled={false}
                    />
                    </View>
                    <View style={{width: "100%", alignItems: "flex-start", paddingTop: 16}}>
                        <Text style={{fontFamily: "Roboto_400Regular", letterSpacing: 0.1}}>Mis datos personales</Text>
                    </View>
                    <TextInput value={nameValue} onChangeText={(text) => setNameValue(text.replace(/[0-9]/g, ''))} label="Nombre *" success={nameSuccess} />
                    <TextInput value={lastNameValue} onChangeText={(text) => setLastNameValue(text.replace(/[0-9]/g, ''))} label="Apellido *" success={lastNameSuccess}
                               style={{marginTop: 8}}/>
                    <TextInput value={docValue} disabled={true} onChangeText={setDocValue} label="N° de documento *"
                               style={{marginTop: 8}}/>
                    <TextInput value={mailValue} disabled={true} onChangeText={setMailValue}
                               label="Correo electronico *" style={{marginTop: 16}}/>
                    <TextInput
                        value={formattedPhone}
                        onChangeText={handlePhoneChange}
                        success={phoneDigits.length === 9}
                        label="Telefono *"
                        maxLength={15}
                        style={{marginTop: 8}}
                    />
                </View>
                <Button
                    fullWidth
                    title={"Guardar cambios"}
                    onPress={async ()=>{
                        const names = (nameValue || '').trim();
                        const surnames = (lastNameValue || '').trim();
                        const digits = (phoneDigits || '').replace(/\D/g, '').slice(0,9);

                        if (!names || !surnames) {
                            showSnackbar('Por favor completa Nombre y Apellido.');
                            return;
                        }
                        if (digits.length !== 9) {
                            showSnackbar('Ingresa un teléfono celular chileno de 9 dígitos.');
                            return;
                        }

                        const ok = await updateUser({ names, surnames, phone: digits });
                        if (ok) {
                            showSnackbar('Tus datos fueron guardados correctamente.');
                            navigation.goBack(); // si se desea volver automáticamente
                        } else {
                            showSnackbar('No fue posible actualizar tus datos. Intenta nuevamente.');
                        }
                    }}
                />
            </View>
        </View>
        </LoadingContainer>
    )
}

export default EditProfileScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: ColorManager.onPrimary,
    }
})
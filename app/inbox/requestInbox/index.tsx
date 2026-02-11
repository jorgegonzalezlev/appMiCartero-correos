import Appbar from "@/components/ui/molecules/appbar";
import { Button } from "@/components/ui/atoms/MerkenButton";
import { TextInput } from "@/components/ui/atoms/MerkenInput";
import { AutocompleteInput } from "@/components/ui/molecules/AutoComplete";
import LoadingContainer from "@/components/ui/molecules/loadingContainer";
import React from "react";
import { Keyboard, ScrollView, Text, TouchableWithoutFeedback, View } from "react-native";

type RequestInboxScreenProps = {
  // values
  nombre: string;
  apellido: string;
  comuna: string;
  email: string;
  telefono: string;
  // flags
  nombreOk: boolean;
  apellidoOk: boolean;
  comunaOk: boolean;
  emailOk: boolean;
  telefonoOk: boolean;
  isValid: boolean;
  // data
  communes: any[];
  communesLoading: boolean;
  submitting: boolean;
  // handlers
  onNombreChange: (v: string) => void;
  onApellidoChange: (v: string) => void;
  onComunaChange: (v: string) => void;
  onComunaSelect: (v: any) => void;
  onEmailChange: (v: string) => void;
  onTelefonoChange: (v: string) => void;
  onSubmit: () => void;
  onBack: () => void;
  // layout
  insetBottom: number;
  insetLeft: number;
  insetRight: number;
};

const RequestInboxScreen = ({
  nombre,
  apellido,
  comuna,
  email,
  telefono,
  nombreOk,
  apellidoOk,
  comunaOk,
  emailOk,
  telefonoOk,
  isValid,
  communes,
  communesLoading,
  submitting,
  onNombreChange,
  onApellidoChange,
  onComunaChange,
  onComunaSelect,
  onEmailChange,
  onTelefonoChange,
  onSubmit,
  onBack,
  insetBottom,
  insetLeft,
  insetRight,
}: RequestInboxScreenProps) => {
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <LoadingContainer loading={submitting}>
        <View
          style={{
            flex: 1,
            paddingBottom: insetBottom,
            paddingStart: insetLeft,
            paddingEnd: insetRight,
          }}
        >
          <Appbar title={"Casillas postales"} onBack={onBack} />

          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={{ fontSize: 16, fontWeight: "500", marginBottom: 8 }}>
              Solicitar casilla
            </Text>
            <Text style={{ fontSize: 12, color: "#666", marginBottom: 24 }}>
              (*) Campos obligatorios
            </Text>

            <View style={{ marginBottom: 24 }}>
              <TextInput
                label="Nombre *"
                placeholder="Nombre *"
                value={nombre}
                onChangeText={(text) => onNombreChange(text.replace(/[0-9]/g, ''))}
                success={nombreOk}
              />
            </View>

            <View style={{ marginBottom: 24 }}>
              <TextInput
                label="Apellido *"
                placeholder="Apellido *"
                value={apellido}
                onChangeText={(text) => onApellidoChange(text.replace(/[0-9]/g, ''))}
                success={apellidoOk}
              />
            </View>

            <View style={{ marginBottom: 24 }}>
              <AutocompleteInput
                label="Comuna *"
                placeholder="Comuna *"
                value={comuna}
                onChangeText={onComunaChange}
                success={comunaOk}
                data={communes}
                minChars={2}
                helperText={communesLoading ? "Buscando comunas..." : undefined}
                onItemSelect={onComunaSelect}
              />
            </View>

            <View style={{ marginBottom: 24 }}>
              <TextInput
                label="Email *"
                placeholder="Email *"
                value={email}
                onChangeText={onEmailChange}
                success={emailOk && email.length > 0}
              />
            </View>

            <View style={{ marginBottom: 24 }}>
              <TextInput
                label="Teléfono *"
                placeholder="Teléfono *"
                value={telefono}
                onChangeText={onTelefonoChange}
                success={telefonoOk}
              />
            </View>
          </ScrollView>

          <View style={{ padding: 16 }}>
            <Button text="Enviar solicitud" onPress={onSubmit} disabled={!isValid || submitting} />
          </View>
        </View>
      </LoadingContainer>
    </TouchableWithoutFeedback>
  );
};

export default RequestInboxScreen;
import Appbar from "@/components/ui/molecules/appbar";
import { useNavigation } from "expo-router";
import React from "react";
import {
    FlatList,
    Keyboard,
    ScrollView,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from "react-native";
import { Button } from "@/components/ui/atoms/MerkenButton";
import { TextInput } from "@/components/ui/atoms/MerkenInput";
import { AutocompleteInput } from "@/components/ui/molecules/AutoComplete";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

interface AddInboxScreenProps {
  alias: string;
  aliasSuccess: boolean;
  onAliasChange: (value: string) => void;
  commune: string;
  communeSuccess: boolean;
  onCommuneChange: (value: string) => void;
  onCommuneSelect: (value: string) => void;
  showCommuneList: boolean;
  communes: any[];
  communesLoading: boolean;
  branches: any[];
  branchesLoading: boolean;
  branch: string;
  branchSuccess: boolean;
  onBranchChange: () => void;
  onBranchSelect: (branch: string, postalCode: string) => void;
  showBranchList: boolean;
  mailboxNumber: string;
  mailboxNumberSuccess: boolean;
  onMailboxNumberChange: (value: string) => void;
  phone: string;
  phoneSuccess: boolean;
  phoneError: boolean;
  onPhoneChange: (value: string) => void;
  postalCode: string;
  onSaveMailbox: () => void;
  onDismissLists: () => void;
}

export default function AddInboxScreen({
  alias,
  aliasSuccess,
  onAliasChange,
  commune,
  communeSuccess,
  onCommuneChange,
  onCommuneSelect,
  showCommuneList,
  communes,
  communesLoading,
  branches,
  branchesLoading,
  branch,
  branchSuccess,
  onBranchChange,
  onBranchSelect,
  showBranchList,
  mailboxNumber,
  mailboxNumberSuccess,
  onMailboxNumberChange,
  phone,
  phoneSuccess,
  phoneError,
  onPhoneChange,
  postalCode,
  onSaveMailbox,
  onDismissLists,
}: AddInboxScreenProps) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const isFormValid =
    aliasSuccess &&
    communeSuccess &&
    branchSuccess &&
    mailboxNumberSuccess &&
    phoneSuccess &&
    postalCode !== "";

  const renderCommuneItem = ({ item }: { item: { name: string; region: string } }) => (
    <TouchableOpacity
      onPress={() => onCommuneSelect(item.name)}
      style={{
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#E0E0E0",
      }}
    >
      <Text style={{ fontSize: 16, fontWeight: "400" }}>{item.name}</Text>
      <Text style={{ fontSize: 12, color: "#666", marginTop: 4 }}>
        {item.region}
      </Text>
    </TouchableOpacity>
  );

  const renderBranchItem = ({
    item,
  }: {
    item: { name: string; postalCode: string; region: string };
  }) => (
    <TouchableOpacity
      onPress={() => onBranchSelect(item.name, item.postalCode)}
      style={{
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#E0E0E0",
      }}
    >
      <Text style={{ fontSize: 16, fontWeight: "400" }}>{item.name}</Text>
      <Text style={{ fontSize: 12, color: "#666", marginTop: 4 }}>
        {item.region}
      </Text>
    </TouchableOpacity>
  );

  return (
    <TouchableWithoutFeedback
      onPress={() => {
        Keyboard.dismiss();
        onDismissLists();
      }}
    >
      <View
        style={{
          flex: 1,
          paddingBottom: insets.bottom,
          paddingStart: insets.left,
          paddingEnd: insets.right,
        }}
      >
        <Appbar title={"Casillas postales"} onBack={navigation.goBack} />

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16 }}
          keyboardShouldPersistTaps="handled"
        >
          <Text
            style={{
              fontSize: 16,
              fontWeight: "500",
              marginBottom: 8,
            }}
          >
            Agregar casilla
          </Text>

          <Text style={{ fontSize: 12, color: "#666", marginBottom: 24 }}>
            (*) Campos obligatorios
          </Text>

          <View style={{ marginBottom: 24 }}>
            <TextInput
              label="Alias de casilla *"
              placeholder="Ingresa el alias de la casilla postal"
              value={alias}
              onChangeText={onAliasChange}
              success={aliasSuccess}
              trailing={aliasSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
            />
          </View>

          <View style={{ marginBottom: 24 }}>
            <AutocompleteInput
              label="Comuna *"
              placeholder="Selecciona una comuna"
              value={commune}
              onChangeText={onCommuneChange}
              success={communeSuccess}
              trailing={communeSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
              disabled={!aliasSuccess}
              data={communes}
              minChars={2}
              helperText={communesLoading ? "Buscando comunas..." : undefined}
              onItemSelect={(item: any) =>
                onCommuneSelect(
                  (item && (item.nombre ?? item.name)) || String(item)
                )
              }
            />
          </View>

          <View style={{ marginBottom: 24 }}>
            <AutocompleteInput
              label="Sucursal *"
              placeholder="Selecciona una sucursal"
              value={branch}
              onChangeText={() => {}}
              success={branchSuccess}
              trailing={branchSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
              disabled={!communeSuccess}
              data={communeSuccess ? branches : []}
              minChars={0}
              helperText={branchesLoading && communeSuccess ? "Cargando sucursales..." : undefined}
              onItemSelect={(item: any) =>
                onBranchSelect(
                  (item && (item.nombre ?? item.name)) || String(item),
                  (item && (item.codPostal ?? item.postalCode)) || ""
                )
              }
            />
          </View>

          <View style={{ marginBottom: 24 }}>
            <TextInput
              label="Número de casilla *"
              placeholder="Ej: 19A"
              value={mailboxNumber}
              onChangeText={onMailboxNumberChange}
              success={mailboxNumberSuccess}
              trailing={mailboxNumberSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
              disabled={!branchSuccess}
            />
          </View>

          <View style={{ marginBottom: 24 }}>
            <TextInput
              label="Teléfono *"
              placeholder="Ej: 9 8500 0000"
              value={phone}
              onChangeText={onPhoneChange}
              leadingIcon="phone"
              success={phoneSuccess}
              error={phoneError}
              helperText={phoneError ? 'Debe ingresar un número telefónico válido' : undefined}
              trailing={phoneSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
              disabled={!mailboxNumberSuccess}
            />
          </View>

          {postalCode && (
            <View
              style={{
                backgroundColor: "#E3F2FD",
                borderRadius: 8,
                padding: 16,
                marginBottom: 24,
              }}
            >
              <Text style={{ fontSize: 14 }}>
                El código postal es{" "}
                <Text style={{ fontWeight: "700" }}>{postalCode}</Text>
              </Text>
            </View>
          )}

          <View style={{ marginBottom: 40 }}>
            <Button
              text="Agregar casilla"
              onPress={onSaveMailbox}
              disabled={!isFormValid}
            />
          </View>
        </ScrollView>
      </View>
    </TouchableWithoutFeedback>
  );
}

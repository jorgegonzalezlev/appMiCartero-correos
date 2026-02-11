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
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface EditInboxScreenProps {
  alias: string;
  aliasSuccess: boolean;
  onAliasChange: (value: string) => void;
  commune: string;
  communeSuccess: boolean;
  onCommuneChange: (value: string) => void;
  onCommuneSelect: (value: string) => void;
  showCommuneList: boolean;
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
  onPhoneChange: (value: string) => void;
  postalCode: string;
  onSaveMailbox: () => void;
  onDismissLists: () => void;
  hasChanges: boolean;
}

export default function EditInboxScreen({
  alias,
  aliasSuccess,
  onAliasChange,
  commune,
  communeSuccess,
  onCommuneChange,
  onCommuneSelect,
  showCommuneList,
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
  onPhoneChange,
  postalCode,
  onSaveMailbox,
  onDismissLists,
  hasChanges,
}: EditInboxScreenProps) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const communeList = [
    { name: "SANTIAGO", region: "Región Metropolitana" },
    { name: "PROVIDENCIA", region: "Región Metropolitana" },
    { name: "LAS CONDES", region: "Región Metropolitana" },
    { name: "VITACURA", region: "Región Metropolitana" },
    { name: "LA REINA", region: "Región Metropolitana" },
  ];

  const branchList = [
    { name: "Sucursal Santiago Centro", postalCode: "8320000", region: "Región Metropolitana" },
    { name: "Sucursal Providencia", postalCode: "7500000", region: "Región Metropolitana" },
    { name: "Sucursal Las Condes", postalCode: "7550000", region: "Región Metropolitana" },
  ];

  const filteredCommunes = communeList.filter((c) =>
    c.name.toLowerCase().includes(commune.toLowerCase())
  );

  const filteredBranches = branchList.filter((b) =>
    b.name.toLowerCase().includes(branch.toLowerCase())
  );

  const isFormValid =
    (aliasSuccess &&
    communeSuccess &&
    branchSuccess &&
    mailboxNumberSuccess &&
    phoneSuccess &&
    postalCode !== "") &&
    hasChanges;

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
            Editar casilla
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
            />
          </View>

          <View style={{ marginBottom: 24 }}>
            <TextInput
              label="Comuna *"
              placeholder="Selecciona una comuna"
              value={commune}
              onChangeText={onCommuneChange}
              success={communeSuccess}
            />
            {showCommuneList && filteredCommunes.length > 0 && (
              <View
                style={{
                  backgroundColor: "#FFF",
                  borderRadius: 4,
                  elevation: 4,
                  marginTop: 4,
                  maxHeight: 250,
                }}
              >
                <FlatList
                  data={filteredCommunes}
                  renderItem={renderCommuneItem}
                  keyExtractor={(item) => item.name}
                  nestedScrollEnabled
                />
              </View>
            )}
          </View>

          <View style={{ marginBottom: 24 }}>
            <TouchableOpacity
              onPress={communeSuccess ? onBranchChange : undefined}
              disabled={!communeSuccess}
            >
              <TextInput
                label="Sucursal *"
                placeholder="Selecciona una sucursal"
                value={branch}
                onChangeText={() => {}}
                success={branchSuccess}
                disabled={!communeSuccess}
              />
            </TouchableOpacity>
            {showBranchList && filteredBranches.length > 0 && (
              <View
                style={{
                  backgroundColor: "#FFF",
                  borderRadius: 4,
                  elevation: 4,
                  marginTop: 4,
                  maxHeight: 250,
                }}
              >
                <FlatList
                  data={filteredBranches}
                  renderItem={renderBranchItem}
                  keyExtractor={(item) => item.name}
                  nestedScrollEnabled
                />
              </View>
            )}
          </View>

          <View style={{ marginBottom: 24 }}>
            <TextInput
              label="Número de casilla *"
              placeholder="Ej: 19A"
              value={mailboxNumber}
              onChangeText={onMailboxNumberChange}
              success={mailboxNumberSuccess}
            />
          </View>

          <View style={{ marginBottom: 24 }}>
            <TextInput
              label="Teléfono *"
              placeholder="Ej: 9 8500 0000"
              value={phone}
              onChangeText={onPhoneChange}
              success={phoneSuccess}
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
              text="Editar casilla"
              onPress={onSaveMailbox}
              disabled={!isFormValid}
            />
          </View>
        </ScrollView>
      </View>
    </TouchableWithoutFeedback>
  );
}

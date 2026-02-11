import EditInboxScreen from "@/app/inbox/editInbox/index";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import useMailboxesStore from "@/stores/mailboxes/mailboxes";
import { Alert } from "react-native";

export default function EditInboxLayout() {
  const router = useRouter();
  const { showSnackbar } = useSnackbar();
  const params = useLocalSearchParams();

  const [alias, setAlias] = useState("");
  const [aliasSuccess, setAliasSuccess] = useState(true);

  const [commune, setCommune] = useState("");
  const [communeSuccess, setCommuneSuccess] = useState(true);
  const [showCommuneList, setShowCommuneList] = useState(false);

  const [branch, setBranch] = useState("");
  const [branchSuccess, setBranchSuccess] = useState(true);
  const [showBranchList, setShowBranchList] = useState(false);

  const [mailboxNumber, setMailboxNumber] = useState("");
  const [mailboxNumberSuccess, setMailboxNumberSuccess] = useState(true);

  const [phone, setPhone] = useState("");
  const [phoneSuccess, setPhoneSuccess] = useState(true);

  const [postalCode, setPostalCode] = useState("");
  const [hasChanges, setHasChanges] = useState(false);

  const mailboxes = useMailboxesStore((s) => s.mailboxes);

  useEffect(() => {
    const rawId = params?.id ?? params?.mailboxId ?? params?.mailbox_id;
    if (rawId && mailboxes.length > 0) {
      const mailbox = mailboxes.find((m) => String(m.id) === String(rawId));
      if (mailbox) {
        setAlias(mailbox.address_name || "");
        setCommune(mailbox.commune || "");
        setBranch(mailbox.office_name || mailbox.cod_office || "");
        setMailboxNumber(mailbox.mailbox_number || "");
        setPhone(mailbox.phone || "");
        setPostalCode(mailbox.postalCode || "");
        
        // Inicializar validaciones como exitosas si tienen datos
        setAliasSuccess(!!mailbox.address_name && mailbox.address_name.length >= 3);
        setCommuneSuccess(!!mailbox.commune);
        setBranchSuccess(!!mailbox.office_name || !!mailbox.cod_office);
        setMailboxNumberSuccess(!!mailbox.mailbox_number);
        setPhoneSuccess(!!mailbox.phone && mailbox.phone.replace(/\D/g, "").length >= 9);
        setHasChanges(false);
      }
    }
  }, [params, mailboxes]);

  const handleAliasChange = (value: string) => {
    const filteredValue = value.replace(/[0-9]/g, "");
    setAlias(filteredValue);
    setAliasSuccess(filteredValue.length >= 3);
    setHasChanges(true);
  };

  const handleCommuneChange = (value: string) => {
    setCommune(value);
    setCommuneSuccess(false);
    setShowCommuneList(value.length > 2);
    setHasChanges(true);

    setBranch("");
    setBranchSuccess(false);
    setPostalCode("");
  };

  const handleCommuneSelect = (selectedCommune: string) => {
    setCommune(selectedCommune);
    setCommuneSuccess(true);
    setShowCommuneList(false);
    setHasChanges(true);
  };

  const handleBranchChange = () => {
    setShowBranchList(true);
  };

  const handleBranchSelect = (selectedBranch: string, postalCode: string) => {
    setBranch(selectedBranch);
    setBranchSuccess(true);
    setShowBranchList(false);
    setPostalCode(postalCode);
    setHasChanges(true);
  };

  const handleMailboxNumberChange = (value: string) => {
    setMailboxNumber(value);
    setMailboxNumberSuccess(value.length > 0);
    setHasChanges(true);
  };

  const handlePhoneChange = (value: string) => {
    setPhone(value);
    const digitsOnly = value.replace(/\D/g, "");
    setPhoneSuccess(digitsOnly.length >= 9);
    setHasChanges(true);
  };

  const handleSaveMailbox = async () => {
    try {
      // Obtener id desde parámetros de la ruta
      const rawId = (params as any)?.id ?? (params as any)?.mailboxId ?? (params as any)?.mailbox_id;
      if (!rawId) {
        Alert.alert("Falta identificador", "No se encontró el id de la casilla para actualizar.");
        return;
      }

      const digitsPhone = phone.replace(/\D/g, "");

      // Cargar solo campos que estamos editando (update acepta parciales)
      const payload: any = {
        id: isNaN(Number(rawId)) ? String(rawId) : Number(rawId),
        address_name: alias,
        commune: commune,
        office_name: branch,
        mailbox_number: mailboxNumber,
        phone: digitsPhone,
        postalCode: postalCode,
      };

      // Limpiar undefined por si acaso
      Object.keys(payload).forEach((k) => {
        const key = k as keyof UpdateMailboxPayload;
        if (payload[key] === undefined) delete payload[key];
      });

      await useMailboxesStore.getState().updateMailbox(payload);
      Alert.alert("Casilla actualizada", "Tu casilla fue actualizada correctamente.");
      router.back();
    } catch (e: any) {
      console.error("Error actualizando casilla", e);
      Alert.alert(
        "No se pudo actualizar",
        e?.message ? String(e.message) : "Inténtalo nuevamente más tarde."
      );
    }
  };

  const handleDismissLists = () => {
    setShowCommuneList(false);
    setShowBranchList(false);
  };

  return (
    <EditInboxScreen
      alias={alias}
      aliasSuccess={aliasSuccess}
      onAliasChange={handleAliasChange}
      commune={commune}
      communeSuccess={communeSuccess}
      onCommuneChange={handleCommuneChange}
      onCommuneSelect={handleCommuneSelect}
      showCommuneList={showCommuneList}
      branch={branch}
      branchSuccess={branchSuccess}
      onBranchChange={handleBranchChange}
      onBranchSelect={handleBranchSelect}
      showBranchList={showBranchList}
      mailboxNumber={mailboxNumber}
      mailboxNumberSuccess={mailboxNumberSuccess}
      onMailboxNumberChange={handleMailboxNumberChange}
      phone={phone}
      phoneSuccess={phoneSuccess}
      onPhoneChange={handlePhoneChange}
      postalCode={postalCode}
      onSaveMailbox={handleSaveMailbox}
      onDismissLists={handleDismissLists}
      hasChanges={hasChanges}
    />
  );
}

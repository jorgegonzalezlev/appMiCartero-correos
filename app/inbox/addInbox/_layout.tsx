import AddInboxScreen from "@/app/inbox/addInbox/index";
import { useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { usePredictCommunes } from "@/hooks/usePredictCommunes";
import useOfficesStore from "@/stores/offices/offices";
import { Alert } from "react-native";
import useMailboxesStore from "@/stores/mailboxes/mailboxes";

export default function AddInboxLayout() {
  const router = useRouter();
  const { showSnackbar } = useSnackbar();

  const [alias, setAlias] = useState("");
  const [aliasSuccess, setAliasSuccess] = useState(false);

  const [commune, setCommune] = useState("");
  const [communeSuccess, setCommuneSuccess] = useState(false);
  const [showCommuneList, setShowCommuneList] = useState(false);

  const [branch, setBranch] = useState("");
  const [branchSuccess, setBranchSuccess] = useState(false);
  const [showBranchList, setShowBranchList] = useState(false);

  const [mailboxNumber, setMailboxNumber] = useState("");
  const [mailboxNumberSuccess, setMailboxNumberSuccess] = useState(false);

  const [phone, setPhone] = useState("");
  const [phoneSuccess, setPhoneSuccess] = useState(false);
  const [phoneError, setPhoneError] = useState(false);

  const [postalCode, setPostalCode] = useState("");
  const [selectedOffice, setSelectedOffice] = useState<any>(null);

  // Hook de comunas (Autocomplete)
  const { communes, loading: communesLoading } = usePredictCommunes(commune, { minChars: 2 });

  // Store de sucursales (oficinas)
  const offices = useOfficesStore((s) => s.offices);
  const officesLoading = useOfficesStore((s) => s.loading);
  const getOffices = useOfficesStore((s) => s.getOffices);

  // Carga inicial de sucursales
  useEffect(() => {
    if (!offices || offices.length === 0) {
      void getOffices();
    }
  }, []);

  // Filtrar sucursales por comuna seleccionada
  const branches = useMemo(() => {
    const c = commune?.trim().toLowerCase();
    if (!c) return [] as any[];
    return (offices || []).filter((o) => (o?.comuna || "").toLowerCase() === c);
  }, [offices, commune]);

  const handleAliasChange = (value: string) => {
    const filteredValue = value.replace(/[0-9]/g, "");
    setAlias(filteredValue);
    // Alias válido sólo si es mayor a 3 caracteres
    setAliasSuccess(filteredValue.length > 3);

    // Si alias no es válido (<= 3), limpiar en cascada
    if (filteredValue.length <= 3) {
      setCommune("");
      setCommuneSuccess(false);
      setBranch("");
      setBranchSuccess(false);
      setSelectedOffice(null);
      setMailboxNumber("");
      setMailboxNumberSuccess(false);
      setPhone("");
      setPhoneSuccess(false);
      setPostalCode("");
    }
  };

  const handleCommuneChange = (value: string) => {
    setCommune(value);
    setCommuneSuccess(true);
    setShowCommuneList(value.length > 2);

    setBranch("");
    setBranchSuccess(false);
    setSelectedOffice(null);
    setMailboxNumber("");
    setMailboxNumberSuccess(false);
    setPhone("");
    setPhoneSuccess(false);
    setPostalCode("");
  };

  const handleCommuneSelect = (selectedCommune: string) => {
    setCommune(selectedCommune);
    setCommuneSuccess(true);
    setShowCommuneList(false);
  };

  const handleBranchChange = () => {
    setShowBranchList(true);
  };

  const handleBranchSelect = (selectedBranch: string, postalCode: string) => {
    setBranch(selectedBranch);
    setBranchSuccess(true);
    setShowBranchList(false);
    setPostalCode(postalCode);
    // Intentar encontrar y guardar la oficina seleccionada para usar sus datos al guardar
    try {
      const office = (branches || []).find((o: any) => {
        const name = o?.nombre ?? o?.name ?? o?.identificador ?? "";
        const pc = o?.codPostal ?? o?.postalCode ?? "";
        return String(name) === String(selectedBranch) && String(pc) === String(postalCode);
      }) || (branches || []).find((o: any) => {
        // fallback por nombre solamente
        const name = o?.nombre ?? o?.name ?? o?.identificador ?? "";
        return String(name) === String(selectedBranch);
      });
      setSelectedOffice(office || null);
    } catch {
      setSelectedOffice(null);
    }
  };

  const handleMailboxNumberChange = (value: string) => {
    setMailboxNumber(value);
    // Éxito si contiene al menos un dígito
    setMailboxNumberSuccess(/\d/.test(value));

    if (value.length === 0) {
      setPhone("");
      setPhoneSuccess(false);
    }
  };

  const handlePhoneChange = (value: string) => {
    const formatted = formatClPhoneVisual(value);
    setPhone(formatted);
  };

  const handleSaveMailbox = async () => {
    // Construir payload según especificación del servicio
    const office = selectedOffice || (branches || []).find((o: any) => (o?.nombre ?? o?.name) === branch) || null;
    const regionCode = office?.codRegion ?? office?.region ?? "";
    const lat = office?.latitud != null ? parseFloat(String(office.latitud)) : undefined;
    const lng = office?.longitud != null ? parseFloat(String(office.longitud)) : undefined;
    const digitsPhone = phone.replace(/\D/g, "").replace(/^56/, "").replace(/^0/, "").replace(/^9/, "").slice(0, 8);
    const finalPhone = digitsPhone ? `569${digitsPhone}` : "";

    const payload: any = {
      address_name: alias,
      region: regionCode,
      commune: commune,
      address_street: office?.calle ?? "",
      address_number: office?.numeracion ?? "",
      postalCode: postalCode,
      postalCode_commune: commune,
      cod_office: office?.codSucursal ?? "",
      latitude: typeof lat === "number" && !Number.isNaN(lat) ? lat : undefined,
      longitude: typeof lng === "number" && !Number.isNaN(lng) ? lng : undefined,
      mailbox_number: mailboxNumber,
      office_id: office?.codSucursal ?? "",
      idAddress_list: 3,
      phone: finalPhone,
      office_name: office?.nombre ?? branch,
    };

    // Limpia claves undefined para no enviar basura
    Object.keys(payload).forEach((k) => payload[k] === undefined && delete payload[k]);

    try {
      await useMailboxesStore.getState().addMailbox(payload);
      Alert.alert("Casilla creada", "Tu casilla fue creada correctamente.");
      router.back();
    } catch (e: any) {
      console.error("Error creando casilla", e);
      showSnackbar(e?.message ? String(e.message) : "Inténtalo nuevamente más tarde.");
    }
  };

  const handleDismissLists = () => {
    setShowCommuneList(false);
    setShowBranchList(false);
  };

  // Helper local: Formato visual teléfono Chile "+56 9 XXXX XXXX"
  const formatClPhoneVisual = (input: string): string => {
    const digits = (input || '').replace(/\D/g, '');
    if (digits.length === 0) return '';
    let rest = digits;
    if (rest.startsWith('56')) rest = rest.slice(2);
    if (rest.startsWith('0')) rest = rest.slice(1);
    if (rest.startsWith('9')) rest = rest.slice(1);
    rest = rest.slice(0, 8);
    const part1 = rest.slice(0, 4);
    const part2 = rest.slice(4, 8);
    let visual = '+56 9';
    if (part1) visual += ` ${part1}`;
    if (part2) visual += ` ${part2}`;
    return visual;
  };

  // Validación de teléfono: éxito cuando hay 8 dígitos locales (después del 9)
  useEffect(() => {
    const localDigits = phone.replace(/\D/g, '').replace(/^56/, '').replace(/^0/, '').replace(/^9/, '').slice(0, 8);
    const isValid = localDigits.length === 8;
    setPhoneSuccess(isValid);
    setPhoneError(!isValid && phone.length > 0);
  }, [phone]);

  return (
    <AddInboxScreen
      alias={alias}
      aliasSuccess={aliasSuccess}
      onAliasChange={handleAliasChange}
      commune={commune}
      communeSuccess={communeSuccess}
      onCommuneChange={handleCommuneChange}
      onCommuneSelect={handleCommuneSelect}
      showCommuneList={showCommuneList}
      communes={communes}
      communesLoading={communesLoading}
      branches={branches}
      branchesLoading={officesLoading}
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
      phoneError={phoneError}
      onPhoneChange={handlePhoneChange}
      postalCode={postalCode}
      onSaveMailbox={handleSaveMailbox}
      onDismissLists={handleDismissLists}
    />
  );
}

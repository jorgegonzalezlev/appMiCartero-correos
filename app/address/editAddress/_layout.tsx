import EditAddressScreen from "@/app/address/editAddress/index";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import useAddressesStore, { UpdateAddressPayload } from "@/stores/addresses/addresses";
import { getPostalCode, extractPostalCode } from "@/common/services/postalCode";

export default function EditAddressLayout() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const [alias, setAlias] = useState("");
  const [aliasSuccess, setAliasSuccess] = useState(true);

  const [commune, setCommune] = useState("");
  const [communeSuccess, setCommuneSuccess] = useState(true);

  const [street, setStreet] = useState("");
  const [streetSuccess, setStreetSuccess] = useState(true);

  const [streetNumber, setStreetNumber] = useState("");
  const [streetNumberSuccess, setStreetNumberSuccess] = useState(true);

  const [houseApartment, setHouseApartment] = useState("");
  const [houseApartmentSuccess, setHouseApartmentSuccess] = useState(false);

  const [phone, setPhone] = useState("");
  const [phoneSuccess, setPhoneSuccess] = useState(true);

  const [reference, setReference] = useState("");
  const [referenceSuccess, setReferenceSuccess] = useState(false);

  const [postalCode, setPostalCode] = useState("");
  const [hasChanges, setHasChanges] = useState(false);
  // Flag para distinguir selección desde el Autocomplete vs. tipeo manual
  const isSelectingCommune = useRef(false);
  // Flag para distinguir selección de calle desde Autocomplete vs. tipeo manual
  const isSelectingStreet = useRef(false);

  // Precargar datos desde parámetros de navegación (solo una vez al montar)
  useEffect(() => {
    const getString = (v: any): string =>
      Array.isArray(v) ? (v[0] ?? "") : (v ?? "");

    const initialAlias = getString((params as any).alias);
    const initialCommune = getString((params as any).commune);
    const initialStreet = getString((params as any).street);
    const initialStreetNumber = getString((params as any).streetNumber);
    const initialHouseApartment = getString((params as any).houseApartment);
    const initialPhone = getString((params as any).phone);
    const initialReference = getString((params as any).reference);
    const initialPostalCode = getString((params as any).postalCode);

    if (initialAlias) setAlias(initialAlias);
    setAliasSuccess(initialAlias.length >= 3 || initialAlias.length === 0 ? initialAlias.length >= 3 : false);

    if (initialCommune) setCommune(initialCommune);
    setCommuneSuccess(!!initialCommune);

    if (initialStreet) setStreet(initialStreet);
    setStreetSuccess(!!initialStreet);

    if (initialStreetNumber) setStreetNumber(initialStreetNumber);
    setStreetNumberSuccess(!!initialStreetNumber);

    if (initialHouseApartment) setHouseApartment(initialHouseApartment);
    setHouseApartmentSuccess(!!initialHouseApartment);

    if (initialPhone) setPhone(formatClPhoneVisual(initialPhone));
    // Validación: exactamente 8 dígitos locales
    {
      const localDigits = initialPhone.replace(/\D/g, '').replace(/^56/, '').replace(/^0/, '').replace(/^9/, '').slice(0, 8);
      setPhoneSuccess(localDigits.length === 8 || initialPhone.length === 0 ? localDigits.length === 8 : false);
    }

    if (initialReference) setReference(initialReference);
    setReferenceSuccess(!!initialReference);

    if (initialPostalCode) setPostalCode(initialPostalCode);

    // Al precargar, aún no hay cambios del usuario
    setHasChanges(false);
  }, []);

  // Helper: Formato visual teléfono Chile "+56 9 XXXX XXXX"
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

  const handleAliasChange = (value: string) => {
    const filteredValue = value.replace(/[0-9]/g, "");
    setAlias(filteredValue);
    setAliasSuccess(filteredValue.length >= 3);
    setHasChanges(true);
  };

  const handleCommuneChange = (value: string) => {
    // Si el cambio viene de una selección del Autocomplete, no limpiar el resto
    if (isSelectingCommune.current) {
      setCommune(value);
      // No tocar success ni limpiar campos aquí; handleCommuneSelect ya lo hace
      return;
    }

    // Tipeo manual: comportarse como antes
    setCommune(value);
    setCommuneSuccess(false);
    setHasChanges(true);

    setStreet("");
    setStreetSuccess(false);
    setStreetNumber("");
    setStreetNumberSuccess(false);
    setPostalCode("");
  };

  const handleCommuneSelect = (selectedCommune: string) => {
    // Marcar que el próximo onChangeText proviene de una selección
    isSelectingCommune.current = true;
    setCommune(selectedCommune);
    setCommuneSuccess(true);
    setHasChanges(true);
    // Liberar la marca en el siguiente tick para permitir tipeo normal
    setTimeout(() => {
      isSelectingCommune.current = false;
    }, 0);
  };

  const handleStreetChange = (value: string) => {
    // Si el cambio viene de una selección del Autocomplete, no invalidar ni limpiar dependencias
    if (isSelectingStreet.current) {
      setStreet(value);
      // No tocar success ni limpiar campos aquí; handleStreetSelect ya lo hace
      return;
    }

    // Tipeo manual
    setStreet(value);
    setStreetSuccess(value.length > 0);
    setHasChanges(true);

    setStreetNumber("");
    setStreetNumberSuccess(false);
    setPostalCode("");
  };

  const handleStreetSelect = (selectedStreet: string) => {
      console.log("handleStreetSelect", selectedStreet);
    // Marcar que el próximo onChangeText proviene de una selección
    isSelectingStreet.current = true;
    setStreet(selectedStreet);
    setStreetSuccess(true);
    setHasChanges(true);
    // Liberar la marca en el siguiente tick para permitir tipeo normal
    setTimeout(() => {
      isSelectingStreet.current = false;
    }, 0);
  };

  const handleStreetNumberChange = (value: string) => {
    setStreetNumber(value);
    setStreetNumberSuccess(value.length > 0);
    setHasChanges(true);

    if (value.length > 0) {
      requestPostalCode(commune, street, value);
    } else {
      setPostalCode("");
    }
  };

  const handleHouseApartmentChange = (value: string) => {
    setHouseApartment(value);
    setHouseApartmentSuccess(value.length > 0);
    setHasChanges(true);
  };

  const handlePhoneChange = (value: string) => {
    const formatted = formatClPhoneVisual(value);
    setPhone(formatted);
    const localDigits = value.replace(/\D/g, '').replace(/^56/, '').replace(/^0/, '').replace(/^9/, '').slice(0, 8);
    setPhoneSuccess(localDigits.length === 8);
    setHasChanges(true);
  };

  const handleReferenceChange = (value: string) => {
    setReference(value);
    setReferenceSuccess(value.length > 0);
    setHasChanges(true);
  };

  const requestPostalCode = async (commune: string, street: string, number: string) => {
    if (commune && street && number) {
      try {
        const resp = await getPostalCode(commune, street, number);
        const code = extractPostalCode(resp);
        setPostalCode(code || "");
      } catch (e) {
        setPostalCode("");
      }
    } else {
      setPostalCode("");
    }
  };

  const handleSaveAddress = async () => {
    try {
      // Obtener id desde los parámetros de navegación
      const idParam = (params as any).id;
      const idAddress = Array.isArray(idParam)
        ? parseInt(idParam[0] ?? "0", 10)
        : parseInt(idParam ?? "0", 10);

      if (!idAddress || Number.isNaN(idAddress)) {
        console.warn("No se encontró un id de dirección válido para actualizar");
        return;
      }

      const { updateAddress } = useAddressesStore.getState();

      const payload: UpdateAddressPayload = {
        idAddress,
        address_name: alias,
        region: "", // Región no disponible en el formulario por ahora
        commune,
        address_street: street,
        address_number: streetNumber,
        house_apartment: houseApartment || undefined,
        reference: reference || undefined,
        postalCode: postalCode || "",
        postalCode_commune: "",
        phone: phone || undefined,
        latitude: "",
        longitude: ""
      };

      console.log("payload", payload);

      await updateAddress(payload);
      router.back();
    } catch (e) {
      console.warn("No se pudo actualizar la dirección", e);
    }
  };

  return (
    <EditAddressScreen
      alias={alias}
      aliasSuccess={aliasSuccess}
      onAliasChange={handleAliasChange}
      commune={commune}
      communeSuccess={communeSuccess}
      onCommuneChange={handleCommuneChange}
      onCommuneSelect={handleCommuneSelect}
      street={street}
      streetSuccess={streetSuccess}
      onStreetChange={handleStreetChange}
      onStreetSelect={handleStreetSelect}
      streetNumber={streetNumber}
      streetNumberSuccess={streetNumberSuccess}
      onStreetNumberChange={handleStreetNumberChange}
      houseApartment={houseApartment}
      houseApartmentSuccess={houseApartmentSuccess}
      onHouseApartmentChange={handleHouseApartmentChange}
      phone={phone}
      phoneSuccess={phoneSuccess}
      onPhoneChange={handlePhoneChange}
      reference={reference}
      referenceSuccess={referenceSuccess}
      onReferenceChange={handleReferenceChange}
      postalCode={postalCode}
      onSaveAddress={handleSaveAddress}
      hasChanges={hasChanges}
    />
  );
}

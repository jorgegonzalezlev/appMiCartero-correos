import AddAddressScreen from "@/app/address/addAddress/index";
import { useRouter } from "expo-router";
import React, {useEffect, useRef, useState} from "react";
import {usePredictCommunes} from "@/hooks/usePredictCommunes";
import {usePredictAddresses} from "@/hooks/usePredictAddresses";
import { getPostalCode, extractPostalCode } from "@/common/services/postalCode";
import useAddressesStore, { AddAddressPayload } from "@/stores/addresses/addresses";

export default function AddAddressLayout() {
  const router = useRouter();

  const [alias, setAlias] = useState("");
  const [aliasSuccess, setAliasSuccess] = useState(false);

  const [commune, setCommune] = useState("");
  const [communeSuccess, setCommuneSuccess] = useState(false);
  const [showCommuneList, setShowCommuneList] = useState(false);

  const [street, setStreet] = useState("");
  const [streetSuccess, setStreetSuccess] = useState(false);
  const [showStreetList, setShowStreetList] = useState(false);

  const [streetNumber, setStreetNumber] = useState("");
  const [streetNumberSuccess, setStreetNumberSuccess] = useState(false);

  const [houseApartment, setHouseApartment] = useState("");
  const [houseApartmentSuccess, setHouseApartmentSuccess] = useState(false);

  const [phone, setPhone] = useState("");
  const [phoneSuccess, setPhoneSuccess] = useState(false);

  const [reference, setReference] = useState("");
  const [referenceSuccess, setReferenceSuccess] = useState(false);

  const [postalCode, setPostalCode] = useState<string | null>("");

  const isSelectingCommune = useRef(false);
  const isSelectingStreet = useRef(false);

    const {communes: predictedCommunes} = usePredictCommunes(commune);
    const {addresses: predictedAddresses} = usePredictAddresses(commune, street, { minChars: 3, enabled: !!commune });

    useEffect(() => {
        if (commune.length > 2) {
            const exists = predictedCommunes.some(c => c.nombre.toLowerCase() === commune.toLowerCase());
            setCommuneSuccess(exists);
        } else {
            setCommuneSuccess(false);
        }
    }, [commune, predictedCommunes]);

    useEffect(() => {
        if (street.length > 2) {
            setStreetSuccess(street.length > 0);
        } else {
            setStreetSuccess(street.length > 0);
        }
    }, [street, predictedAddresses]);
    const handleAliasChange = (value: string) => {
    const filteredValue = value.replace(/[0-9]/g, "");
    setAlias(filteredValue);
    setAliasSuccess(filteredValue.length >= 3);

    if (filteredValue.length < 3) {
      setCommune("");
      setCommuneSuccess(false);
      setStreet("");
      setStreetSuccess(false);
      setStreetNumber("");
      setStreetNumberSuccess(false);
      setHouseApartment("");
      setHouseApartmentSuccess(false);
      setPhone("");
      setPhoneSuccess(false);
      setReference("");
      setReferenceSuccess(false);
      setPostalCode("");
    }
  };

  const handleCommuneChange = (value: string) => {
    // Si el cambio viene de una selección del Autocomplete, no limpiar el resto
    // Nota: Agregamos isSelectingCommune para consistencia con editAddress
    if (isSelectingCommune.current) {
      setCommune(value);
      return;
    }

    setCommune(value);
    setCommuneSuccess(false);
    setShowCommuneList(value.length > 2);

    setStreet("");
    setStreetSuccess(false);
    setStreetNumber("");
    setStreetNumberSuccess(false);
    setHouseApartment("");
    setHouseApartmentSuccess(false);
    setPhone("");
    setPhoneSuccess(false);
    setReference("");
    setReferenceSuccess(false);
    setPostalCode("");
  };

  const handleCommuneSelect = (selectedCommune: string) => {
    isSelectingCommune.current = true;
    setCommune(selectedCommune);
    setCommuneSuccess(true);
    setShowCommuneList(false);
    setTimeout(() => {
      isSelectingCommune.current = false;
    }, 0);
  };

  const handleStreetChange = (value: string) => {
    if (isSelectingStreet.current) {
      setStreet(value);
      return;
    }

    setStreet(value);
    setStreetSuccess(value.length > 0);
    setShowStreetList(value.length > 2);
    setStreetNumber("");
    setStreetNumberSuccess(false);
    setHouseApartment("");
    setHouseApartmentSuccess(false);
    setPhone("");
    setPhoneSuccess(false);
    setReference("");
    setReferenceSuccess(false);
    setPostalCode("");
  };

  const handleStreetSelect = (selectedStreet: string) => {
    isSelectingStreet.current = true;
    setStreet(selectedStreet);
    setStreetSuccess(true);
    setShowStreetList(false);
    setTimeout(() => {
      isSelectingStreet.current = false;
    }, 0);
  };

  const handleStreetNumberChange = (value: string) => {
    setStreetNumber(value);
    setStreetNumberSuccess(value.length > 0);

    if (value.length === 0) {
      setHouseApartment("");
      setHouseApartmentSuccess(false);
      setPhone("");
      setPhoneSuccess(false);
      setReference("");
      setReferenceSuccess(false);
      setPostalCode("");
    } else {
      requestPostalCode(commune, street, value);
    }
  };

  const handleHouseApartmentChange = (value: string) => {
    setHouseApartment(value);
    setHouseApartmentSuccess(value.length > 0);
  };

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

  const handlePhoneChange = (value: string) => {
    const formatted = formatClPhoneVisual(value);
    setPhone(formatted);
    const localDigits = value.replace(/\D/g, '').replace(/^56/, '').replace(/^0/, '').replace(/^9/, '').slice(0, 8);
    setPhoneSuccess(localDigits.length === 8);
  };

  const handleReferenceChange = (value: string) => {
    setReference(value);
    setReferenceSuccess(value.length > 0);
  };

  const requestPostalCode = async (commune: string, street: string, number: string) => {
    if (!commune || !street || !number) {
      setPostalCode("");
      return;
    }
    try {
      const resp = await getPostalCode(commune, street, number);
      const code = extractPostalCode(resp);
      setPostalCode(code);
    } catch (e) {
      console.warn('No se pudo obtener el código postal', e);
      setPostalCode("");
    }
  };

  const handleSaveAddress = async () => {
    try {
      const { addAddress, listId } = useAddressesStore.getState();

      const payload: AddAddressPayload = {
        address_name: alias,
        region: "", // Si se requiere, reemplazar por región real cuando esté disponible
        commune,
        iata_commune: "", // Si se requiere, reemplazar por IATA real cuando esté disponible
        address_street: street,
        address_number: streetNumber,
        house_apartment: houseApartment || undefined,
        reference: reference || undefined,
        postalCode: postalCode || "",
        phone: phone || undefined,
        idAddress_list: listId ?? undefined,
      };

      await addAddress(payload);
      router.back();
    } catch (e) {
      console.warn('No se pudo agregar la dirección', e);
    }
  };

  const handleDismissLists = () => {
    setShowCommuneList(false);
    setShowStreetList(false);
  };

  return (
    <AddAddressScreen
      alias={alias}
      aliasSuccess={aliasSuccess}
      onAliasChange={handleAliasChange}
      commune={commune}
      communeSuccess={communeSuccess}
      onCommuneChange={handleCommuneChange}
      onCommuneSelect={handleCommuneSelect}
      showCommuneList={showCommuneList}
      street={street}
      streetSuccess={streetSuccess}
      onStreetChange={handleStreetChange}
      onStreetSelect={handleStreetSelect}
      showStreetList={showStreetList}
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
      onDismissLists={handleDismissLists}
    />
  );
}

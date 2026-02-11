import React, {useEffect, useMemo, useState} from "react";
import {Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {ColorManager} from "@/constants/ColorManager";

// SVGs recién agregados
import {SendBox} from "@/assets/svg/send-box";
import {SendDoc} from "@/assets/svg/send-doc";
import {House} from "@/assets/svg/house";
import {OfficeBranded} from "@/assets/svg/office-branded";
import {BookSizeS} from "@/assets/svg/book-size-s";
import {DrillSizeM} from "@/assets/svg/drill-size-m";
import {LaptopSizeL} from "@/assets/svg/laptop-size-l";
import {ManualAccess} from "@/assets/svg/manual-access";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import AppBar from "@/components/ui/molecules/appbar";
import {useNavigation, useRouter} from "expo-router";
import {AutocompleteInput} from "@/components/ui/molecules/AutoComplete";
import {usePredictCommunes} from "@/hooks/usePredictCommunes";
import {FontAwesome5} from "@expo/vector-icons";
import Button from "@/components/ui/atoms/button";
import {TextInput} from "@/components/ui/atoms/MerkenInput";
import usePriceStore, {PriceRequest} from "@/stores/selling/price";
import useTallasStore from "@/stores/selling/tallas";
import LoadingContainer from "@/components/ui/molecules/loadingContainer";

type ShipmentType = 'paquete' | 'carta';
type DeliveryPlace = 'domicilio' | 'sucursal';
const QuoteScreen = () => {
    const [shipment, setShipment] = useState<ShipmentType>('paquete');
    const [place, setPlace] = useState<DeliveryPlace>('domicilio');
    const [size, setSize] = useState<string>('S');
    // Estados independientes para origen y destino
    const [originCommune, setOriginCommune] = useState<string>('');
    const [originIataCommune, setOriginIataCommune] = useState<string>('');
    const [originCommuneSuccess, setOriginCommuneSuccess] = useState<boolean>(false);
    const [destCommune, setDestCommune] = useState<string>('');
    const [destIataCommune, setDestIataCommune] = useState<string>('');
    const [destCommuneSuccess, setDestCommuneSuccess] = useState<boolean>(false);

    // Predicciones independientes
    const {communes: originCommunes} = usePredictCommunes(originCommune, {minChars: 3});
    const {communes: destCommunes} = usePredictCommunes(destCommune, {minChars: 3});

    // Modal "Conocer talla"
    const [openCalc, setOpenCalc] = useState(false);
    const [openCustom, setOpenCustom] = useState(false);
    const [showSuggested, setShowSuggested] = useState(false);
    const [widthCm, setWidthCm] = useState("");
    const [heightCm, setHeightCm] = useState("");
    const [lengthCm, setLengthCm] = useState("");
    const [weightGrs, setWeightGrs] = useState("");

    const fetchPrice = usePriceStore((state) => state.fetchPrice);
    const loadingPrice = usePriceStore((state) => state.loading);
    const tallas = useTallasStore((state) => state.tallas);
    const data = usePriceStore((state) => state.data);

    const suggestedSize = useMemo(() => {
        const a = Number(widthCm);
        const b = Number(heightCm);
        const c = Number(lengthCm);
        const w = Number(weightGrs);

        if (!a || !b || !c || !w) return null;

        // Filtramos todas las tallas que cumplan con las condiciones
        const validTallas = tallas?.filter(t =>
            a <= t.ancho &&
            b <= t.alto &&
            c <= t.largo &&
            w <= t.pesoHasta
        );

        // De las válidas, buscamos la que tenga el menor pesoHasta
        const found = validTallas && validTallas.length > 0
            ? validTallas.reduce((prev, curr) => (prev.pesoHasta < curr.pesoHasta ? prev : curr))
            : null;

        return found ? found.talla : 'Personalizado';
    }, [widthCm, heightCm, lengthCm, weightGrs, tallas]);

    useEffect(() => {
        console.log('Tallas length:', tallas);
        if (tallas.length === 0) {
            useTallasStore.getState().fetchTallas();
        }
    }, [tallas.length]);

    useEffect(() => {
        console.log(data)
    }, [data]);

    const handleQuote = async () => {
        // Mapear tallas para obtener dimensiones si es necesario
        let selectedTalla = tallas.find(t => t.talla === size);
        
        if (size === 'PERS') {
            // Buscamos la talla "Personalizado" o similar
            selectedTalla = tallas.find(t => t.talla === 'PERS' || t.talla === 'Personalizado');
        }

        if (shipment === 'carta') {
            // Si es carta, buscamos la talla que corresponda a carta (idLineaServicio === "1")
            // Si hay varias, por ahora tomamos la primera que coincida o una por defecto
            selectedTalla = tallas.find(t => String(t.idLineaServicio) === "1");
        }

        let payload: PriceRequest = {
            idMercado: 1, 
            tipoTarificacion: 0,
            idLineaServicio: shipment === 'paquete' ? 2 : 1, // 2 para paquete, 1 para carta
            iataInicio: originIataCommune,
            iataFin: destIataCommune,
            peso: shipment === 'paquete' && size !== 'PERS'
                ? (selectedTalla?.pesoHasta || 0)
                : (Number(weightGrs) || 0), // El peso ya viene en gramos
            alto: shipment === 'carta' ? 0 : (Number(heightCm) || selectedTalla?.alto || 0),
            largo: shipment === 'carta' ? 0 : (Number(lengthCm) || selectedTalla?.largo || 0),
            ancho: shipment === 'carta' ? 0 : (Number(widthCm) || selectedTalla?.ancho || 0),
            esDomicilio: place === 'domicilio',
        };

        if (selectedTalla) {
            payload.idTalla = selectedTalla.id;
        }

        await fetchPrice(payload);
        router.push("/quote/stepPrices");
    };

    const Section = ({title, children}: { title: string, children: React.ReactNode }) => (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>{title}</Text>
            <View style={styles.cardContainer}>{children}</View>
        </View>
    );

    const OptionCard = ({
                            selected,
                            onPress,
                            title,
                            subtitle,
                            icon,
                        }: {
        selected: boolean,
        onPress: () => void,
        title: string,
        subtitle?: string,
        icon: React.ReactNode,
    }) => (
        <TouchableOpacity key={selected ? 'selected' : 'not-selected'} onPress={onPress} activeOpacity={0.85}
                          style={[styles.card, selected ? styles.cardSelected : undefined]}>
            <View style={styles.icon}>{icon}</View>
            <View style={{flex: 1}}>
                <Text style={styles.cardTitle}>{title}</Text>
                {subtitle ? (
                    <Text style={styles.cardSubtitle}>
                        {subtitle}
                    </Text>
                ) : null}
            </View>
        </TouchableOpacity>
    );

    const insets = useSafeAreaInsets()
    const navigation = useNavigation()
    const router = useRouter()

    return (
        <LoadingContainer loading={loadingPrice}>
        <>
            {(openCalc || openCustom) && <View style={styles.overlay}/>}
        <View style={{flex: 1, marginBottom: insets.bottom}}>
            <AppBar title={"Cotizar envío"} onBack={() => navigation.goBack()}/>
            <ScrollView contentContainerStyle={styles.container}>
                <Section title="Origen y destino">
                    <View style={styles.section}>
                        <View style={{paddingTop: 16}}>
                            <Text style={styles.sectionSubtitle}>¿Qué quieres enviar?</Text>
                            <Text style={styles.sectionInfoTitle}>Selecciona el tipo de envío que quieres
                                realizar</Text>
                        </View>
                        <View style={styles.cardContainerVertical}>
                            <OptionCard
                                selected={shipment === 'paquete'}
                                onPress={() => {
                                    setShipment('paquete');
                                    setSize('S');
                                }}
                                title="Paquete"
                                icon={<SendBox/>}
                            />
                            <OptionCard
                                selected={shipment === 'carta'}
                                onPress={() => {
                                    setShipment('carta');
                                    setSize('');
                                }}
                                title="Carta"
                                icon={<SendDoc/>}
                            />
                        </View>
                    </View>
                    <View style={[styles.section, {marginTop: -4}]}>
                        <View style={{paddingTop: 16}}>
                            <Text style={styles.sectionSubtitle}>Lugar de entrega</Text>
                            <Text style={styles.sectionInfoTitle}>Selecciona el tipo de envío que quieres
                                realizar</Text>
                        </View>
                        <View style={styles.cardContainerVertical}>
                            <OptionCard
                                selected={place === 'domicilio'}
                                onPress={() => setPlace('domicilio')}
                                title="Domicilio"
                                icon={<House/>}
                            />
                            <OptionCard
                                selected={place === 'sucursal'}
                                onPress={() => setPlace('sucursal')}
                                title="Sucursal"
                                icon={<OfficeBranded/>}
                            />
                        </View>
                    </View>
                    <View>
                        <Text style={styles.sectionSubtitle}>¿Desde dónde envías?</Text>
                        <View style={{marginTop: 12}}>
                            <AutocompleteInput
                                data={originCommunes}
                                label="Ingresar comuna de origen"
                                placeholder="Ej: Antofagasta"
                                leadingIcon={"map-marker-right"}
                                value={originCommune}
                                onChangeText={(v) => {
                                    setOriginCommune(v);
                                    if (originCommuneSuccess) setOriginCommuneSuccess(false);
                                }}
                                onItemSelect={(item: any) => {
                                    const nombre = item?.nombre ?? String(item);
                                    setOriginCommune(nombre);
                                    setOriginIataCommune(item?.id ?? String(item));
                                    setOriginCommuneSuccess(true);
                                }}
                                success={originCommuneSuccess}
                                minChars={3}
                                keepOpenOnSelect={false}
                            />
                        </View>
                    </View>
                    <View style={{marginTop: 16}}>
                        <Text style={styles.sectionSubtitle}>¿Hasta dónde envías?</Text>
                        <View style={{marginTop: 12}}>
                            <AutocompleteInput
                                data={destCommunes}
                                label="Ingresar comuna de destino"
                                placeholder="Ej: Antofagasta"
                                leadingIcon={"map-marker-left"}
                                value={destCommune}
                                onChangeText={(v) => {
                                    setDestCommune(v);
                                    if (destCommuneSuccess) setDestCommuneSuccess(false);
                                }}
                                onItemSelect={(item: any) => {
                                    const nombre = item?.nombre ?? String(item);
                                    setDestCommune(nombre);
                                    setDestIataCommune(item?.id ?? String(item))
                                    setDestCommuneSuccess(true);
                                }}
                                success={destCommuneSuccess}
                                minChars={3}
                                keepOpenOnSelect={false}
                            />
                        </View>
                    </View>
                </Section>

                {shipment === 'paquete'?
                <Section title="Información del envío">
                    <Text style={[styles.sectionSubtitle, {textAlign: "center"}]}>Selecciona Tamaño</Text>
                    <OptionCard
                        selected={size === 'S'}
                        onPress={() => setSize('S')}
                        title="Tamaño S"
                        subtitle="Hasta 0.5kg máx. 10 cms por lado"
                        icon={<BookSizeS/>}
                    />
                    <OptionCard
                        selected={size === 'M'}
                        onPress={() => setSize('M')}
                        title="Tamaño M"
                        subtitle="Hasta 3kg máx. 15 cms por lado"
                        icon={<DrillSizeM/>}
                    />
                    <OptionCard
                        selected={size === 'L'}
                        onPress={() => setSize('L')}
                        title="Tamaño L"
                        subtitle="Hasta 6kg máx. 70 cms por lado"
                        icon={<LaptopSizeL/>}
                    />
                    <OptionCard
                        selected={size === 'PERS'}
                        onPress={() => {
                            setSize('PERS');
                            setOpenCustom(true);
                        }}
                        title="Personalizado"
                        subtitle="Ingresa valores"
                        icon={<ManualAccess/>}
                    />
                    <View style={{padding: 8, backgroundColor: ColorManager.custom095, borderRadius: 8, marginVertical: 4}}>
                        <Text style={{
                            color: ColorManager.custom010,
                            fontFamily: "Roboto_400Regular",
                            fontSize: 12,
                            lineHeight: 18,
                            letterSpacing: 0.4
                        }}>Si el envío excede en uno de los lados definidos seleccione vaya a la opción
                            “Personalizado”</Text>
                    </View>
                    <View style={{width: "100%", alignItems: "center"}}>
                    <TouchableOpacity onPress={() => setOpenCalc(true)}>
                        <View style={{flexDirection: "row", padding: 12}}>
                            <FontAwesome5 name="calculator" size={14} color={ColorManager.terciary40} />
                        <Text style={{color: ColorManager.terciary40, fontSize: 14, fontFamily: "Roboto_500Medium", fontWeight: '400', marginLeft: 8}}>
                            Conocer talla
                        </Text>
                        </View>
                    </TouchableOpacity>
                    </View>
                </Section>
                    :
                <Section title="Información del envío">
                    <Text style={[styles.sectionSubtitle, {textAlign: "center"}]}>Ingresa el peso</Text>
                        <TextInput
                            style={{marginBottom: 16}}
                            value={weightGrs}
                            onChangeText={setWeightGrs}
                            label="Peso (grs)"
                            onlyAlphanumeric={false}
                            keyboardType="numeric"
                            maxLength={4}
                        />
                </Section>
            }
                <Button 
                    title={"Cotizar"} 
                    onPress={handleQuote}
                    disabled={!originIataCommune || !destIataCommune || (shipment === 'paquete' && !size) || (shipment === 'carta' && !weightGrs) || loadingPrice}
                />
            </ScrollView>

            {/* Bottom sheet simple */}
            <Modal transparent visible={openCalc} animationType="slide" onRequestClose={() => setOpenCalc(false)}>
                <View style={styles.modalBackdrop}>
                    <TouchableOpacity style={{flex: 1}} activeOpacity={1} onPress={() => setOpenCalc(false)} />
                    <View style={[styles.modalSheet, {paddingBottom: insets.bottom}]}>
                        <View style={{width: 36, height: 4, backgroundColor: ColorManager.secondary80, borderRadius: 2, alignSelf: 'center', marginBottom: 12}} />
                        <Text style={styles.modalTitle}>Calcular talla</Text>
                        <Text style={styles.modalSubtitle}>Ingresa el ancho, el largo, alto y peso de tu envío</Text>

                        <View style={styles.inputsRow}>
                            <View style={{width: 136}}>
                                <TextInput
                                    value={widthCm}
                                    onChangeText={(text) => {
                                        setWidthCm(text);
                                        setShowSuggested(false);
                                    }}
                                    label="Ancho (cms)"
                                    leadingIcon="check-circle-outline"
                                    onlyAlphanumeric={false}
                                    maxLength={3}
                                />
                            </View>
                            <View style={{width: 136}}>
                            <TextInput
                                value={heightCm}
                                onChangeText={(text) => {
                                    setHeightCm(text);
                                    setShowSuggested(false);
                                }}
                                label="Alto (cms)"
                                leadingIcon="check-circle-outline"
                                onlyAlphanumeric={false}
                                maxLength={3}
                            />
                            </View>
                        </View>

                        <View style={[styles.inputsRow, {marginTop: 12}] }>
                            <View style={{width: 136}}>
                            <TextInput
                                value={lengthCm}
                                onChangeText={(text) => {
                                    setLengthCm(text);
                                    setShowSuggested(false);
                                }}
                                label="Largo (cms)"
                                leadingIcon="check-circle-outline"
                                onlyAlphanumeric={false}
                                maxLength={3}
                            />
                            </View>
                            <View style={{width: 136}}>
                            <TextInput
                                value={weightGrs}
                                onChangeText={(text) => {
                                    setWeightGrs(text);
                                    setShowSuggested(false);
                                }}
                                label="Peso (grs)"
                                leadingIcon="check-circle-outline"
                                onlyAlphanumeric={false}
                                maxLength={4}
                            />
                            </View>
                        </View>

                        <View style={{marginTop: 12}}>
                            <Button
                                title="Calcular"
                                onPress={() => {
                                    if (suggestedSize) {
                                        setShowSuggested(true);
                                        if (suggestedSize === 'Personalizado') {
                                            setSize('PERS');
                                        } else {
                                            setSize(suggestedSize);
                                        }
                                    }
                                }}
                            />
                        </View>
                        {showSuggested && suggestedSize && (
                            <View style={{
                                marginTop: 16,
                                backgroundColor: ColorManager.lightBlue195Merken,
                                borderRadius: 12,
                                paddingVertical: 12,
                                paddingHorizontal: 16,
                                flexDirection: 'row',
                                justifyContent: 'center',
                                alignItems: 'center',
                                gap: 8
                            }}>
                                {suggestedSize === 'Personalizado' ? (
                                    <Text style={{
                                        color: ColorManager.textPostalCode,
                                        fontSize: 18,
                                        fontFamily: 'Roboto_700Bold',
                                        fontWeight: '700',
                                        textAlign: 'center'
                                    }}>
                                        Tu envío corresponde a un tamaño Personalizado
                                    </Text>
                                ) : (
                                    <>
                                        <Text style={{
                                            color: ColorManager.textPostalCode,
                                            fontSize: 18,
                                            fontFamily: 'Roboto_700Bold',
                                            fontWeight: '700',
                                        }}>
                                            Talla:
                                        </Text>
                                        <Text style={{
                                            color: ColorManager.textPostalCode,
                                            fontSize: 28,
                                            fontFamily: 'Roboto_700Bold',
                                            fontWeight: '700',
                                        }}>
                                            {suggestedSize}
                                        </Text>
                                    </>
                                )}
                            </View>
                        )}
                    </View>
                </View>
            </Modal>

            {/* Modal Personalizado */}
            <Modal transparent visible={openCustom} animationType="slide" onRequestClose={() => setOpenCustom(false)}>
                <View style={styles.modalBackdrop}>
                    <TouchableOpacity style={{flex: 1}} activeOpacity={1} onPress={() => setOpenCustom(false)} />
                    <View style={[styles.modalSheet, {paddingBottom: insets.bottom}]}>
                        <View style={{width: 36, height: 4, backgroundColor: ColorManager.secondary80, borderRadius: 2, alignSelf: 'center', marginBottom: 12}} />
                        <Text style={styles.modalTitle}>Personalizado</Text>
                        <Text style={[styles.modalSubtitle, {textAlign: 'center', marginBottom: 24}]}>Ingresa las medidas de tu envío</Text>

                        <View style={styles.inputsRow}>
                            <View style={{width: 136}}>
                                <TextInput
                                    value={widthCm}
                                    onChangeText={setWidthCm}
                                    label="Ancho (cms)"
                                    leadingIcon="check-circle-outline"
                                    onlyAlphanumeric={false}
                                    maxLength={3}
                                    keyboardType="numeric"
                                />
                            </View>
                            <View style={{width: 136}}>
                                <TextInput
                                    value={lengthCm}
                                    onChangeText={setLengthCm}
                                    label="Largo (cms)"
                                    leadingIcon="check-circle-outline"
                                    onlyAlphanumeric={false}
                                    maxLength={3}
                                    keyboardType="numeric"
                                />
                            </View>
                        </View>

                        <View style={[styles.inputsRow, {marginTop: 12}] }>
                            <View style={{width: 136}}>
                                <TextInput
                                    value={heightCm}
                                    onChangeText={setHeightCm}
                                    label="Alto (cms)"
                                    leadingIcon="check-circle-outline"
                                    onlyAlphanumeric={false}
                                    maxLength={3}
                                    keyboardType="numeric"
                                />
                            </View>
                            <View style={{width: 136}}>
                                <TextInput
                                    value={weightGrs}
                                    onChangeText={setWeightGrs}
                                    label="Peso (kgs)"
                                    leadingIcon="check-circle-outline"
                                    onlyAlphanumeric={false}
                                    maxLength={4}
                                    keyboardType="numeric"
                                />
                            </View>
                        </View>

                        <View style={{marginTop: 32}}>
                            <Button
                                title="Aceptar"
                                onPress={() => {
                                    setOpenCustom(false);
                                }}
                                disabled={!widthCm || !heightCm || !lengthCm || !weightGrs}
                            />
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
        </>
        </LoadingContainer>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: '#FFFFFF'
    },
    screenTitle: {
        fontSize: 22,
        fontWeight: '600',
        color: ColorManager.titlePackage,
        marginBottom: 8,
    },
    section: {
        borderRadius: 12,
        borderWidth: 1,
        borderColor: ColorManager.borderColorCard,
        backgroundColor: '#FFFFFF',
        marginBottom: 16,
    },
    sectionTitle: {
        color: ColorManager.primary,
        borderBottomColor: ColorManager.secondary80,
        borderBottomWidth: 1,
        fontSize: 16,
        fontFamily: "Roboto_500Medium",
        fontWeight: '500',
        padding: 12,
    },
    sectionSubtitle: {
        color: ColorManager.secondary20,
        fontSize: 14,
        fontFamily: "Roboto_500Medium",
        fontWeight: '600',
        paddingHorizontal: 12,
    },
    sectionInfoTitle: {
        marginTop: 4,
        color: ColorManager.secondary40,
        fontSize: 12,
        fontFamily: "Roboto_400Regular",
        fontWeight: '400',
        paddingHorizontal: 12,
    },
    cardContainer: {
        padding: 12,
        gap: 10,
        paddingBottom: 8,
        overflow: 'visible',
    },
    cardContainerVertical: {
        width: "100%",
        flexDirection: "row",
        paddingHorizontal: 8,
        paddingVertical: 12,
        gap: 0,
        paddingBottom: 8,
        overflow: 'visible',
    },
    card: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: ColorManager.borderColorCard,
        backgroundColor: '#FFFFFF',
        marginHorizontal: 8,
        marginVertical: 8,
    },
    cardSelected: {
        backgroundColor: '#FFFFFF',
        elevation: 8,
        shadowColor: '#000000',
        shadowOffset: {width: 0, height: 4},
        shadowOpacity: 0.15,
        shadowRadius: 8,
        borderColor: ColorManager.primary80, // Cambiar a primary para que se note la selección si elevation falla
    },
    icon: {
        marginRight: 12,
    },
    cardTitle: {
        fontFamily: "Roboto_500Medium",
        fontSize: 13,
        fontWeight: '600',
        lineHeight: 21,
        letterSpacing: 0.1,
        color: ColorManager.primary
    },
    cardSubtitle: {
        fontSize: 12,
        marginTop: 2,
        color: ColorManager.secondary40,
        fontFamily: "Roboto_400Regular",
        fontWeight: '400',
    },
    modalBackdrop: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    overlay: {
        height: "100%",
        position: 'absolute',
        zIndex: 1,
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0,0,0,0.3)'
    },
    modalSheet: {
        padding: 16,
        paddingBottom: 24,
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
    },
    modalTitle: {
        fontSize: 22,
        fontFamily: 'Roboto_700Bold',
        color: ColorManager.secondary20,
        textAlign: 'center'
    },
    modalSubtitle: {
        marginTop: 8,
        color: ColorManager.secondary40,
        fontSize: 12,
        fontFamily: 'Roboto_400Regular',
        textAlign: 'center'
    },
    inputsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        marginTop: 16
    },
    modalFooterText: {
        marginTop: 16,
        color: ColorManager.secondary40,
        fontSize: 12,
        textAlign: 'center'
    }
});

export default QuoteScreen;
import CardSaveZipCode from '@/components/ui/molecules/card_save_postalcode';
import LoadingContainer from '@/components/ui/molecules/loadingContainer';
import TabSelector from '@/components/ui/molecules/tab_selector';
import {ColorManager} from '@/constants/ColorManager';
import React, {useContext} from 'react';
import {
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    Animated,
    KeyboardAvoidingView,
    Modal,
    Platform
} from 'react-native';
import {Button} from "@/components/ui/atoms/MerkenButton";
import {TextInput} from "@/components/ui/atoms/MerkenInput";
import {AutocompleteInput} from "@/components/ui/molecules/AutoComplete";
import {PostalCodeContext} from './_layout';
import AppBar from "@/components/ui/molecules/appbar";
import {useNavigation} from "expo-router";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {Entypo, MaterialIcons} from "@expo/vector-icons";
import {Divider} from "@react-native-material/core";
import {StackActions} from "@react-navigation/native";

const PostalCode = () => {
    const {
        selectedIndex,
        setSelectedIndex,
        comuna,
        setComuna,
        calle,
        setCalle,
        numero,
        setNumero,
        canSearch,
        searchPostalCode,
        onSelectCommune,
        onSelectAddress,
        postalCodeResult,
        isCalleEnabled,
        isNumeroEnabled,
        localPostalCodes,
        refreshPostalCodes,
        loadingPostalRefresh,
        // UI control desde layout
        isLoading,
        aliasModalOpen,
        aliasText,
        setAliasText,
        openAliasModal,
        closeAliasModal,
        onConfirmSave,
        sheetTranslateY,
        onFavOptions,
        communeSuggestions,
        addressSuggestions,
    } = useContext(PostalCodeContext);

    const navigation = useNavigation();
    const insets = useSafeAreaInsets();

    const handleGoBackTwoScreens = () => {
        // Despacha una acción para quitar 2 pantallas de la pila de navegación
        navigation.dispatch(StackActions.pop(2));
    };

    return (
        <LoadingContainer loading={isLoading}>
            <>
                <View style={[styles.container, {paddingBottom: insets.bottom}]}>
                    <AppBar
                        title="Código postal"
                        onBack={() => handleGoBackTwoScreens()}
                    />
                    <View style={styles.tabSelector}>
                        <TabSelector
                            tabs={['Consultar', 'Guardados']}
                            selectedIndex={selectedIndex}
                            onTabPress={setSelectedIndex}
                        />
                    </View>
                    <View style={styles.content}>
                        {selectedIndex === 0 ? (
                            <ScrollView
                                contentContainerStyle={{flexGrow: 1, paddingBottom: 80}}
                                showsVerticalScrollIndicator={false}
                            >
                                <Text style={styles.title}>
                                    Para conocer el código postal de una dirección, ingrese los siguientes datos:
                                </Text>
                                <View style={{marginTop: 16}}>
                                    <AutocompleteInput
                                        data={communeSuggestions}
                                        label="Comuna *"
                                        placeholder="Comuna"
                                        value={comuna}
                                        onChangeText={setComuna}
                                        onItemSelect={(item: any) => onSelectCommune(item)}
                                        minChars={2}
                                        keepOpenOnSelect={false}
                                        leadingIcon={"search"}
                                    />
                                    <AutocompleteInput
                                        data={addressSuggestions}
                                        label="Calle *"
                                        placeholder="Calle"
                                        value={calle}
                                        onChangeText={setCalle}
                                        onItemSelect={(item: any) => onSelectAddress(item)}
                                        minChars={3}
                                        keepOpenOnSelect={false}
                                        leadingIcon={"map"}
                                        style={{marginTop: 12}}
                                        disabled={!isCalleEnabled}
                                    />
                                    <TextInput
                                        label="Número de calle *"
                                        value={numero}
                                        onChangeText={setNumero}
                                        placeholder="Número"
                                        leadingIcon={"location-on"}
                                        style={{marginTop: 12}}
                                        disabled={!isNumeroEnabled}
                                    />
                                </View>
                                {postalCodeResult && (
                                    <View style={{
                                        backgroundColor: "#FFFFFF",
                                        borderRadius: 8,
                                        padding: 12,
                                        marginTop: 12,
                                        borderWidth: 1,
                                        borderColor: "#E0E0E0"
                                    }}>
                                        <View style={{
                                            flexDirection: "row",
                                            justifyContent: "space-between",
                                            marginBottom: 12,
                                            alignItems: "center"
                                        }}>
                                            <View style={{flexDirection: "row", alignItems: "center", flex: 1}}>
                                                <MaterialIcons name={"markunread-mailbox"} size={24}
                                                               color={ColorManager.secondary40}/>
                                                <View style={{width: 12}}/>
                                                <View style={{flex: 1, marginRight: 8}}>
                                                    <Text style={{
                                                        fontFamily: "Roboto_400Regular",
                                                        fontSize: 16,
                                                        fontWeight: 'bold',
                                                        color: ColorManager.secondary20,
                                                        marginBottom: 4
                                                    }}>{postalCodeResult.calle} {postalCodeResult.numero}</Text>
                                                    <Text style={{
                                                        fontFamily: "Roboto_400Regular",
                                                        fontSize: 12,
                                                        color: ColorManager.secondary40
                                                    }}>{postalCodeResult.comuna}</Text>
                                                </View>
                                            </View>
                                            <TouchableOpacity onPress={openAliasModal}>
                                                <View style={{
                                                    flexDirection: "row",
                                                    borderWidth: 1,
                                                    borderColor: ColorManager.primary,
                                                    borderRadius: 80,
                                                    padding: 4,
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    paddingHorizontal: 8,
                                                    backgroundColor: ColorManager.backgroundBoxDangerBorder
                                                }}>
                                                    <Text style={{
                                                        fontFamily: "Roboto_500Medium",
                                                        fontSize: 14,
                                                        letterSpacing: 0.1,
                                                        color: ColorManager.primary
                                                    }}>
                                                        Guardar
                                                    </Text>

                                                    <Entypo name="pin" size={20} color={ColorManager.primary}/>

                                                </View>
                                            </TouchableOpacity>
                                        </View>
                                        <Divider color={ColorManager.secondary80} style={{marginBottom: 12}}/>
                                        <View style={styles.row}>
                                            <View style={{flex: 1, alignItems: "center"}}>
                                                <Text style={{
                                                    fontFamily: "Roboto_400Regular",
                                                    fontSize: 12,
                                                    color: ColorManager.secondary20,
                                                    marginBottom: 8
                                                }}>COD. POSTAL</Text>
                                                <TouchableOpacity style={styles.codPostalButton} onPress={() => {
                                                    // handleCopy could be implemented here too if needed
                                                }}>
                                                    <View style={styles.codPostalButtonContent}>
                                                        <Text
                                                            style={styles.codPostalText}
                                                            numberOfLines={1}
                                                            ellipsizeMode="tail"
                                                        >
                                                            {postalCodeResult.cpostal || postalCodeResult.codPostal || postalCodeResult.codigoPostal}
                                                        </Text>
                                                        <MaterialIcons style={styles.codPostalIcon} name="content-copy"
                                                                       size={24} color={ColorManager.textPostalCode}/>
                                                    </View>
                                                </TouchableOpacity>
                                            </View>
                                        </View>

                                    </View>
                                )}
                            </ScrollView>
                        ) : (
                            <ScrollView
                                contentContainerStyle={{flexGrow: 1}}
                                refreshControl={
                                    <RefreshControl
                                        refreshing={loadingPostalRefresh}
                                        onRefresh={refreshPostalCodes}
                                        colors={[ColorManager.primary]}
                                        tintColor={ColorManager.primary}
                                    />
                                }
                            >
                                {localPostalCodes && localPostalCodes.length > 0 ? (
                                    <View>
                                        {localPostalCodes.map((zip: any, idx: number) => (
                                            <CardSaveZipCode
                                                key={zip._uuid || idx}
                                                alias={zip._alias || zip.alias || 'Sin alias'}
                                                direccionCompleta={`${zip._calle || zip.calle || ''} ${zip._numero || zip.numero || ''}, ${zip._comuna || zip.comuna || ''}`}
                                                codPostal={zip._codigoPostal || zip.codPostal || zip.cpostal || ''}
                                                idCodPostal={zip._uuid || zip.idCodPostal || idx}
                                                favEnabled={zip._esFavorito || zip.favEnabled || false}
                                                onFavOptions={onFavOptions}
                                                onOptions={onFavOptions}
                                            />
                                        ))}
                                    </View>
                                ) : (
                                    <View>
                                        <Text style={styles.saveText1}>Aún no tienes códigos postales guardados</Text>
                                        <Text style={styles.saveText2}>Agrega los códigos postales que necesites con
                                            mayor
                                            regularidad</Text>
                                        <View style={styles.saveButtonContainer}>
                                            <Button text="Consultar código postal" disabled={false}
                                                    onPress={() => setSelectedIndex(0)}/>
                                        </View>
                                    </View>
                                )}
                            </ScrollView>
                        )}
                    </View>
                    {selectedIndex === 0 && (
                        <View style={styles.fixedBottom}>
                            <Button text="Buscar" disabled={!canSearch} onPress={searchPostalCode}/>
                        </View>
                    )}
                </View>

                {/* Modal inferior para ingresar Alias y Guardar */}
                <Modal visible={aliasModalOpen} transparent animationType="none" onRequestClose={closeAliasModal}>
                    <View style={styles.backdrop}>
                        <TouchableOpacity style={styles.backdropTouchable} activeOpacity={1} onPress={closeAliasModal}/>
                        <Animated.View style={[styles.sheet, {transform: [{translateY: sheetTranslateY}]}]}>
                            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                                                  style={{width: '100%'}}>
                                <View style={{paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8}}>
                                    <Text style={styles.aliasTitle}>Guardar código postal</Text>
                                    <View style={{height: 12}}/>
                                    <TextInput
                                        label="Alias"
                                        placeholder="Ej: Casa, Oficina..."
                                        value={aliasText}
                                        onChangeText={setAliasText}
                                        leadingIcon={"label"}
                                    />
                                    <View style={{height: 16}}/>
                                    <Button text="Guardar" disabled={!aliasText.trim()} onPress={onConfirmSave}/>
                                </View>
                            </KeyboardAvoidingView>
                        </Animated.View>
                    </View>
                </Modal>
            </>
        </LoadingContainer>
    );
};

export default PostalCode;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: ColorManager.onPrimary,
    },
    backdrop: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.3)',
    },
    backdropTouchable: {
        flex: 1,
    },
    sheet: {
        width: '95%',
        alignSelf: 'center',
        backgroundColor: ColorManager.appBarBackgroundWhite,
        borderRadius: 8,
        minHeight: 140,
        shadowColor: 'transparent',
        shadowOffset: {width: 0, height: -2},
        shadowOpacity: 0.15,
        marginBottom: 24,
        paddingVertical: 12,
    },
    tabSelector: {
        paddingHorizontal: 16,
    },
    content: {
        flex: 1,
        paddingVertical: 24,
        paddingHorizontal: 16,
    },
    title: {
        color: ColorManager.secondary20,
        fontSize: 16,
        lineHeight: 21,
        letterSpacing: 0.1,
        fontFamily: 'Roboto_500Medium',
    },
    fixedBottom: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 24,
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: ColorManager.onPrimary,
        elevation: 6,
    },
    aliasTitle: {
        color: ColorManager.secondary20,
        fontSize: 16,
        lineHeight: 21,
        letterSpacing: 0.1,
        fontFamily: 'Roboto_500Medium',
        textAlign: 'center'
    },
    saveButtonContainer: {
        paddingVertical: 24,
    },
    saveText1: {
        fontSize: 16,
        lineHeight: 20,
        letterSpacing: 0.1,
        fontFamily: 'Roboto_400Regular',
        color: ColorManager.secondary20,
    },
    saveText2: {
        fontSize: 14,
        lineHeight: 20,
        letterSpacing: 0.1,
        fontFamily: 'Roboto_400Regular',
        color: ColorManager.secondary40,
        paddingVertical: 8,
    },
    // Estilos para el predictor de comunas
    inputContainer: {
        position: 'relative',
        zIndex: 1,
    },
    loadingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        backgroundColor: ColorManager.onPrimary,
        marginTop: 4,
    },
    loadingText: {
        marginLeft: 8,
        fontSize: 14,
        color: ColorManager.secondary40,
        fontFamily: 'Roboto_400Regular',
    },
    suggestionsContainer: {
        position: 'absolute',
        top: '100%',
        left: 0,
        right: 0,
        backgroundColor: ColorManager.onPrimary,
        borderRadius: 8,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        zIndex: 1000,
        maxHeight: 200,
    },
    suggestionsFlowContainer: {
        backgroundColor: ColorManager.onPrimary,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        marginTop: 4,
        maxHeight: 200,
    },
    suggestionsList: {
        maxHeight: 200,
    },
    suggestionItem: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    lastSuggestionItem: {
        borderBottomWidth: 0,
    },
    suggestionText: {
        fontSize: 16,
        color: ColorManager.secondary20,
        fontFamily: 'Roboto_400Regular',
    },
    highlightedText: {
        color: ColorManager.terciary40,
        fontWeight: 'bold',
    },
    resultContainer: {
        backgroundColor: '#F5F5F5',
        borderRadius: 8,
        padding: 12,
        marginTop: 12,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    resultTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: ColorManager.secondary20,
        marginBottom: 8,
        fontFamily: 'Roboto_500Medium',
    },
    resultText: {
        fontSize: 12,
        color: ColorManager.secondary20,
        fontFamily: 'Roboto_400Regular',
        lineHeight: 16,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    codPostalButton: {
        width: '100%',
        backgroundColor: ColorManager.backgroundPostalCode,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: 'transparent',
        padding: 0,
    },
    codPostalButtonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 8,
        paddingRight: 36,
        position: 'relative',
    },
    codPostalText: {
        fontWeight: '500',
        fontSize: 16,
        letterSpacing: 0.1,
        color: ColorManager.textPostalCode,
        flexShrink: 1,
    },
    codPostalIcon: {
        position: 'absolute',
        right: 8,
    },
});
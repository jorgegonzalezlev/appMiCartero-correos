import { BookSizeS } from "@/assets/svg/book-size-s";
import { DrillSizeM } from "@/assets/svg/drill-size-m";
import { LaptopSizeL } from "@/assets/svg/laptop-size-l";
import { ManualAccess } from "@/assets/svg/manual-access";
import { SendBox } from "@/assets/svg/send-box";
import { Button } from '@/components/ui/atoms/MerkenButton';
import { TextInput } from "@/components/ui/atoms/MerkenInput";
import AppBar from '@/components/ui/molecules/appbar';
import OptionsShippingCard from '@/components/ui/molecules/options_shipping_card/options_shipping_card';
import SteperRecovery from '@/components/ui/molecules/steper/steper_recovery';
import { ColorManager } from '@/constants/ColorManager';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Flow1ScreenProps {
    onContinue: () => void;
    onBack: () => void;
    step: number;
    selectedOption: 'package' | 'frequent' | null;
    onSelectOption: (option: 'package' | 'frequent') => void;
    isFrequentOptionDisabled: boolean;
    selectedSize: 'S' | 'M' | 'L' | 'custom' | null;
    onSelectSize: (size: 'S' | 'M' | 'L' | 'custom') => void;
    onKnowSize: () => void;
    customSubtitle: string;
    isCustomModalVisible: boolean;
    customWidth: string;
    customHeight: string;
    customLength: string;
    customWeight: string;
    onChangeCustomWidth: (value: string) => void;
    onChangeCustomHeight: (value: string) => void;
    onChangeCustomLength: (value: string) => void;
    onChangeCustomWeight: (value: string) => void;
    onCloseCustomModal: () => void;
    onAcceptCustomSize: () => void;
    isAcceptEnabled: boolean;
}

const SendShippingFlow1Screen = ({
    onContinue,
    onBack,
    step,
    selectedOption,
    onSelectOption,
    isFrequentOptionDisabled,
    selectedSize,
    onSelectSize,
    onKnowSize,
    customSubtitle,
    isCustomModalVisible,
    customWidth,
    customHeight,
    customLength,
    customWeight,
    onChangeCustomWidth,
    onChangeCustomHeight,
    onChangeCustomLength,
    onChangeCustomWeight,
    onCloseCustomModal,
    onAcceptCustomSize,
    isAcceptEnabled,
}: Flow1ScreenProps) => {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.container, { paddingBottom: insets.bottom }]}>
            <AppBar title="Creación de envíos" onBack={onBack} />

            <ScrollView>

                <View style={styles.stepperContainer}>
                    <SteperRecovery
                        activeStep={step}
                        labels={["Tipo de envío", "Origen y destino", "Servicio", "Información"]}
                        icons={["view-in-ar", "fmd-good", "manage-accounts", "info-outline"]}
                    />
                </View>

                <View style={styles.content}>
                    <View style={styles.cardContainer}>
                        <View style={styles.cardHeaderRow}>
                            <Text style={styles.cardTitle}>
                                Tipo de envío
                            </Text>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.cardQuestionContainer}>
                            <Text style={styles.cardQuestion}>
                                ¿Paquete o Producto frecuente?
                            </Text>
                            <View style={styles.optionsContainer}>
                                <View style={styles.optionItem}>
                                    <OptionsShippingCard
                                        selected={selectedOption === 'package'}
                                        disabled={false}
                                        onPress={() => onSelectOption('package')}
                                        title="Paquete"
                                        subtitle='Paquetes, bultos o cajas con un máximo de 50 kgs. y 3 mts de ancho.'
                                        icon={<SendBox />}
                                    />
                                </View>
                                <View style={styles.optionItem}>
                                    <OptionsShippingCard
                                        selected={selectedOption === 'frequent'}
                                        disabled={isFrequentOptionDisabled}
                                        onPress={() => onSelectOption('frequent')}
                                        title="Paquete frecuente (Sólo para Aliados)"
                                        subtitle='Paquete configurado (peso, dimensiones, descripción y alias).'
                                        icon={<SendBox />}
                                    />
                                </View>
                            </View>

                            {selectedOption === 'package' && (
                                <>
                                    <Text style={styles.selectSizeText}>
                                        Seleccione una talla
                                    </Text>

                                    <View style={styles.sizeOptionsRow}>
                                        <View style={styles.sizeOptionItem}>
                                            <OptionsShippingCard
                                                selected={selectedSize === 'S'}
                                                onPress={() => onSelectSize('S')}
                                                title="Tamaño S"
                                                subtitle='(Hasta 0.5kg)'
                                                icon={<BookSizeS />}
                                            />
                                        </View>
                                        <View style={styles.sizeOptionItem}>
                                            <OptionsShippingCard
                                                selected={selectedSize === 'M'}
                                                onPress={() => onSelectSize('M')}
                                                title="Tamaño M"
                                                subtitle='(Hasta 3kg)'
                                                icon={<DrillSizeM />}
                                            />
                                        </View>
                                    </View>

                                    <View style={styles.sizeOptionsRow}>
                                        <View style={styles.sizeOptionItem}>
                                            <OptionsShippingCard
                                                selected={selectedSize === 'L'}
                                                onPress={() => onSelectSize('L')}
                                                title="Tamaño L"
                                                subtitle='(Hasta 6kg)'
                                                icon={<LaptopSizeL />}
                                            />
                                        </View>
                                        <View style={styles.sizeOptionItem}>
                                            <OptionsShippingCard
                                                selected={selectedSize === 'custom'}
                                                onPress={() => onSelectSize('custom')}
                                                title="Personalizado"
                                                subtitle={customSubtitle}
                                                icon={<ManualAccess />}
                                            />
                                        </View>
                                    </View>

                                    <TouchableOpacity
                                        style={styles.knowSizeContainer}
                                        activeOpacity={0.7}
                                        onPress={onKnowSize}
                                    >
                                        <MaterialIcons
                                            name="table-view"
                                            size={18}
                                            color={ColorManager.terciary40}
                                            style={styles.knowSizeIcon}
                                        />
                                        <Text style={styles.knowSizeText}>
                                            Conocer Talla
                                        </Text>
                                    </TouchableOpacity>


                                </>
                            )}
                        </View>
                    </View>
                </View>

            </ScrollView>

            <View style={styles.bottomContainer}>
                <Button
                    text="Continuar"
                    onPress={onContinue}
                    disabled={!(selectedOption === 'package' && selectedSize !== null)}
                />
            </View>

            {/* Modal ingrese información Ancho, Alto, Largo y Peso de envío personalizado */}
            <Modal
                visible={isCustomModalVisible}
                transparent
                animationType="slide"
                onRequestClose={onCloseCustomModal}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHandle} />
                        <Text style={styles.modalTitle}>Ingresa la información</Text>
                        <Text style={styles.modalDescription}>
                            Ingresa el ancho, el largo, alto y peso de tu envío
                        </Text>

                        <View style={styles.dimensionsRow}>
                            <View style={styles.dimensionItem}>
                                <TextInput
                                    label="Ancho (cms)"
                                    value={customWidth}
                                    onChangeText={(text) => {
                                        // Solo permitir números, punto o coma
                                        const filtered = text.replace(/[^0-9.,]/g, '');
                                        onChangeCustomWidth(filtered);
                                    }}
                                    success={!!customWidth}
                                    trailing={!!customWidth ? <MaterialIcons name="check" size={20} color="#37994C" /> : undefined}
                                />
                            </View>
                            <View style={styles.dimensionItem}>
                                <TextInput
                                    label="Alto (cms)"
                                    value={customHeight}
                                    onChangeText={(text) => {
                                        const filtered = text.replace(/[^0-9.,]/g, '');
                                        onChangeCustomHeight(filtered);
                                    }}
                                    success={!!customHeight}
                                    trailing={!!customHeight ? <MaterialIcons name="check" size={20} color="#37994C" /> : undefined}
                                />
                            </View>
                        </View>

                        <View style={[styles.dimensionsRow, styles.dimensionsRowSpacing]}>
                            <View style={styles.dimensionItem}>
                                <TextInput
                                    label="Largo (cms)"
                                    value={customLength}
                                    onChangeText={(text) => {
                                        const filtered = text.replace(/[^0-9.,]/g, '');
                                        onChangeCustomLength(filtered);
                                    }}
                                    success={!!customLength}
                                    trailing={!!customLength ? <MaterialIcons name="check" size={20} color="#37994C" /> : undefined}
                                />
                            </View>
                            <View style={styles.dimensionItem}>
                                <TextInput
                                    label="Peso (kgs)"
                                    value={customWeight}
                                    onChangeText={(text) => {
                                        const filtered = text.replace(/[^0-9.,]/g, '');
                                        onChangeCustomWeight(filtered);
                                    }}
                                    success={!!customWeight}
                                    trailing={!!customWeight ? <MaterialIcons name="check" size={20} color="#37994C" /> : undefined}
                                />
                            </View>
                        </View>

                        <View style={styles.modalButtonContainer}>
                            <Button
                                text="Aceptar"
                                onPress={onAcceptCustomSize}
                                disabled={!isAcceptEnabled}
                            />
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: ColorManager.secondary95,
    },
    content: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: 24,
        alignItems: 'center',
        marginBottom: 32,
    },
    cardContainer: {
        width: '100%',
        borderRadius: 8,
        backgroundColor: ColorManager.secondary100,
        paddingHorizontal: 16,
        paddingVertical: 16,
    },
    cardHeaderRow: {
        alignItems: 'flex-start',
    },
    cardTitle: {
        color: ColorManager.primary,
        fontSize: 22,
        fontWeight: '600',
        lineHeight: 28,
        textAlign: 'left',
    },
    divider: {
        height: 1,
        backgroundColor: ColorManager.secondary70,
        marginVertical: 8,
    },
    cardQuestionContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    cardQuestion: {
        color: ColorManager.secondary20,
        fontWeight: '500',
        fontSize: 18,
        lineHeight: 21,
        letterSpacing: 0.1,
        textAlign: 'center',
        marginTop: 16,
        marginBottom: 24,
    },
    optionsContainer: {
        width: '100%',
    },
    optionItem: {
        marginBottom: 12,
    },
    selectSizeText: {
        marginVertical: 16,
        color: ColorManager.secondary20,
        fontWeight: '500',
        fontSize: 14,
        lineHeight: 14,
        letterSpacing: 0.5,
        textAlign: 'center',
    },
    sizeOptionsRow: {
        flexDirection: 'row',
        columnGap: 8,
        marginBottom: 8,
    },
    sizeOptionItem: {
        flex: 1,
    },
    knowSizeContainer: {
        marginTop: 24,
        marginBottom: 24,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    knowSizeIcon: {
        marginRight: 4,
    },
    knowSizeText: {
        color: ColorManager.terciary40,
        fontWeight: '500',
        fontSize: 14,
        lineHeight: 14,
        letterSpacing: 0.5,
        textAlign: 'center',
    },
    bottomContainer: {
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 16,
        backgroundColor: ColorManager.secondary95,
    },
    stepperContainer: {
        marginTop: 16,
        marginBottom: 8,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: ColorManager.onPrimary,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        borderWidth: 1,
        borderColor: ColorManager.secondary95,
        paddingHorizontal: 16,
        paddingBottom: 24,
    },
    modalHandle: {
        width: 78,
        height: 4,
        backgroundColor: ColorManager.secondary70,
        borderRadius: 2,
        alignSelf: 'center',
        marginTop: 18,
        marginBottom: 12,
    },
    modalTitle: {
        color: ColorManager.secondary20,
        fontWeight: '700',
        fontSize: 24,
        lineHeight: 32,
        textAlign: 'center',
    },
    modalDescription: {
        color: ColorManager.secondary40,
        fontWeight: '400',
        fontSize: 12,
        lineHeight: 14,
        letterSpacing: 0.4,
        marginTop: 25,
        marginBottom: 25,
    },
    dimensionsRow: {
        flexDirection: 'row',
        columnGap: 8,
    },
    dimensionsRowSpacing: {
        marginTop: 24,
    },
    dimensionItem: {
        flex: 1,
    },
    modalButtonContainer: {
        marginTop: 24,
    },
});

export default SendShippingFlow1Screen;


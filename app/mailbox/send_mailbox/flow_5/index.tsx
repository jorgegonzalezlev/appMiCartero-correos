import { GenericAddressIcon } from '@/assets/svg/generic-address-icon';
import { GenericBranchIcon } from '@/assets/svg/generic-branch-icon';
import { GenericEditManualIcon } from '@/assets/svg/generic-edit-manual-icon';
import { GenericHomeIcon } from '@/assets/svg/generic-home-icon';
import { Button } from '@/components/ui/atoms/MerkenButton';
import AppBar from '@/components/ui/molecules/appbar';
import DestinationSelectionModal from '@/components/ui/molecules/destination_selection_modal/destination_selection_modal';
import InfoCard from '@/components/ui/molecules/info_card/info_card';
import SteperRecovery from '@/components/ui/molecules/steper/steper_recovery';
import { ColorManager } from '@/constants/ColorManager';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import {useSafeAreaInsets} from "react-native-safe-area-context";

interface Flow5Props {
    onContinue: () => void;
    onBack: () => void;
    step: number;
    onEditDestination: () => void;
    onEditShipment: () => void;
    selectedCard: 'domicilio' | 'punto' | null;
    onSelectDomicilio: () => void;
    onSelectPunto: () => void;
    destinationModalVisible: boolean;
    onCloseDestinationModal: () => void;
    onSelectManualAddress: () => void;
    onSelectFromAddresses: () => void;
    domicilioBottomText: string | null;
}

const Flow5: React.FC<Flow5Props> = ({
    onContinue,
    onBack,
    step,
    onEditDestination,
    onEditShipment,
    selectedCard,
    onSelectDomicilio,
    onSelectPunto,
    destinationModalVisible,
    onCloseDestinationModal,
    onSelectManualAddress,
    onSelectFromAddresses,
    domicilioBottomText,
}) => {
    const insets = useSafeAreaInsets();
    return (
        <View style={[styles.container, {paddingBottom: insets.bottom}]}>
            <AppBar title="¿Hacia dónde envías?" onBack={onBack} />
            
            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.stepperContainer}>
                    <SteperRecovery 
                        activeStep={step} 
                        labels={["", "", "", "", ""]} 
                        icons={["person", "place", "inbox", "info", "checklist"]} 
                    />
                </View>
                
                {/* Cards de destino */}
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={onSelectDomicilio}
                >
                    <InfoCard
                        leftIconCustom={<GenericHomeIcon />}
                        topText="Hacia un domicilio"
                        bottomText={domicilioBottomText}
                        onEditPress={onEditDestination}
                        selected={domicilioBottomText !== '' && domicilioBottomText !== null}
                    />
                </TouchableOpacity>

                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={onSelectPunto}
                >
                    <InfoCard
                        leftIconCustom={<GenericBranchIcon />}
                        topText="Hacia un Punto Correos"
                        bottomText={null}
                        onEditPress={onEditShipment}
                        selected={selectedCard === 'punto'}
                    />
                </TouchableOpacity>
            </ScrollView>

            <View style={styles.footer}>
                <Button
                    text="Continuar"
                    onPress={onContinue}
                    disabled={!(domicilioBottomText !== null && domicilioBottomText !== '')}
                />
            </View>

            <DestinationSelectionModal
                visible={destinationModalVisible}
                onClose={onCloseDestinationModal}
                firstOption={{
                    leftIconCustom: <GenericEditManualIcon />,
                    topText: 'Ingreso manual',
                    bottomText: null,
                    onEditPress: onSelectManualAddress,
                }}
                secondOption={{
                    leftIconCustom: <GenericAddressIcon />,
                    topText: 'Desde mis direcciones',
                    bottomText: null,
                    onEditPress: onSelectFromAddresses,
                }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: ColorManager.backgroundPrimary,
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 24,
    },
    stepperContainer: {
        marginBottom: 32,
    },
    footer: {
        padding: 24,
        backgroundColor: ColorManager.backgroundPrimary,
    },
});

export default Flow5;
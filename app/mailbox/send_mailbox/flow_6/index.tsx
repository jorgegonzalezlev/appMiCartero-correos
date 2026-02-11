import { GenericAddressIcon } from '@/assets/svg/generic-address-icon';
import { GenericBoxIcon } from '@/assets/svg/generic-box-icon';
import { GenericEditManualIcon } from '@/assets/svg/generic-edit-manual-icon';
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
    View
} from 'react-native';
import {useSafeAreaInsets} from "react-native-safe-area-context";

interface Flow6Props {
    onContinue: () => void;
    onBack: () => void;
    step: number;
    onEditName: () => void;
    nameModalVisible: boolean;
    onCloseNameModal: () => void;
    onSelectManualName: () => void;
    onSelectFromContacts: () => void;
    nameBottomText: string | null;
}

const Flow6: React.FC<Flow6Props> = ({
    onContinue,
    onBack,
    step,
    onEditName,
    nameModalVisible,
    onCloseNameModal,
    onSelectManualName,
    onSelectFromContacts,
    nameBottomText,
}) => {
    const insets = useSafeAreaInsets();
    return (
        <View style={[styles.container, {paddingBottom: insets.bottom}]}>
            <AppBar title="¿Quien recibe el envío?" onBack={onBack} />
            
            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.stepperContainer}>
                    <SteperRecovery 
                        activeStep={step} 
                        labels={["", "", "", "", ""]} 
                        icons={["person", "place", "inbox", "info", "checklist"]} 
                    />
                </View>
                
                {/* InfoCard */}
                <InfoCard
                    leftIconCustom={<GenericBoxIcon />}
                    topText="Nombre"
                    bottomText={nameBottomText}
                    onEditPress={onEditName}
                    selected={nameBottomText !== null && nameBottomText !== ''}
                />
            </ScrollView>

            <View style={styles.footer}>
                <Button
                    text="Continuar"
                    onPress={onContinue}
                    disabled={!(nameBottomText !== null && nameBottomText !== '')}
                />
            </View>

            <DestinationSelectionModal
                visible={nameModalVisible}
                onClose={onCloseNameModal}
                firstOption={{
                    leftIconCustom: <GenericEditManualIcon />,
                    topText: 'Ingreso manual',
                    bottomText: null,
                    onEditPress: onSelectManualName,
                }}
                secondOption={{
                    leftIconCustom: <GenericAddressIcon />,
                    topText: 'Desde mis contactos',
                    bottomText: null,
                    onEditPress: onSelectFromContacts,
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
    contentContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    placeholder: {
        fontSize: 16,
        color: ColorManager.secondary140,
        textAlign: 'center',
    },
    footer: {
        padding: 24,
        backgroundColor: ColorManager.backgroundPrimary,
    },
});

export default Flow6;
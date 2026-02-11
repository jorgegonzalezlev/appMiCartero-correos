import InfoCard from '@/components/ui/molecules/info_card/info_card';
import { ColorManager } from '@/constants/ColorManager';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import {
    Modal,
    StyleSheet,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View
} from 'react-native';

interface DestinationOptionProps {
    leftIcon?: keyof typeof MaterialIcons.glyphMap;
    leftIconCustom?: React.ReactNode;
    topText: string;
    bottomText?: string | null;
    onPress?: () => void;
    onEditPress?: () => void;
    selected?: boolean;
    noBorder?: boolean;
    borderEnabled?: boolean;
}

interface DestinationSelectionModalProps {
    visible: boolean;
    onClose: () => void;
    firstOption: DestinationOptionProps;
    secondOption: DestinationOptionProps;
}

const DestinationSelectionModal: React.FC<DestinationSelectionModalProps> = ({
    visible,
    onClose,
    firstOption,
    secondOption,
}) => {
    const firstNoBorder = firstOption.noBorder ?? true;
    const firstBorderEnabled = firstOption.borderEnabled ?? false;
    const secondNoBorder = secondOption.noBorder ?? true;
    const secondBorderEnabled = secondOption.borderEnabled ?? false;

    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <TouchableWithoutFeedback>
                        <View style={styles.content}>
                            {firstOption.onPress && !firstOption.onEditPress ? (
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    onPress={firstOption.onPress}
                                >
                                    <InfoCard
                                        leftIcon={firstOption.leftIcon}
                                        leftIconCustom={firstOption.leftIconCustom}
                                        topText={firstOption.topText}
                                        bottomText={firstOption.bottomText ?? null}
                                        onEditPress={firstOption.onEditPress}
                                        selected={firstOption.selected}
                                        disableEdit={!firstOption.onEditPress}
                                        noBorder={firstNoBorder}
                                        borderEnabled={firstBorderEnabled}
                                    />
                                </TouchableOpacity>
                            ) : (
                                <InfoCard
                                    leftIcon={firstOption.leftIcon}
                                    leftIconCustom={firstOption.leftIconCustom}
                                    topText={firstOption.topText}
                                    bottomText={firstOption.bottomText ?? null}
                                    onEditPress={firstOption.onEditPress}
                                    selected={firstOption.selected}
                                    disableEdit={!firstOption.onEditPress}
                                    noBorder={firstNoBorder}
                                    borderEnabled={firstBorderEnabled}
                                />
                            )}

                            {secondOption.onPress && !secondOption.onEditPress ? (
                                <TouchableOpacity
                                    activeOpacity={0.8}
                                    onPress={secondOption.onPress}
                                >
                                    <InfoCard
                                        leftIcon={secondOption.leftIcon}
                                        leftIconCustom={secondOption.leftIconCustom}
                                        topText={secondOption.topText}
                                        bottomText={secondOption.bottomText ?? null}
                                        onEditPress={secondOption.onEditPress}
                                        selected={secondOption.selected}
                                        disableEdit={!secondOption.onEditPress}
                                        noBorder={secondNoBorder}
                                        borderEnabled={secondBorderEnabled}
                                    />
                                </TouchableOpacity>
                            ) : (
                                <InfoCard
                                    leftIcon={secondOption.leftIcon}
                                    leftIconCustom={secondOption.leftIconCustom}
                                    topText={secondOption.topText}
                                    bottomText={secondOption.bottomText ?? null}
                                    onEditPress={secondOption.onEditPress}
                                    selected={secondOption.selected}
                                    disableEdit={!secondOption.onEditPress}
                                    noBorder={secondNoBorder}
                                    borderEnabled={secondBorderEnabled}
                                />
                            )}
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: ColorManager.backgroundModal,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        width: '90%',
        backgroundColor: ColorManager.onPrimary,
        borderRadius: 8,
        padding: 16,
    },
});

export default DestinationSelectionModal;

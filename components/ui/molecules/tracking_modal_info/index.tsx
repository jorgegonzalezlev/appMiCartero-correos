import CodeTracking from '@/assets/svg/codeTracking';
import { ColorManager } from '@/constants/ColorManager';
import React from 'react';
import { Modal, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from "@/components/ui/atoms/MerkenButton";

interface TrackingModalInfoProps {
    visible: boolean;
    onClose: () => void;
}

const TrackingModalInfo: React.FC<TrackingModalInfoProps> = ({ visible, onClose }) => (
    <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={onClose}
    >
        <View style={styles.overlay}>
            <View style={styles.dialog}>
                <View style={styles.titleContainer}>
                    <Text style={styles.title}>Código de seguimiento</Text>
                    <View style={{ height: 18 }} />
                    <CodeTracking/>
                    <View style={{ height: 12 }} />
                </View>
                <ScrollView contentContainerStyle={styles.contentContainer}>
                    <Text style={styles.contentText}>
                        Este código lo encontrarás en la etiqueta adherida a la caja, con un texto en negrita de 12 caracteres (como en la foto).
                    </Text>
                </ScrollView>
                <View style={styles.actions}>
                    <Button text="Entendido" onPress={onClose} />
                </View>
            </View>
        </View>
    </Modal>
);

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.25)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    dialog: {
        backgroundColor: ColorManager.appBarBackgroundWhite,
        borderRadius: 8,
        padding: 24,
        margin: 10,
        elevation: 4,
        width: '90%',
        height: 'auto',
    },
    titleContainer: {
        alignItems: 'flex-start',
        width: '100%',
    },
    image: {
        width: '100%',
        height: 120,
        borderRadius: 8,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        marginTop: 0,
    },
    contentContainer: {
        paddingVertical: 16,
    },
    contentText: {
        fontSize: 14,
        fontWeight: '400',
        color: ColorManager.secondary40,
        lineHeight: 20,
    },
    actions: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 16,
    },
    buttonText: {
        fontSize: 18,
        fontWeight: '500',
        color: ColorManager.primary,
        textAlign: 'right',
    },
});

export default TrackingModalInfo;
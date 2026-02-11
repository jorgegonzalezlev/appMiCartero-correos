import { ColorManager } from '@/constants/ColorManager';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface MenuBottomDialogModalProps {
    open: boolean;
    onClose: () => void;
}

export const MenuBottomDialogModal: React.FC<MenuBottomDialogModalProps> = ({ open, onClose }) => {
    const router = useRouter();
    const { height } = Dimensions.get('window');
    const translateY = useRef(new Animated.Value(height)).current;
    const [modalVisible, setModalVisible] = useState(open);

    useEffect(() => {
        if (open) {
            setModalVisible(true);
            Animated.timing(translateY, {
                toValue: 0,
                duration: 260,
                useNativeDriver: true,
            }).start();
        } else {
            // animate out, then hide modal
            Animated.timing(translateY, {
                toValue: height,
                duration: 180,
                useNativeDriver: true,
            }).start(() => setModalVisible(false));
        }
    }, [open, height, translateY]);

    return (
        <Modal visible={modalVisible} transparent animationType="none" onRequestClose={onClose}>
            <View style={styles.backdrop}>
                <TouchableOpacity style={styles.backdropTouchable} activeOpacity={1} onPress={onClose} />
                <Animated.View style={[styles.sheet, { transform: [{ translateY }] }]}>
                    <TouchableOpacity style={styles.closeButton} onPress={onClose} accessibilityRole="button">
                        <Text style={styles.closeIcon}>×</Text>
                    </TouchableOpacity>

                    <Text style={styles.title}>Servicios</Text>

                    <View style={styles.squaresRow}>
                        <TouchableOpacity
                            style={styles.optionButton}
                            onPress={() => {
                                router.push('/postal_code');
                                onClose();
                            }}
                            accessibilityRole="button"
                            accessibilityLabel="codigo postal"
                        >
                            <MaterialIcons name="markunread-mailbox" size={24} color={ColorManager.primary} />
                            <Text style={styles.optionLabel}>Código Postal</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.optionButton}
                            onPress={() => {
                                router.push('/tracking');
                                onClose();
                            }}
                            accessibilityRole="button"
                            accessibilityLabel="historial envio"
                        >
                            <MaterialIcons name="local-shipping" size={24} color={ColorManager.primary} />
                            <Text style={styles.optionLabel}>Seguimiento</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.optionButton}
                            onPress={() => {
                                router.push('/quote');
                                onClose();
                            }}
                            accessibilityRole="button"
                            accessibilityLabel="Cotizador"
                        >
                            <MaterialIcons name="monetization-on" size={24} color={ColorManager.primary} />
                            <Text style={styles.optionLabel}>Cotiza</Text>
                        </TouchableOpacity>
                    </View>
                </Animated.View>
            </View>
        </Modal>
    );
};

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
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
        minHeight: 200,
        paddingTop: 40,
        alignItems: 'center',
        shadowColor: 'transparent',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.15,
        marginBottom: 32,
    },
    closeButton: {
        position: 'absolute',
        top: -32,
        left: width / 2 - 32,
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: ColorManager.appBarBackgroundWhite,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: ColorManager.secondary80,
    },
    closeIcon: {
        fontSize: 32,
        color: ColorManager.secondary40,
        fontWeight: 'bold',
        lineHeight: 32,
    },
    squaresRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '80%',
        marginTop: 18,
    },
    title: {
        fontSize: 16,
        fontWeight: '500',
        color: ColorManager.secondary20,
        textAlign: 'center',
        lineHeight: 21,
        letterSpacing: 0.1,
        marginTop: 4,
    },
    optionButton: {
        width: 95,
        height: 95,
        backgroundColor: ColorManager.appBarBackgroundWhite,
        borderWidth: 1,
        borderColor: ColorManager.secondary80,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    optionLabel: {
        marginTop: 8,
        fontSize: 12,
        color: ColorManager.secondary40,
        fontWeight: '400',
        textAlign: 'center',
        lineHeight: 14,
        letterSpacing: 0.4,
    },
});

export default MenuBottomDialogModal;

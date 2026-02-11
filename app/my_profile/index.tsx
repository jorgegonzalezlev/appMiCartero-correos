import Avatar from '@/components/ui/atoms/avatar';
import Button from '@/components/ui/atoms/button';
import CardListOptions from '@/components/ui/molecules/card_list';
import { ColorManager } from '@/constants/ColorManager';
import useProfileStore from '@/stores/auth/profile';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useProfileActions } from './_layout';
import {useSafeAreaInsets} from "react-native-safe-area-context";
import AppBar from "@/components/ui/molecules/appbar";
import {useNavigation} from "expo-router";

// Los handlers ahora provienen del contexto definido en el layout


const MyProfileDetailsScreen = () => {
    const { name, last_name, mail, image, doc, phone } = useProfileStore();
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    const {
        handleEditProfile,
        handleNotifications,
        handleMyCartero,
        handleMessages,
        handleAvatarClick,
    } = useProfileActions();

    return (
        <View style={[styles.container, {paddingBottom: insets.bottom}]}>
            <AppBar
                title="Mi Perfil"
                onBack={()=> navigation.goBack()}
                rightIcon={'person'}
                onRightPress={()=> console.log('right icon pressed')}
            />
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
            >
                <View style={styles.cardContainer}>
                    <View style={styles.card}>
                        {/* Avatar Section */}
                        <View style={styles.avatarContainer}>
                            <Avatar
                                image={image}
                                radius={52}
                                editEnabled={false}
                                onTap={handleAvatarClick}
                            />
                        </View>

                        {/* Personal Data Section */}
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>
                                MIS DATOS PERSONALES (REMITENTE)
                            </Text>
                        </View>

                        <View style={styles.dataRow}>
                            <Text style={styles.userName}>
                                {name} {last_name}
                            </Text>
                        </View>

                        <View style={styles.dataRow}>
                            <Text style={styles.dataText}>
                                {mail}
                            </Text>
                        </View>

                        <View style={styles.dataRow}>
                            <Text style={styles.dataText}>
                                Rut: {doc}
                            </Text>
                        </View>

                        <View style={styles.dataRow}>
                            <Text style={styles.dataText}>
                                Teléfono: {phone ? `+56 9 ${phone.toString().substring(1).match(/.{1,4}/g)?.join(' ')}` : 'No disponible'}
                            </Text>
                        </View>

                        <View style={styles.buttonContainer}>
                            <Button
                                title="Editar información"
                                variant="outlined"
                                fullWidth
                                icon="create-outline"
                                onPress={handleEditProfile}
                            />
                        </View>

                        <CardListOptions
                            title="Notificaciones"
                            noBold={true}
                            onPress={handleNotifications}
                            icon="notifications-outline"
                            hideArrow={true}
                            circleMount={true}
                            circleMountValue={3}
                        />

                     {/*   <CardListOptions
                            title="Mi Cartero"
                            noBold={true}
                            onPress={handleMyCartero}
                            icon="person-outline"
                            hideArrow={true}
                        />

                        <CardListOptions
                            title="Mensajes"
                            noBold={true}
                            onPress={handleMessages}
                            icon="chatbox-outline"
                            hideArrow={true}
                            circleMount={true}
                            circleMountValue={5}
                        />*/}
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: ColorManager.onPrimary,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 72,
    },
    cardContainer: {
        padding: 16,
        paddingTop: 24,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        padding: 16,
        paddingTop: 24,
    },
    avatarContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 24,
    },
    sectionHeader: {
        marginTop: 24,
        marginBottom: 8,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '500',
        color: '#666666',
        letterSpacing: 0.5,
    },
    dataRow: {
        marginTop: 8,
    },
    userName: {
        fontSize: 22,
        fontWeight: '500',
        color: '#222222',
        lineHeight: 28.6,
    },
    dataText: {
        fontSize: 14,
        fontWeight: '400',
        color: '#222222',
    },
    buttonContainer: {
        paddingVertical: 24,
    },
});

export default MyProfileDetailsScreen;
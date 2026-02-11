import OfficesLayout from "@/app/offices/_layout";
import { BgLogoHome } from "@/assets/svg/bg-logo-home";
import { IconBoxStatic } from "@/assets/svg/icon-box-static";
import { IconCartero } from "@/assets/svg/icon-cartero";
import { IconTrace } from "@/assets/svg/icon-trace";
import { IconBoxMove } from "@/assets/svg/IconBoxMove";
import HomeButton from "@/components/ui/molecules/homeButton";
import { InfoSnackbarAlert } from "@/components/ui/molecules/info_snackbar_alert";
import MenuBottomDialogModal from "@/components/ui/organism/menuBottomDialogModal";
import useProfileStore from "@/stores/auth/profile";
import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import React, { useEffect } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface HomeScreenProps {
  onGoToMailbox: () => void;
  onGoToTracking: () => void;
  onGoToModal: () => void;
  showModalMailbox: boolean;
  selected?: number;
  onTabChange?: (index: number) => void;
}

export default function HomeScreen({ onGoToMailbox, onGoToTracking, onGoToModal, showModalMailbox, selected = 0, onTabChange }: HomeScreenProps) {
    const [menuOpen, setMenuOpen] = React.useState(false);
    const { name, loading } = useProfileStore(state => state)
    const insets = useSafeAreaInsets();

    useEffect(() => {
        console.log('user', name)
    }, [name]);

    return (
        <View style={{ flex: 1, backgroundColor: '#fff', paddingBottom: insets.bottom }}>
            <View style={styles.container}>
                {selected === 0 && <ScrollView 
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 132 }}
                >
                    <View style={styles.greetingsContainer}>
                        <View style={{
                            position: 'absolute', height: '120%',
                            width: '100%', marginTop: 16
                        }}>
                            <BgLogoHome />
                        </View>
                        <View style={{ alignItems: "center", marginBottom: 20 }}>
                            <Text style={styles.hello}>Hola {name} </Text>
                            <Text style={styles.welcome}>Te damos la bienvenida a tu app de CorreosChile.</Text>
                        </View>
                    </View>

                    <View style={styles.contentContainer}>

                        {showModalMailbox && (
                            <View style={styles.snackbarContainer}>
                                <InfoSnackbarAlert
                                    icon="warning-amber"
                                    text="Tienes procesos pendientes"
                                    actionText="Ir"
                                    onActionPress={onGoToModal}
                                />
                            </View>
                        )}

                        <View style={styles.buttonContainer}>
                            <Text style={styles.mainCardText}>Envía y recibe paquete con nosotros</Text>
                            <HomeButton
                                style={{ marginBottom: 8 }}
                                icon={<IconCartero />}
                                title={'Envía desde tu casa'}
                                subtitle={'en pocos pasos.'}
                            />
                            <HomeButton
                                style={{ marginBottom: 8 }}
                                icon={<IconBoxStatic />}
                                title={'Recibe un envío'}
                                subtitle={'o cambia el destino de entrega.'}
                            />
                            <HomeButton
                                icon={<IconBoxMove />}
                                title={'Haz un envío'}
                                subtitle={'a domicilio o sucursal.'}
                                onPress={onGoToMailbox}
                            />

                        </View>
                    </View>
                    <View style={[styles.contentContainer, { marginTop: 24 }]}>
                        <View style={styles.buttonContainer}>
                            <Text style={styles.mainCardText}>¿Buscas un envío?</Text>
                            <HomeButton icon={<IconTrace />} title={"Haz el seguimiento"}
                                subtitle={"ingresando el código"} onPress={onGoToTracking} /></View>
                    </View>
                </ScrollView>}
                {selected === 1 && <OfficesLayout />}
                <View style={styles.bottomMenu}>
                    <TouchableOpacity style={selected === 0 ? styles.menuItemSelected : styles.menuItem}
                        onPress={() => onTabChange?.(0)}>
                        <MaterialIcons name="home" size={28} color={selected === 0 ? `#D61500` : 'default'} />
                    </TouchableOpacity>
                    <TouchableOpacity style={selected === 1 ? styles.menuItemSelected : styles.menuItem}
                        onPress={() => onTabChange?.(1)}>
                        <MaterialIcons name="store" size={28} color={selected === 1 ? `#D61500` : 'default'} />
                    </TouchableOpacity>
                    {/*<TouchableOpacity style={selected === 2 ? styles.menuItemSelected : styles.menuItem}
                        onPress={() => onTabChange?.(2)}>
                        <MaterialCommunityIcons name="whatsapp" size={28}
                            color={selected === 2 ? `#D61500` : 'default'} />
                    </TouchableOpacity>
                    */}
                    <TouchableOpacity style={selected === 3 ? styles.menuItemSelected : styles.menuItem}
                        onPress={() => setMenuOpen(true)}>
                        <MaterialCommunityIcons name="view-grid-plus" size={28}
                            color={selected === 3 ? `#D61500` : 'default'} />
                    </TouchableOpacity>
                </View>
                <MenuBottomDialogModal open={menuOpen} onClose={() => setMenuOpen(false)} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: "space-between"
    },
    hello: {
        marginTop: 20,
        textAlign: 'center',
        color: '#FFFFFF',
        fontSize: 24,
        fontWeight: '700',
        fontFamily: 'Roboto_700Bold',
        marginBottom: 4,
        lineHeight: 32,
    },
    welcome: {
        textAlign: 'center',
        fontSize: 16,
        fontWeight: '400',
        fontFamily: 'Roboto_400Regular',
        lineHeight: 20,
        color: '#FFFFFF',
        marginBottom: 20,
    },
    bottomMenu: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderColor: '#eee',
    },
    menuItem: {
        height: '100%',
        marginVertical: 12,
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        flex: 1,
    },
    menuItemSelected: {
        height: '100%',
        marginVertical: 12,
        justifyContent: 'center',
        backgroundColor: '#FFDAD2',
        alignItems: 'center',
        flex: 1,
    },
    greetingsContainer: {
        backgroundColor: '#D61500',
        height: '100%',
        maxHeight: 166,
        width: '100%',
    },
    contentContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 8,
        paddingHorizontal: 16,
        marginTop: -8
    },
    snackbarContainer: {
        paddingTop: 16,
        paddingBottom: 24,
    },
    buttonContainer: {
        backgroundColor: '#FFFFFF',
        borderColor: '#F1F1F1',
        borderWidth: 1,
        borderRadius: 8,
        padding: 16,
        marginTop: -8
    },
    mainCardText: {
        marginBottom: 16,
        textAlign: 'center',
        color: '#212121',
        fontSize: 20,
        fontWeight: '500',
        fontFamily: 'Roboto_500Medium',
        lineHeight: 21,
        letterSpacing: 0.1
    },
});

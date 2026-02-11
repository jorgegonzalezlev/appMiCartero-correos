import React, {useEffect} from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import { useRouter, usePathname } from 'expo-router';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import useAuthStore from "@/stores/auth/auth";
import useTallasStore from "@/stores/selling/tallas";

export default function CustomDrawerContent(props: any) {
    const router = useRouter();
    const pathname = usePathname();       // Obtiene la ruta actual, ejemplo "/historial"

    // Para comparar, podemos quitar la “/” inicial
    const currentRoute = pathname.replace(/^\//, '');
    const reset = useAuthStore(action => action.resetAuthTokens)
    const fetchTallas = useTallasStore(action => action.fetchTallas)

    useEffect(()=>{
        fetchTallas()
    },[])

    return (
        <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContainer}>
            {/* Header del Drawer */}
            <View style={styles.header}>
                <Text style={styles.headerText}>Menú</Text>
            </View>

            {/* Sección de Opciones Principales */}
            <View style={styles.mainSection}>
                {/* Historial de envíos */}
                <DrawerItem
                    label="Historial de envíos"
                    icon={({ color, size }) => (
                        <MaterialCommunityIcons
                            name="history"
                            size={size}
                            color={currentRoute === 'historial' ? '#fff' : color}
                        />
                    )}
                    onPress={() => router.push('/shipping_history')}
                    style={[
                        styles.drawerItem,
                        currentRoute === 'historial' && styles.activeDrawerItem,
                    ]}
                    labelStyle={[
                        styles.drawerLabel,
                        currentRoute === 'historial' && styles.activeDrawerLabel,
                    ]}
                    focused={currentRoute === 'historial'}
                />

                {/* Mis direcciones */}
                <DrawerItem
                    label="Mis direcciones"
                    icon={({ color, size }) => (
                        <MaterialCommunityIcons
                            name="map-marker"
                            size={size}
                            color={currentRoute === 'direcciones' ? '#fff' : color}
                        />
                    )}
                    onPress={() => router.push('/address')}
                    style={[
                        styles.drawerItem,
                        currentRoute === 'direcciones' && styles.activeDrawerItem,
                    ]}
                    labelStyle={[
                        styles.drawerLabel,
                        currentRoute === 'direcciones' && styles.activeDrawerLabel,
                    ]}
                    focused={currentRoute === 'direcciones'}
                />

                {/* Mis retiros */}
                <DrawerItem
                    label="Mis retiros"
                    icon={({ color, size }) => (
                        <MaterialCommunityIcons
                            name="package-variant"
                            size={size}
                            color={currentRoute === 'retiros' ? '#fff' : color}
                        />
                    )}
                    onPress={() => {
                        console.log('Navegando a /retiros');
                        //router.push('/retiros');
                    }}
                    style={[
                        styles.drawerItem,
                        currentRoute === 'retiros' && styles.activeDrawerItem,
                    ]}
                    labelStyle={[
                        styles.drawerLabel,
                        currentRoute === 'retiros' && styles.activeDrawerLabel,
                    ]}
                    focused={currentRoute === 'retiros'}
                />

                {/* Mis contactos */}
                <DrawerItem
                    label="Mis contactos"
                    icon={({ color, size }) => (
                        <MaterialCommunityIcons
                            name="account-multiple"
                            size={size}
                            color={currentRoute === 'contactos' ? '#fff' : color}
                        />
                    )}
                    onPress={() => router.push('/contacts')}
                    style={[
                        styles.drawerItem,
                        currentRoute === 'contactos' && styles.activeDrawerItem,
                    ]}
                    labelStyle={[
                        styles.drawerLabel,
                        currentRoute === 'contactos' && styles.activeDrawerLabel,
                    ]}
                    focused={currentRoute === 'contactos'}
                />

                {/* Mis casillas */}
                <DrawerItem
                    label="Mis casillas"
                    icon={({ color, size }) => (
                        <MaterialCommunityIcons
                            name="inbox-multiple"
                            size={size}
                            color={currentRoute === 'casillas' ? '#fff' : color}
                        />
                    )}
                    onPress={() => router.push('/inbox')}
                    style={[
                        styles.drawerItem,
                        currentRoute === 'casillas' && styles.activeDrawerItem,
                    ]}
                    labelStyle={[
                        styles.drawerLabel,
                        currentRoute === 'casillas' && styles.activeDrawerLabel,
                    ]}
                    focused={currentRoute === 'casillas'}
                />

                {/* Reservar hora */}
                {/*<DrawerItem
                    label="Reservar hora"
                    icon={({ color, size }) => (
                        <MaterialCommunityIcons
                            name="calendar-clock"
                            size={size}
                            color={currentRoute === 'reservar' ? '#fff' : color}
                        />
                    )}
                    onPress={() => {
                        console.log('Navegando a /reservar');
                        //router.push('/reservar');
                    }}
                    style={[
                        styles.drawerItem,
                        currentRoute === 'reservar' && styles.activeDrawerItem,
                    ]}
                    labelStyle={[
                        styles.drawerLabel,
                        currentRoute === 'reservar' && styles.activeDrawerLabel,
                    ]}
                    focused={currentRoute === 'reservar'}
                />*/}
            </View>

            {/* Separador */}
            <View style={styles.separator} />

            {/* Sección Inferior */}
            <View style={styles.bottomSection}>
                {/* Configuración */}
                <DrawerItem
                    label="Configuración"
                    icon={({ color, size }) => (
                        <Ionicons
                            name="settings-outline"
                            size={size}
                            color={currentRoute === 'configuracion' ? '#fff' : color}
                        />
                    )}
                    onPress={() => router.push('/configuration')}
                    style={[
                        styles.drawerItem,
                        currentRoute === 'configuracion' && styles.activeDrawerItem,
                    ]}
                    labelStyle={[
                        styles.drawerLabel,
                        currentRoute === 'configuracion' && styles.activeDrawerLabel,
                    ]}
                    focused={currentRoute === 'configuracion'}
                />

                {/* Ayuda */}
                <DrawerItem
                    label="Ayuda"
                    icon={({ color, size }) => (
                        <Ionicons
                            name="help-circle-outline"
                            size={size}
                            color={currentRoute === 'ayuda' ? '#fff' : color}
                        />
                    )}
                    onPress={() => router.push('/help')}
                    style={[
                        styles.drawerItem,
                        currentRoute === 'ayuda' && styles.activeDrawerItem,
                    ]}
                    labelStyle={[
                        styles.drawerLabel,
                        currentRoute === 'ayuda' && styles.activeDrawerLabel,
                    ]}
                    focused={currentRoute === 'ayuda'}
                />

                {/* Cerrar sesión */}
                <DrawerItem
                    label="Cerrar sesión"
                    icon={({ color, size }) => (
                        <MaterialCommunityIcons
                            name="exit-to-app"
                            size={size}
                            color={color}
                        />
                    )}
                    onPress={() => {
                        reset()
                        router.replace('/login')
                    }}
                    style={styles.drawerItem}
                    labelStyle={styles.drawerLabel}
                />
            </View>

            {/* Footer con Redes Sociales */}
            <View style={styles.footer}>
                <Text style={styles.footerText}>Síguenos</Text>
                <View style={styles.socialIcons}>
                    <TouchableOpacity style={styles.socialIcon}>
                        <Ionicons name="logo-instagram" size={24} color="#666" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.socialIcon}>
                        <Ionicons name="logo-twitter" size={24} color="#666" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.socialIcon}>
                        <Ionicons name="logo-linkedin" size={24} color="#666" />
                    </TouchableOpacity>
                </View>
            </View>
        </DrawerContentScrollView>
    );
}

const styles = StyleSheet.create({
    drawerContainer: {
        flex: 1,
    },
    header: {
        padding: 20,
    },
    headerText: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    mainSection: {
        marginTop: 8,
    },
    drawerItem: {
        marginVertical: 0,
    },
    drawerLabel: {
        fontSize: 16,
    },
    activeDrawerItem: {
        backgroundColor: '#007AFF',
    },
    activeDrawerLabel: {
        color: '#fff',
    },
    separator: {
        height: 1,
        backgroundColor: '#eee',
        marginVertical: 8,
    },
    bottomSection: {
        marginTop: 8,
    },
    footer: {
        marginTop: 'auto',
        padding: 20,
    },
    footerText: {
        fontSize: 14,
        marginBottom: 8,
        color: '#888',
    },
    socialIcons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: 120,
    },
    socialIcon: {
        padding: 5,
    },
});

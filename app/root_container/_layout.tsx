import {useWindowDimensions, View, TouchableOpacity, StyleSheet} from "react-native";
import {LogoHeader} from "@/assets/svg/logo-header";
import {MaterialIcons, Ionicons} from "@expo/vector-icons";
import {router, useNavigationContainerRef} from "expo-router";
import {Drawer} from 'expo-router/drawer';
import {GestureHandlerRootView} from "react-native-gesture-handler";
import CustomDrawerContent from "@/app/root_container/drawer_content";
import React from "react";
import { ColorManager } from "@/constants/ColorManager";


export default function RootLayout() {
    const dimensions = useWindowDimensions();
    const navigation = useNavigationContainerRef();

    return (
        <GestureHandlerRootView style={{flex: 1}}>
            <Drawer
                drawerContent={(props) => <CustomDrawerContent {...props} />}
                screenOptions={{
                    drawerType: dimensions.width >= 768 ? 'permanent' : 'front',
                    drawerStyle: {height: dimensions.height},
                    // Estilos del header:
                    headerStyle: {backgroundColor: '#D61500'},
                    headerTintColor: ColorManager.onPrimary, // color del título y botones
                    headerTitleStyle: {fontWeight: '600', fontSize: 18},
                    headerTitleAlign: 'center',
                    headerShadowVisible: false, // oculta la línea/sombra inferior,
                    headerTitle: () => <LogoHeader fill="#FFFFFF" height={24}/>,
                    headerLeft: dimensions.width >= 768 ? undefined : () => (
                        <TouchableOpacity
                            style={{marginLeft: 16}}
                            accessibilityRole="button"
                            accessibilityLabel="Abrir menú de navegación"
                            hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}
                            onPress={() => navigation.dispatch({ type: "TOGGLE_DRAWER" })}
                            //style={{ marginLeft: 16 }}
                        >
                            <MaterialIcons name="menu" size={24} color="#FFFFFF"/>
                        </TouchableOpacity>
                    ),

                    headerRight: () => (
                        <View style={{flexDirection: 'row', marginRight: 16}}>
                            <TouchableOpacity style={{marginRight: 16}}>
                                <MaterialIcons name="notification-important" size={24} color="#FFFFFF"/>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={()=> router.push('/my_profile')}>
                                <Ionicons name="person-circle-outline" size={24} color="#FFFFFF"/>
                            </TouchableOpacity>
                        </View>
                    )
                }}
            >
            </Drawer>
        </GestureHandlerRootView>
    )
}

const styles = StyleSheet.create({
    headerContainer: {
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    menuTitle: {
        fontSize: 16,
        fontWeight: '600',
    },
    divider: {
        height: 1,
        backgroundColor: '#E0E0E0',
        marginVertical: 8,
    },
    rowExample: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
    },
    rowText: {
        marginLeft: 8,
        fontSize: 14,
    },
});

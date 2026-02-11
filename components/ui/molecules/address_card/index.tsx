import { ColorManager } from '@/constants/ColorManager';
import { Entypo, Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Menu, MenuItem } from 'react-native-material-menu';


interface AddressCardProps {
    alias: string;
    address: string;
    additionalInfo?: string;
    commune: string;
    phone: string;
    postalCode: string;
    favorite?: boolean;
    selected?: boolean;
    onPress?: () => void;
    onEdit?: () => void;
    onDelete?: () => void;
    onFavoritePress?: () => void;
}


export default function AddressCard({
                                        alias,
                                        address,
                                        additionalInfo,
                                        commune,
                                        phone,
                                        postalCode,
                                        favorite = false,
                                        selected = false,
                                        onPress,
                                        onEdit,
                                        onDelete,
                                        onFavoritePress,
                                    }: AddressCardProps) {
    const [visible, setVisible] = useState(false);
    const hideMenu = () => setVisible(false);
    const showMenu = () => setVisible(true);


    return (


        <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
        <View style={[styles.card, selected && styles.cardSelected]}>
            <View style={styles.header}>
                <Text style={styles.alias}>@{alias}</Text>
                <View style={styles.headerIcons}>
                    <TouchableOpacity onPress={onFavoritePress}>
                        {favorite ?
                            <MaterialIcons name="star" size={22} color="#f4b400"/>
                            : <MaterialIcons name="star-border" size={22} color="#676767"/>
                        }
                    </TouchableOpacity>
                    <Menu
                        visible={visible}
                        animationDuration={150}
                        style={styles.menuContainer}
                        anchor={
                            <TouchableOpacity onPress={showMenu}>
                                <Entypo name="dots-three-vertical" size={18} color="#676767"/>
                            </TouchableOpacity>
                        }
                        onRequestClose={hideMenu}
                    >
                        <MenuItem
                            onPress={() => {
                                hideMenu();
                                onEdit?.();
                            }}
                        >
                            <View style={styles.menuItem}>
                                <MaterialIcons name="edit" size={20} color="#333"/>
                                <Text style={styles.menuText}>Editar</Text>
                            </View>
                        </MenuItem>

                        <MenuItem
                            onPress={() => {
                                hideMenu();
                                onDelete?.();
                            }}
                        >
                            <View style={styles.menuItem}>
                                <MaterialIcons name="delete" size={20} color="#d93025"/>
                                <Text style={[styles.menuText, {color: '#d93025'}]}>Eliminar</Text>
                            </View>
                        </MenuItem>
                    </Menu>
                </View>
            </View>

            <View style={styles.divider}/>

            <View style={styles.row}>
                <Ionicons name="location-outline" size={20} color="#676767"/>
                <View style={styles.textBlock}>
                    <Text style={styles.label}>Dirección</Text>
                    <Text style={styles.value}>{address}</Text>
                </View>
            </View>

            {additionalInfo && (
                <View style={styles.row}>
                    <MaterialIcons name="directions" size={18} color="#676767"/>
                    <View style={styles.textBlock}>
                        <Text style={styles.label}>Información adicional</Text>
                        <Text style={styles.value}>{additionalInfo}</Text>
                    </View>
                </View>
            )}

            <View style={styles.row}>
                <MaterialCommunityIcons name="map-outline" size={20} color="#676767"/>
                <View style={styles.textBlock}>
                    <Text style={styles.label}>Comuna</Text>
                    <Text style={styles.value}>{commune}</Text>
                </View>
            </View>

            <View style={styles.row}>
                <MaterialIcons name="phone-android" size={20} color="#676767"/>
                <View style={styles.textBlock}>
                    <Text style={styles.label}>Teléfono</Text>
                    <Text style={styles.value}>{phone}</Text>
                </View>
            </View>

            <View style={styles.row}>
                <MaterialIcons name="markunread-mailbox" size={18} color="#676767"/>
                <View style={styles.textBlock}>
                    <Text style={styles.label}>Código Postal</Text>
                    <Text style={styles.value}>{postalCode}</Text>
                </View>
            </View>
        </View>
        </TouchableOpacity>


    );
}


const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 16,
        elevation: 2,
        borderWidth: 1,
        borderColor: '#E5E5E5',
        marginVertical: 8,
    },
    cardSelected: {
        borderColor: ColorManager.primary80,
        borderWidth: 2,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    alias: {
        color: '#d93025',
        fontWeight: '600',
        fontSize: 16,
    },
    headerIcons: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    divider: {
        borderBottomColor: '#eee',
        borderBottomWidth: 1,
        marginVertical: 8,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    textBlock: {
        marginLeft: 10,
        flex: 1,
    },
    label: {
        color: '#676767',
        fontSize: 13,
    },
    value: {
        color: '#212121',
        fontWeight: '600',
        fontSize: 15,
    },
    menuContainer: {
        borderRadius: 8,
        elevation: 5,
        backgroundColor: '#fff',
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuText: {
        fontSize: 15,
        marginLeft: 10,
        color: '#333',
    },
});
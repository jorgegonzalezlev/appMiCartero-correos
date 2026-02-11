import React, { useMemo, useState } from 'react';
import {Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import ContactCard from '@/components/ui/molecules/contact_card';
import useContactsStore, { Contact } from '@/stores/contacts/contacts';
import {router} from "expo-router";
import { ChipHorizontal } from '@/components/ui/molecules/chip_horizontal';
import {ColorManager} from "@/constants/ColorManager";

interface ContactsViewProps {
  contacts?: Contact[] | undefined;
}

export default function ContactsView({ contacts }: ContactsViewProps) {
  const { deleteContact, contactLists, setFavoriteContact } = useContactsStore();
  const [selectedFilter, setSelectedFilter] = useState<number>(0); // 0 = Todos

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedContactId, setSelectedContactId] = useState<number | null>(null);

  const handleFavoritePress = (id: number, isFavorite: boolean) => {
    if (!isFavorite) {
      setSelectedContactId(id);
      setModalVisible(true);
    }
  };

  const confirmFavorite = async () => {
    if (selectedContactId !== null) {
      await setFavoriteContact(selectedContactId);
      setModalVisible(false);
      setSelectedContactId(null);
    }
  };

  // Opciones para los chips: "Todos" + nombres de listas del store
  const chipOptions = useMemo(
    () => ["Todos", ...((contactLists || []).map((l) => l.nombreLista))],
    [contactLists]
  );

  // Fuente base: si vienen por props usamos esas, sino dejamos lista vacía
  const baseList = contacts ?? [];

  // Filtrado por lista seleccionada
  const list = useMemo(() => {
    if (selectedFilter === 0) return baseList;
    const meta = contactLists[selectedFilter - 1];
    if (!meta) return baseList;
    return baseList.filter((c) => String(c.grupoDireccionesId) === String(meta.idLista));
  }, [baseList, selectedFilter, contactLists]);

  return (
    <>
      <View style={{ padding: 16 }}>
          {chipOptions.length > 1 && (
              <>
              <Text style={{marginBottom: 16}}>
                  FILTRAR POR LISTAS
              </Text>
              <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ paddingRight: 4 }}
                  style={{ marginBottom: 12 }}
              >
                  <ChipHorizontal
                      options={chipOptions}
                      initialSelected={0}
                      onSelect={setSelectedFilter}
                  />
              </ScrollView>
              </>
          )}

    <ScrollView>
      {/* Filtros por listas */}

      {list.map((c) => (
        <ContactCard
          key={c.uuid || String(c.id)}
          alias={c.nombreDireccion}
          name={[c.nombreContacto, c.apellidoContacto].filter(Boolean).join(' ')}
          phone={c.telefonoContacto}
          address={[c.calle, c.numero].filter(Boolean).join(' ')}
          commune={c.comuna}
          favorite={c.esFavorito}
          onDelete={() => deleteContact(c.id)}
          onFavoritePress={() => handleFavoritePress(c.id, !!c.esFavorito)}
          onEdit={() => {
            try {
              const cParam = JSON.stringify(c);
              router.push({ pathname: '/contacts/editContacts/step1', params: { c: cParam } });
            } catch (e) {
              router.push('/contacts/editContacts/step1');
            }
          }}
        />
      ))}
    </ScrollView>
      </View>
      <Modal
          visible={modalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Confirmación</Text>
            <Text style={styles.modalMessage}>
              Se va seleccionar ese contacto como favorito y reemplazando al anterior.
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={[styles.modalButton, styles.cancelButton]}
              >
                <Text style={styles.cancelText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                  onPress={confirmFavorite}
                  style={[styles.modalButton, styles.confirmButton]}
              >
                <Text style={styles.confirmText}>Confirmar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContent: {
    backgroundColor: ColorManager.onPrimary,
    borderRadius: 12,
    padding: 20,
    width: '100%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: ColorManager.primary,
    marginBottom: 8,
  },
  modalMessage: {
    fontSize: 14,
    color: ColorManager.secondary40,
    marginBottom: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  modalButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  cancelButton: {
    backgroundColor: ColorManager.secondary80,
  },
  confirmButton: {
    backgroundColor: ColorManager.primary,
    marginLeft: 12,
  },
  cancelText: {
    color: ColorManager.secondary20,
    fontWeight: '500',
  },
  confirmText: {
    color: ColorManager.onPrimary,
    fontWeight: '500',
  },
});
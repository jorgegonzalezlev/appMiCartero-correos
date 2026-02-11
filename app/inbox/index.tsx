import React, {useCallback, useMemo} from "react";
import { View, FlatList, Alert } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Appbar from "@/components/ui/molecules/appbar";
import { useNavigation, useRouter } from "expo-router";
import LoadingContainer from "@/components/ui/molecules/loadingContainer";
import EmptyStateInbox from "@/app/inbox/components/empty_state";
import useMailboxesStore, { Mailbox } from "@/stores/mailboxes/mailboxes";
import useAddressesStore from "@/stores/addresses/addresses";
import InboxCard from "@/components/ui/molecules/inbox_card";
import { useFocusEffect } from "@react-navigation/native";
import { useSnackbar } from "@/hooks/useSnackbar";

export default function InboxScreen() {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    const router = useRouter();
    const { showSnackbar } = useSnackbar();

    const mailboxes = useMailboxesStore((s) => s.mailboxes);
    const loadingMailboxes = useMailboxesStore((s) => s.loading);
    const getMailboxes = useMailboxesStore((s) => s.getMailboxes);

    const deleteAddress = useAddressesStore((s) => s.deleteAddress);
    const loadingAddress = useAddressesStore((s) => s.loading);

    const loading = loadingMailboxes || loadingAddress;

    // Cargar al enfocar la pantalla
    useFocusEffect(
      useCallback(() => {
          getMailboxes();
      }, [])
    );

    const data = useMemo(() => mailboxes || [], [mailboxes]);

    const handleDelete = async (id: string | number) => {
        Alert.alert(
            "Eliminar Casilla",
            "¿Estás seguro de que deseas eliminar esta casilla?",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Eliminar",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await deleteAddress(id);
                            await getMailboxes();
                            showSnackbar("Casilla eliminada correctamente");
                        } catch (error) {
                            showSnackbar("Error al eliminar la casilla");
                        }
                    }
                }
            ]
        );
    };

    return (
        <View style={{flex: 1, paddingBottom: insets.bottom, paddingStart: insets.left, paddingEnd: insets.right}}>
            <Appbar title={"Mis Casillas"} onBack={navigation.goBack}  rightIcon={data.length !== 0  ? "add" : undefined}
                    onRightPress={data.length !== 0  ? () => router.push("/inbox/addInbox") : undefined}/>
            <View style={{flex: 1}}>
                <LoadingContainer loading={loading}>
                    {data.length === 0 ? (
                      <EmptyStateInbox />
                    ) : (
                      <FlatList
                        contentContainerStyle={{ padding: 16 }}
                        data={data}
                        keyExtractor={(item, idx) => String(item?.id ?? item?.mailbox_number ?? idx)}
                        renderItem={({ item }: { item: Mailbox }) => (
                          <InboxCard
                            alias={String(item?.address_name || "")}
                            office={String(item?.office_name || item?.cod_office || "")}
                            address={`${String(item?.address_street || "")} ${String(item?.address_number || "")}`.trim()}
                            commune={String(item?.commune || "")}
                            inboxId={String(item?.mailbox_number || "")}
                            phone={String(item?.phone || "")}
                            onEdit={() => router.push({ pathname: "/inbox/editInbox", params: { id: item.id } })}
                            onDelete={() => item.id && handleDelete(item.id)}
                          />
                        )}
                      />
                    )}
                </LoadingContainer>
            </View>
        </View>
    );
}
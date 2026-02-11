import AddressView from "@/app/address/components/address_view";
import EmptyStateAddress from "@/app/address/components/empty_state";
import Appbar from "@/components/ui/molecules/appbar";
import LoadingContainer from "@/components/ui/molecules/loadingContainer";
import useAddressesStore from "@/stores/addresses/addresses";
import { useNavigation, useRouter } from "expo-router";
import React, { useEffect } from "react";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function AddressScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { getAddresses, addresses, loading } = useAddressesStore();
  const router = useRouter();

  useEffect(() => {
    getAddresses();
  }, [getAddresses]);

  useEffect(() => {
    console.log({ addresses });
    console.log({ loading });
  }, [addresses, loading]);

  const isEmpty = !addresses || addresses.length === 0;

  return (
    <View
      style={{
        flex: 1,
        paddingBottom: insets.bottom,
        paddingStart: insets.left,
        paddingEnd: insets.right,
      }}
    >
      <Appbar
        title={"Mis Direcciones"}
        onBack={navigation.goBack}
        rightIcon={!isEmpty ? "add" : undefined}
        onRightPress={
          !isEmpty ? () => router.push("/address/addAddress") : undefined
        }
      />
      <View style={{ flex: 1 }}>
        <LoadingContainer loading={!!loading}>
          {isEmpty ? (
            <EmptyStateAddress />
          ) : (
            <AddressView addresses={addresses} />
          )}
        </LoadingContainer>
      </View>
    </View>
  );
}

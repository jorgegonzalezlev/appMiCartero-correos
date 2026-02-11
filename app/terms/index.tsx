import React, { useEffect } from "react";
import { View, Text, ScrollView, StyleSheet, ActivityIndicator } from "react-native";
import useTermsStore from "@/stores/configuration/terms";
import useAuthStore from "@/stores/auth/auth";
import AppBar from "@/components/ui/molecules/appbar";
import { useSafeAreaInsets} from "react-native-safe-area-context";
import {useNavigation} from "expo-router";

const TermsScreen = () => {
  const { terms, isLoading, error, fetchTerms } = useTermsStore();
  const { token } = useAuthStore();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets()

  useEffect(() => {
    if (token) {
      fetchTerms(token);
    }
  }, [token, fetchTerms]);

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, {marginBottom: insets.bottom}]}>
      <AppBar title={"Términos y Condiciones"} onBack={() => navigation.goBack()}/>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.termsText}>{terms?.text}</Text>
        {terms?.updatedAt && (
          <Text style={styles.updatedAt}>
            Última actualización: {new Date(terms.updatedAt).toLocaleDateString()}
          </Text>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContent: {
    padding: 16,
  },
  termsText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#333",
  },
  updatedAt: {
    marginTop: 20,
    fontSize: 12,
    color: "#666",
    fontStyle: "italic",
    textAlign: "right",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  errorText: {
    color: "red",
    textAlign: "center",
  },
});

export default TermsScreen;

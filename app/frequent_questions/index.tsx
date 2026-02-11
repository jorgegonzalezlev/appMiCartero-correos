import type { FAQ } from "@/app/frequent_questions/_layout";
import Appbar from "@/components/ui/molecules/appbar";
import LoadingContainer from "@/components/ui/molecules/loadingContainer";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation, useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { TextInput } from "@/components/ui/atoms/MerkenInput";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export interface FrequentQuestionsData {
  type: string;
  typeIcon: keyof typeof MaterialIcons.glyphMap;
  data: DataContent[];
}

export interface DataContent {
  title: string;
  content: string;
  urlImage?: string;
}

interface FrequentQuestionsScreenProps {
  faqs: FAQ[];
  loading: boolean;
}

export default function FrequentQuestionsScreen({ faqs, loading }: FrequentQuestionsScreenProps) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const router = useRouter();
  const [searchText, setSearchText] = useState("");

  const faqData: FrequentQuestionsData[] = useMemo(() => {
    const categories = new Map<string, FAQ[]>();
    
    faqs.forEach((faq) => {
      if (!faq.isActive) return;
      
      const categoryName = faq.category.name;
      if (!categories.has(categoryName)) {
        categories.set(categoryName, []);
      }
      categories.get(categoryName)!.push(faq);
    });

    const iconMap: Record<string, keyof typeof MaterialIcons.glyphMap> = {
      "Envíos": "local-shipping",
      "Descuentos": "local-offer",
      "Canales de contacto": "question-answer",
      "Código Postal": "help-outline",
      "Entrega de envíos": "local-shipping",
      "Envíos Internacionales": "public",
      "Seguimiento de envíos": "track-changes",
    };

    return Array.from(categories.entries()).map(([categoryName, categoryFaqs]) => ({
      type: categoryName,
      typeIcon: iconMap[categoryName] || "help-outline",
      data: categoryFaqs.map((faq) => ({
        title: faq.question,
        content: faq.answer,
      })),
    }));
  }, [faqs]);

  const handleSearch = () => {
    if (searchText.trim()) {
      router.push({
        pathname: "/frequent_questions/searchView",
        params: { searchQuery: searchText, faqsJson: JSON.stringify(faqs) },
      });
    }
  };

  return (
    <LoadingContainer loading={loading}>
      <>
        <Appbar
          title="Preguntas Frecuentes"
          onBack={() => navigation.goBack()}
        />
        <ScrollView style={{ flex: 1, backgroundColor: "white" }}>
          <View style={{ paddingHorizontal: 16, paddingVertical: 24 }}>
            <TextInput
              placeholder="Buscar..."
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>

          <View style={{ paddingHorizontal: 16, gap: 12, paddingBottom: insets.bottom + 24 }}>
            {faqData.map((category, index) => (
              <TouchableOpacity
                key={index}
                onPress={() =>
                  router.push({
                    pathname: "/frequent_questions/searchView",
                    params: { category: category.type, faqsJson: JSON.stringify(faqs) },
                  })
                }
                style={{
                  backgroundColor: "#F5F5F5",
                  borderRadius: 12,
                  padding: 16,
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <View
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 24,
                    backgroundColor: "#E3F2FD",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <MaterialIcons name={category.typeIcon} size={24} color="#1976D2" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 16, fontWeight: "600", color: "#212121" }}>
                    {category.type}
                  </Text>
                  <Text style={{ fontSize: 14, color: "#757575", marginTop: 4 }}>
                    {category.data.length} {category.data.length === 1 ? "pregunta" : "preguntas"}
                  </Text>
                </View>
                <MaterialIcons name="chevron-right" size={24} color="#BDBDBD" />
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </>
    </LoadingContainer>
  );
}

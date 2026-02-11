import type { FAQ } from "@/app/frequent_questions/_layout";
import type { DataContent } from "@/app/frequent_questions/index";
import Appbar from "@/components/ui/molecules/appbar";
import { MaterialIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useNavigation } from "expo-router";
import React, { useMemo, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface CardResultFaqsProps {
  title: string;
  content: string;
  imageUrl?: string;
}

function CardResultFaqs({ title, content, imageUrl }: CardResultFaqsProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <TouchableOpacity
      onPress={() => setIsExpanded(!isExpanded)}
      style={{
        backgroundColor: "#FFF",
        borderRadius: 8,
        padding: 16,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: "#E7E0EC",
      }}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            letterSpacing: 0.1,
            color: "#1C1B1F",
            flex: 1,
            marginRight: 8,
          }}
        >
          {title}
        </Text>

        <MaterialIcons
          name={isExpanded ? "expand-less" : "expand-more"}
          size={24}
          color="#49454F"
        />
      </View>

      {isExpanded && (
        <View style={{ marginTop: 20 }}>
          <Text
            style={{
              fontSize: 12,
              fontWeight: "400",
              letterSpacing: 0.4,
              color: "#49454F",
              lineHeight: 16,
            }}
          >
            {content}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

export default function SearchViewScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const params = useLocalSearchParams();

  const category = params.category as string | undefined;
  const searchQuery = params.searchQuery as string | undefined;
  const faqsJson = params.faqsJson as string | undefined;

  const faqs: FAQ[] = useMemo(() => {
    if (!faqsJson) return [];
    try {
      return JSON.parse(faqsJson);
    } catch (error) {
      console.error("Error parsing FAQs:", error);
      return [];
    }
  }, [faqsJson]);

  const displayData: DataContent[] = useMemo(() => {
    if (category) {
      return faqs
        .filter((faq) => faq.isActive && faq.category.name === category)
        .map((faq) => ({
          title: faq.question,
          content: faq.answer,
        }));
    } else if (searchQuery) {
      const normalizeText = (text: string) =>
        text
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .trim();

      const normalizedQuery = normalizeText(searchQuery);

      return faqs
        .filter((faq) => {
          if (!faq.isActive) return false;
          
          const normalizedQuestion = normalizeText(faq.question);
          const normalizedAnswer = normalizeText(faq.answer);

          return (
            normalizedQuestion.includes(normalizedQuery) ||
            normalizedAnswer.includes(normalizedQuery)
          );
        })
        .map((faq) => ({
          title: faq.question,
          content: faq.answer,
        }));
    }
    return [];
  }, [faqs, category, searchQuery]);

  const title = useMemo(() => {
    if (category) {
      return category.toUpperCase();
    } else if (searchQuery) {
      return `${displayData.length} RESULTADO${displayData.length === 1 ? "" : "S"} ENCONTRADO${displayData.length === 1 ? "" : "S"}`;
    }
    return "PREGUNTAS FRECUENTES";
  }, [category, searchQuery, displayData.length]);

  return (
    <View
      style={{
        flex: 1,
        paddingBottom: insets.bottom,
        paddingStart: insets.left,
        paddingEnd: insets.right,
      }}
    >
      <Appbar title={"Preguntas frecuentes"} onBack={navigation.goBack} />

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 16 }}>
        <Text
          style={{
            fontSize: 12,
            fontWeight: "500",
            letterSpacing: 0.5,
            color: "#1C1B1F",
            marginTop: 24,
            marginBottom: 16,
          }}
        >
          {title}
        </Text>

        {displayData.length > 0 ? (
          displayData.map((item, index) => (
            <CardResultFaqs
              key={index}
              title={item.title}
              content={item.content}
            />
          ))
        ) : (
          <View style={{ alignItems: "center", paddingVertical: 40 }}>
            <View
              style={{
                width: 112,
                height: 112,
                borderRadius: 56,
                backgroundColor: "#FFF",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 16,
              }}
            >
              <MaterialIcons name="search-off" size={48} color="#49454F" />
            </View>

            <Text
              style={{
                fontSize: 12,
                fontWeight: "400",
                letterSpacing: 0.4,
                color: "#49454F",
                textAlign: "center",
              }}
            >
              No hemos encontrado resultados con esta información. Intenta
              nuevamente.
            </Text>
          </View>
        )}

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

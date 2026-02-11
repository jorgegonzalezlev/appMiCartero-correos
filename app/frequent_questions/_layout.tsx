import FrequentQuestionsScreen from "@/app/frequent_questions/index";
import React, { useEffect, useState } from "react";

export interface Category {
  id: number;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
  isActive: boolean;
  order: number;
  category: Category;
  createdAt: string;
  updatedAt: string;
}

export interface FAQResponse {
  data: FAQ[];
  total: number;
}

export default function FrequentQuestionsLayout() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFAQs();
  }, []);

  const fetchFAQs = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://dev-mwmicartero.correos.cl/faqs');
      const data: FAQResponse = await response.json();
      setFaqs(data.data);
    } catch (error) {
      console.error('Error fetching FAQs:', error);
    } finally {
      setLoading(false);
    }
  };

  return <FrequentQuestionsScreen faqs={faqs} loading={loading} />;
}
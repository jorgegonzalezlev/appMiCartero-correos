import HelpScreen from '@/app/help/index';
import { useRouter } from 'expo-router';
import React from 'react';

export default function HelpLayout() {
    const router = useRouter();

    const handleFrequentQuestions = () => {
        router.push('/frequent_questions');
    };

    const handleComplaints = () => {
        console.log('Reclamos y consultas');
    };

    const handleTerms = () => {
        router.push('/terms')
    };

    const handleDangerousGoods = () => {
        console.log('Mercancías peligrosas');
    };

    return (
        <HelpScreen
            onFrequentQuestions={handleFrequentQuestions}
            onComplaints={handleComplaints}
            onTerms={handleTerms}
            onDangerousGoods={handleDangerousGoods}
        />
    );
}
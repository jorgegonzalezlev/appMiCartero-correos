import HomeScreen from "@/app/home";
import { useTabNavigation } from "@/contexts/TabNavigationContext";
import { router } from "expo-router";
import React, { useState } from "react";

interface HomeScreenProps {
    onGoToMailbox?: () => void;
    onGoToTracking?: () => void;
    onGoToModal?: () => void;
    showModalMailbox?: boolean;
    selected?: number;
    onTabChange?: (tab: number) => void;
}

export default function HomeLayout() {
    const [showModalMailbox, setShowModalMailbox] = useState(true);
    const { selectedTab, setSelectedTab } = useTabNavigation();

    const handleGoToMailbox = () => {
        router.push('/mailbox');
    };

    const handleGoToTracking = () => {
        router.push('/tracking');
    };

    const handleGoToModal = () => {
        setShowModalMailbox(false);
        //router.push('/mailbox/send_mailbox/flow_9_payment?noRedirect=1');
        router.push('/mailbox/payment_home');
    };

    const handleTabChange = (tab: number) => {
        setSelectedTab(tab);
    };

    return (
        <HomeScreen 
            onGoToMailbox={handleGoToMailbox}
            onGoToTracking={handleGoToTracking}
            onGoToModal={handleGoToModal}
            showModalMailbox={showModalMailbox}
            selected={selectedTab}
            onTabChange={handleTabChange}
        />
    );
}

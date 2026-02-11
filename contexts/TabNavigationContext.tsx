import React, { createContext, useContext, useState } from 'react';

interface TabNavigationContextType {
  selectedTab: number;
  setSelectedTab: (tab: number) => void;
  goToOfficesTab: () => void;
}

const TabNavigationContext = createContext<TabNavigationContextType | undefined>(undefined);

export const useTabNavigation = () => {
  const context = useContext(TabNavigationContext);
  if (context === undefined) {
    throw new Error('useTabNavigation must be used within a TabNavigationProvider');
  }
  return context;
};

interface TabNavigationProviderProps {
  children: React.ReactNode;
}

export const TabNavigationProvider = ({ children }: TabNavigationProviderProps) => {
  const [selectedTab, setSelectedTab] = useState(0);

  const goToOfficesTab = () => {
    setSelectedTab(1);
  };

  return (
    <TabNavigationContext.Provider value={{ 
      selectedTab, 
      setSelectedTab, 
      goToOfficesTab 
    }}>
      {children}
    </TabNavigationContext.Provider>
  );
};

export default TabNavigationContext;
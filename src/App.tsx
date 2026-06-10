import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import Header from './components/Header';
import Footer from './components/Footer';
import LeftPanel from './components/LeftPanel';
import CenterPanel from './components/CenterPanel';
import RightPanel from './components/RightPanel';
import { DataProvider, useData, UpdateNotification } from './contexts/DataContext';
import { LanguageProvider } from './i18n/LanguageContext';

const fadeInOut = keyframes`
  0% {
    opacity: 0;
    transform: translateY(-10px);
  }
  15% {
    opacity: 1;
    transform: translateY(0);
  }
  85% {
    opacity: 1;
    transform: translateY(0);
  }
  100% {
    opacity: 0;
    transform: translateY(-10px);
  }
`;

const AppContainer = styled.div`
  width: 100vw;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #0a0e27 0%, #1a1f3a 100%);
  overflow: hidden;
  position: relative;
`;

const MainContent = styled.main`
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1.4fr 1fr;
  gap: 12px;
  padding: 12px;
  min-height: 0;
  overflow: hidden;
`;

const NotificationContainer = styled.div<{ $visible: boolean }>`
  position: fixed;
  top: 70px;
  right: 20px;
  background: rgba(0, 255, 136, 0.15);
  border: 1px solid #00ff88;
  border-radius: 6px;
  padding: 10px 18px;
  color: #00ff88;
  font-size: 13px;
  z-index: 1000;
  animation: ${fadeInOut} 2s ease-in-out;
  display: ${props => props.$visible ? 'flex' : 'none'};
  align-items: center;
  gap: 8px;
  box-shadow: 0 4px 12px rgba(0, 255, 136, 0.2);
  
  .icon {
    font-size: 14px;
  }
`;

// 闪烁动画
const flashAnimation = keyframes`
  0% {
    color: #ffffff;
  }
  50% {
    color: #ffd93d;
  }
  100% {
    color: #ffffff;
  }
`;

// 主应用组件
const AppContent: React.FC = () => {
  const { 
    storeData, 
    roomStatus, 
    storeDailyData, 
    serviceQuality,
    businessConversion,
    energyEfficiency,
    prediction,
    supplyChain,
    warningData,
    channelData,
    memberData,
    memberConsumptionByStore,
    memberTrendData,
    revenueStructure,
    storeBusinessTypes,
    updateNotification,
    flashingFields,
    headerData
  } = useData();

  const [selectedStore, setSelectedStore] = useState<typeof storeData[0] | null>(null);

  // 当 storeData 变化时更新 selectedStore
  React.useEffect(() => {
    if (storeData.length > 0 && !selectedStore) {
      setSelectedStore(storeData[0]);
    }
  }, [storeData, selectedStore]);

  const handleStoreChange = (store: typeof storeData[0]) => {
    setSelectedStore(store);
  };

  // 确保 storeData 已加载
  if (storeData.length === 0 || !selectedStore) {
    return (
      <AppContainer>
        <Header />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00f0ff' }}>
          加载数据中...
        </div>
      </AppContainer>
    );
  }

  return (
    <AppContainer>
      <Header />
      <MainContent>
        <LeftPanel 
          storeData={storeData}
          channelData={channelData}
          memberData={memberData}
          memberConsumptionByStore={memberConsumptionByStore}
          memberTrendData={memberTrendData}
          revenueStructure={revenueStructure}
          supplyChain={supplyChain}
          storeBusinessTypes={storeBusinessTypes}
          selectedStore={selectedStore}
          onStoreChange={handleStoreChange}
        />
        <CenterPanel 
          storeData={storeData}
          roomStatus={roomStatus}
          selectedStore={selectedStore}
          onStoreChange={handleStoreChange}
          headerData={headerData}
        />
        <RightPanel 
          storeData={storeData}
          storeDailyData={storeDailyData}
          serviceQuality={serviceQuality}
          businessConversion={businessConversion}
          energyEfficiency={energyEfficiency}
          prediction={prediction}
          supplyChain={supplyChain}
          roomStatus={roomStatus}
          selectedStore={selectedStore}
          onStoreChange={handleStoreChange}
        />
      </MainContent>
      <Footer 
        warningData={warningData}
        prediction={prediction}
        selectedStore={selectedStore}
      />
      
      {/* 更新提示 */}
      <NotificationContainer $visible={updateNotification.visible}>
        <span className="icon">✓</span>
        <span>{updateNotification.message}</span>
      </NotificationContainer>
    </AppContainer>
  );
};

// 包装Provider
const App: React.FC = () => {
  return (
    <LanguageProvider>
      <DataProvider>
        <AppContent />
      </DataProvider>
    </LanguageProvider>
  );
};

export default App;

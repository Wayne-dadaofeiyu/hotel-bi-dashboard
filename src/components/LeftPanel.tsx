import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import styled from 'styled-components';
import StoreRevenueChart from './StoreRevenueChart';
import ChannelChart from './ChannelChart';
import MemberTrendChart from './MemberTrendChart';
import RevenueStructureChart from './RevenueStructureChart';
import SupplyChainChart from './SupplyChainChart';
import { useLanguage } from '../i18n/LanguageContext';
import { panelTitles } from '../i18n/translations';

const PanelContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  padding-right: 4px;
  
  &::-webkit-scrollbar {
    width: 4px;
  }
  
  &::-webkit-scrollbar-track {
    background: rgba(0, 240, 255, 0.05);
    border-radius: 2px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: rgba(0, 240, 255, 0.3);
    border-radius: 2px;
    
    &:hover {
      background: rgba(0, 240, 255, 0.5);
    }
  }
`;

const ChartCard = styled.div`
  background: linear-gradient(135deg, rgba(10, 14, 39, 0.8) 0%, rgba(26, 31, 58, 0.8) 100%);
  border: 1px solid rgba(0, 240, 255, 0.2);
  border-radius: 8px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.5), transparent);
  }
`;

const ChannelCard = styled(ChartCard)`
  min-height: 220px;
  flex: 0 0 auto;
`;

const MemberCard = styled(ChartCard)`
  min-height: 280px;
  flex: 0 0 auto;
`;

const RevenueCard = styled(ChartCard)`
  min-height: 200px;
  flex: 0 0 auto;
`;

const SupplyCard = styled(ChartCard)`
  min-height: 160px;
  flex: 0 0 auto;
`;

const ChartTitle = styled.h3`
  font-size: 14px;
  color: #00f0ff;
  margin-bottom: 10px;
  padding-left: 10px;
  border-left: 3px solid #00f0ff;
  font-weight: 500;
  letter-spacing: 1px;
`;

const ChartWrapper = styled.div`
  flex: 1;
  min-height: 0;
`;

interface LeftPanelProps {
  storeData: Array<{
    storeName: string;
    roomCount: number;
    revenue: number;
    occupancy: number;
    revPAR: number;
    gopRate: number;
    rank: number;
  }>;
  channelData: Array<{ channelName: string; percentage: number; color?: string }>;
  memberData: {
    totalMembers: number;
    monthlyNewMembers: number;
    crossStoreRepurchase: number;
    memberConsumptionRatio: number;
    highValueRatio: number;
  };
  memberConsumptionByStore: Array<{ storeName: string; percentage: number }>;
  memberTrendData: Array<{ date: string; totalMembers: number; dailyNew: number }>;
  revenueStructure: {
    outer: Array<{ name: string; value: number; color?: string }>;
    inner: Array<{ name: string; value: number; parent: string; color?: string }>;
  };
  supplyChain: {
    linenLossRate: {
      data: Array<{ storeName: string; linenLossRate: number }>;
      average: number;
      yoyChange: number;
    };
    energyCost: {
      data: Array<{ storeName: string; energyCost: number }>;
      average: number;
      yoyChange: number;
    };
    foodProcurementYoy: number;
    inventoryTurnoverDays: number;
  };
  storeBusinessTypes: Array<{ storeName: string; businessTypes: string[]; completeness: string }>;
  selectedStore: { storeName: string };
  onStoreChange: (store: any) => void;
}

const LeftPanel: React.FC<LeftPanelProps> = ({ 
  storeData,
  channelData, 
  memberData, 
  memberConsumptionByStore,
  memberTrendData,
  revenueStructure,
  supplyChain,
  selectedStore 
}) => {
  // 多语言支持
  const { language, t } = useLanguage();
  
  // 转换supplyChain数据格式
  const supplyChainChartData = {
    linenWearRate: supplyChain.linenLossRate.data.map(item => ({
      storeName: item.storeName,
      value: item.linenLossRate
    })),
    energyCost: supplyChain.energyCost.data.map(item => ({
      storeName: item.storeName,
      value: item.energyCost
    })),
    avgLinenWearRate: supplyChain.linenLossRate.average,
    linenWearRateYoy: supplyChain.linenLossRate.yoyChange,
    avgEnergyCost: supplyChain.energyCost.average,
    energyCostYoy: supplyChain.energyCost.yoyChange,
    foodProcurementYoy: supplyChain.foodProcurementYoy,
    inventoryTurnoverDays: supplyChain.inventoryTurnoverDays
  };

  return (
    <PanelContainer>
      {/* 6店业绩矩阵柱状图 */}
      <StoreRevenueChart storeData={storeData} clusterAvgRevenue={2.42} />
      
      <ChannelCard>
        <ChartTitle>📊 {language === 'zh' ? '全渠道客源分布' : 'Channel Distribution'}</ChartTitle>
        <ChartWrapper>
          <ChannelChart data={channelData} />
        </ChartWrapper>
      </ChannelCard>
      
      <MemberCard>
        <MemberTrendChart 
          memberData={memberData}
          memberConsumptionByStore={memberConsumptionByStore}
          memberTrendData={memberTrendData}
        />
      </MemberCard>
      
      <RevenueCard>
        <RevenueStructureChart data={revenueStructure} />
      </RevenueCard>
      
      <SupplyCard>
        <SupplyChainChart data={supplyChainChartData} />
      </SupplyCard>
    </PanelContainer>
  );
};

export default LeftPanel;

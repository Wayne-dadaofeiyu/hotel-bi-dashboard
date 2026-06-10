import React from 'react';
import styled from 'styled-components';

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(2, 1fr);
  gap: 12px;
  height: 100%;
`;

const StatCard = styled.div`
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.05) 0%, rgba(0, 100, 150, 0.05) 100%);
  border: 1px solid rgba(0, 212, 255, 0.2);
  border-radius: 8px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  
  &:hover {
    background: rgba(0, 212, 255, 0.1);
    transform: scale(1.05);
  }
`;

const StatIcon = styled.div`
  font-size: 24px;
  margin-bottom: 5px;
`;

const StatValue = styled.div`
  font-size: 22px;
  font-weight: bold;
  color: #00d4ff;
  margin-bottom: 3px;
`;

const StatLabel = styled.div`
  font-size: 11px;
  color: rgba(255, 255, 255, 0.6);
`;

interface RealTimeStatsProps {
  stats: {
    currentGuests: number;
    todayCheckIns: number;
    todayCheckOuts: number;
    pendingCleanings: number;
    maintenanceRooms: number;
    availableRooms: number;
  };
}

const RealTimeStats: React.FC<RealTimeStatsProps> = ({ stats }) => {
  const statsConfig = [
    { icon: '👥', value: stats.currentGuests, label: '当前住客' },
    { icon: '🛎️', value: stats.todayCheckIns, label: '今日入住' },
    { icon: '🚪', value: stats.todayCheckOuts, label: '今日退房' },
    { icon: '🧹', value: stats.pendingCleanings, label: '待清扫' },
    { icon: '🔧', value: stats.maintenanceRooms, label: '维修房' },
    { icon: '✅', value: stats.availableRooms, label: '可售房' }
  ];

  return (
    <StatsGrid>
      {statsConfig.map((stat, index) => (
        <StatCard key={index}>
          <StatIcon>{stat.icon}</StatIcon>
          <StatValue>{stat.value}</StatValue>
          <StatLabel>{stat.label}</StatLabel>
        </StatCard>
      ))}
    </StatsGrid>
  );
};

export default RealTimeStats;

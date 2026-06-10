import React from 'react';
import styled from 'styled-components';

const RankingList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 100%;
  overflow-y: auto;
  padding-right: 5px;
`;

const RankingItem = styled.div<{ $selected: boolean; $status: string }>`
  display: grid;
  grid-template-columns: 30px 1fr 80px 80px;
  gap: 10px;
  align-items: center;
  padding: 10px 12px;
  background: ${props => props.$selected 
    ? 'linear-gradient(90deg, rgba(0, 212, 255, 0.2) 0%, rgba(0, 100, 150, 0.1) 100%)'
    : 'rgba(255, 255, 255, 0.02)'};
  border: 1px solid ${props => props.$selected 
    ? 'rgba(0, 212, 255, 0.5)' 
    : 'rgba(0, 212, 255, 0.1)'};
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    background: rgba(0, 212, 255, 0.1);
    border-color: rgba(0, 212, 255, 0.3);
    transform: translateX(5px);
  }
`;

const Rank = styled.div<{ $rank: number }>`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
  background: ${props => {
    if (props.$rank === 1) return 'linear-gradient(135deg, #ffd700, #ffed4e)';
    if (props.$rank === 2) return 'linear-gradient(135deg, #c0c0c0, #e0e0e0)';
    if (props.$rank === 3) return 'linear-gradient(135deg, #cd7f32, #daa520)';
    return 'rgba(0, 212, 255, 0.2)';
  }};
  color: ${props => props.$rank <= 3 ? '#000' : '#00d4ff'};
`;

const StoreInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  
  .name {
    font-size: 13px;
    color: #ffffff;
    font-weight: 500;
  }
  
  .detail {
    font-size: 11px;
    color: rgba(255, 255, 255, 0.5);
  }
`;

const MetricValue = styled.div`
  text-align: right;
  
  .value {
    font-size: 14px;
    color: #00d4ff;
    font-weight: bold;
  }
  
  .label {
    font-size: 10px;
    color: rgba(255, 255, 255, 0.5);
  }
`;

const StatusBadge = styled.div<{ $status: string }>`
  padding: 3px 8px;
  border-radius: 10px;
  font-size: 10px;
  text-align: center;
  background: ${props => {
    switch(props.$status) {
      case 'excellent': return 'rgba(0, 255, 136, 0.2)';
      case 'good': return 'rgba(0, 212, 255, 0.2)';
      default: return 'rgba(255, 193, 7, 0.2)';
    }
  }};
  color: ${props => {
    switch(props.$status) {
      case 'excellent': return '#00ff88';
      case 'good': return '#00d4ff';
      default: return '#ffc107';
    }
  }};
`;

interface Store {
  id: number;
  name: string;
  code: string;
  revenue: number;
  rooms: number;
  occupancyRate: number;
  avgDailyRate: number;
  revPAR: number;
  guestSatisfaction: number;
  staffCount: number;
  rating: number;
  status: string;
}

interface StoreRankingProps {
  stores: Store[];
  selectedStore: Store;
}

const StoreRanking: React.FC<StoreRankingProps> = ({ stores, selectedStore }) => {
  const sortedStores = [...stores].sort((a, b) => b.revenue - a.revenue);

  const formatRevenue = (revenue: number) => {
    return (revenue / 10000).toFixed(0) + '万';
  };

  return (
    <RankingList>
      {sortedStores.map((store, index) => (
        <RankingItem 
          key={store.id}
          $selected={selectedStore.id === store.id}
          $status={store.status}
        >
          <Rank $rank={index + 1}>{index + 1}</Rank>
          <StoreInfo>
            <div className="name">{store.name}</div>
            <div className="detail">{store.rooms}间房 · {store.staffCount}名员工</div>
          </StoreInfo>
          <MetricValue>
            <div className="value">¥{formatRevenue(store.revenue)}</div>
            <div className="label">月营收</div>
          </MetricValue>
          <StatusBadge $status={store.status}>
            {store.status === 'excellent' ? '优秀' : store.status === 'good' ? '良好' : '一般'}
          </StatusBadge>
        </RankingItem>
      ))}
    </RankingList>
  );
};

export default StoreRanking;

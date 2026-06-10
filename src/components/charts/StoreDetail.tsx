import React from 'react';
import styled from 'styled-components';

const DetailGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
  height: 100%;
  padding: 5px;
`;

const DetailCard = styled.div`
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.05) 0%, rgba(0, 100, 150, 0.05) 100%);
  border: 1px solid rgba(0, 212, 255, 0.2);
  border-radius: 8px;
  padding: 15px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  
  &:nth-child(1) {
    grid-column: 1 / -1;
    background: linear-gradient(90deg, rgba(0, 212, 255, 0.15) 0%, rgba(0, 255, 136, 0.15) 100%);
  }
`;

const StoreHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
  
  .name {
    font-size: 18px;
    font-weight: bold;
    color: #ffffff;
  }
  
  .code {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.5);
    background: rgba(0, 212, 255, 0.2);
    padding: 3px 8px;
    border-radius: 4px;
  }
`;

const QuickStats = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  
  .stat {
    text-align: center;
    
    .value {
      font-size: 20px;
      font-weight: bold;
      color: #00d4ff;
    }
    
    .label {
      font-size: 11px;
      color: rgba(255, 255, 255, 0.6);
      margin-top: 3px;
    }
  }
`;

const MetricItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  .label {
    font-size: 13px;
    color: rgba(255, 255, 255, 0.7);
  }
  
  .value {
    font-size: 15px;
    font-weight: bold;
    color: #00d4ff;
  }
  
  .trend {
    font-size: 11px;
    color: #00ff88;
    margin-left: 5px;
  }
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 4px;
  background: rgba(0, 212, 255, 0.1);
  border-radius: 2px;
  margin-top: 8px;
  overflow: hidden;
  
  .fill {
    height: 100%;
    background: linear-gradient(90deg, #00d4ff, #00ff88);
    border-radius: 2px;
    transition: width 0.3s;
  }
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

interface StoreDetailProps {
  store: Store;
}

const StoreDetail: React.FC<StoreDetailProps> = ({ store }) => {
  const formatRevenue = (revenue: number) => {
    return (revenue / 10000).toFixed(0);
  };

  const metrics = [
    { label: '月营收', value: `¥${formatRevenue(store.revenue)}万`, trend: '+12.5%' },
    { label: '平均房价', value: `¥${store.avgDailyRate}`, trend: '+8.2%' },
    { label: 'RevPAR', value: `¥${store.revPAR}`, trend: '+15.3%' },
    { label: '员工数', value: `${store.staffCount}人`, trend: '' }
  ];

  return (
    <DetailGrid>
      <DetailCard>
        <StoreHeader>
          <span className="name">{store.name}</span>
          <span className="code">{store.code}</span>
        </StoreHeader>
        <QuickStats>
          <div className="stat">
            <div className="value">{store.occupancyRate}%</div>
            <div className="label">入住率</div>
          </div>
          <div className="stat">
            <div className="value">{store.rooms}</div>
            <div className="label">房间数</div>
          </div>
          <div className="stat">
            <div className="value">{store.rating}</div>
            <div className="label">评分</div>
          </div>
          <div className="stat">
            <div className="value">{store.guestSatisfaction}%</div>
            <div className="label">满意度</div>
          </div>
        </QuickStats>
      </DetailCard>
      
      {metrics.map((metric, index) => (
        <DetailCard key={index}>
          <MetricItem>
            <span className="label">{metric.label}</span>
            <div>
              <span className="value">{metric.value}</span>
              {metric.trend && <span className="trend">{metric.trend}</span>}
            </div>
          </MetricItem>
          <ProgressBar>
            <div className="fill" style={{ width: `${Math.min(100, store.occupancyRate)}%` }} />
          </ProgressBar>
        </DetailCard>
      ))}
    </DetailGrid>
  );
};

export default StoreDetail;

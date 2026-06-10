import React from 'react';
import styled from 'styled-components';

const KPIGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
  height: 100%;
`;

const KPICard = styled.div`
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.1) 0%, rgba(0, 100, 150, 0.1) 100%);
  border: 1px solid rgba(0, 212, 255, 0.3);
  border-radius: 8px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  transition: all 0.3s;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, #00d4ff, transparent);
  }
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 5px 20px rgba(0, 212, 255, 0.3);
  }
`;

const KPIValue = styled.div`
  font-size: 28px;
  font-weight: bold;
  background: linear-gradient(135deg, #00d4ff, #00ff88);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 5px;
`;

const KPILabel = styled.div`
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 5px;
`;

const KPITrend = styled.div<{ $positive: boolean }>`
  font-size: 11px;
  color: ${props => props.$positive ? '#00ff88' : '#ff6b6b'};
  display: flex;
  align-items: center;
  gap: 3px;
`;

const ProgressRing = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: 3px solid rgba(0, 212, 255, 0.2);
  border-top: 3px solid #00d4ff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: bold;
  color: #00d4ff;
  margin-top: 5px;
`;

interface Overview {
  totalRevenue: number;
  totalRooms: number;
  occupancyRate: number;
  avgDailyRate: number;
  revPAR: number;
  guestSatisfaction: number;
  yoyGrowth: number;
  momGrowth: number;
}

interface KPITargets {
  revenue: { target: number; current: number; percentage: number };
  occupancy: { target: number; current: number; percentage: number };
  satisfaction: { target: number; current: number; percentage: number };
  revpar: { target: number; current: number; percentage: number };
}

interface KPIBoardProps {
  overview: Overview;
  kpiTargets: KPITargets;
}

const KPIBoard: React.FC<KPIBoardProps> = ({ overview, kpiTargets }) => {
  const formatNumber = (num: number) => {
    if (num >= 10000) {
      return (num / 10000).toFixed(1) + '万';
    }
    return num.toLocaleString();
  };

  const kpis = [
    {
      label: '总营收',
      value: '¥' + formatNumber(overview.totalRevenue),
      trend: '+15.8%',
      positive: true,
      target: kpiTargets.revenue.percentage
    },
    {
      label: '平均入住率',
      value: overview.occupancyRate + '%',
      trend: '+3.2%',
      positive: true,
      target: kpiTargets.occupancy.percentage
    },
    {
      label: '平均房价',
      value: '¥' + overview.avgDailyRate,
      trend: '+8.5%',
      positive: true,
      target: null
    },
    {
      label: 'RevPAR',
      value: '¥' + overview.revPAR,
      trend: '+12.3%',
      positive: true,
      target: kpiTargets.revpar.percentage
    }
  ];

  return (
    <KPIGrid>
      {kpis.map((kpi, index) => (
        <KPICard key={index}>
          <KPILabel>{kpi.label}</KPILabel>
          <KPIValue>{kpi.value}</KPIValue>
          <KPITrend $positive={kpi.positive}>
            {kpi.positive ? '↑' : '↓'} {kpi.trend} 同比
          </KPITrend>
          {kpi.target && (
            <ProgressRing>
              {kpi.target}%
            </ProgressRing>
          )}
        </KPICard>
      ))}
    </KPIGrid>
  );
};

export default KPIBoard;

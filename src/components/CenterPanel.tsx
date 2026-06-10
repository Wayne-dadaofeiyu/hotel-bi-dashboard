import React, { useState, useEffect, useRef } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { useLanguage } from '../i18n/LanguageContext';
import { 
  headerLabels, 
  storeLabels, 
  roomStatusLabels, 
  getStoreName,
  formatRevenue,
  unitLabels
} from '../i18n/translations';

// 淡入动画
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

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
  padding: 16px 12px 12px 12px; /* 增加顶部padding */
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

  /* 6店业绩排名和房态监控需要额外的上间距 */
  &:nth-of-type(2),
  &:nth-of-type(3) {
    margin-top: 5px;
  }
`;

const ChartTitle = styled.h3`
  font-size: 14px;
  color: #00f0ff;
  margin-bottom: 10px;
  padding-left: 10px;
  border-left: 3px solid #00f0ff;
  font-weight: 500;
  letter-spacing: 1px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  .sub {
    font-size: 11px;
    color: rgba(255, 255, 255, 0.5);
    font-weight: normal;
  }
`;

const ChartWrapper = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
`;

// 核心指标卡片区
const KPICardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 8px; /* 从10px改为8px */
  padding: 8px; /* 从10px改为8px */
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(0, 240, 255, 0.2);
  border-radius: 8px;
  flex-shrink: 0;
`;

const KPICard = styled.div<{ $delay: number }>`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(0, 240, 255, 0.3);
  border-radius: 8px;
  padding: 10px; /* 从12px改为10px */
  display: flex;
  flex-direction: column;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  animation: ${fadeIn} 0.5s ease-out forwards;
  animation-delay: ${props => props.$delay}ms;
  opacity: 0;

  &:hover {
    border-color: #00f0ff;
    box-shadow: 0 0 20px rgba(0, 240, 255, 0.3);
    transform: translateY(-2px);
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px; /* 从8px改为6px */
`;

const CardLabel = styled.div`
  font-size: 15px; /* 从16px改为15px */
  color: rgba(255, 255, 255, 0.7);
`;

const CardIcon = styled.div`
  font-size: 24px; /* 从28px改为24px */
`;

const CardValue = styled.div`
  font-size: 24px; /* 从26px改为24px */
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 4px; /* 从6px改为4px */

  .unit {
    font-size: 13px; /* 从14px改为13px */
    color: rgba(255, 255, 255, 0.6);
    margin-left: 4px;
    font-weight: normal;
  }
`;

const CardTrend = styled.div<{ $positive?: boolean }>`
  font-size: 14px;
  display: flex;
  gap: 15px;
  
  .trend-item {
    color: ${props => props.$positive ? '#00ff88' : '#ff6b6b'};
    
    .label {
      color: rgba(255, 255, 255, 0.5);
      margin-right: 4px;
    }
  }
`;

const CardNote = styled.div`
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
  
  .highlight {
    color: #00ff88;
    font-weight: 500;
  }
`;

// 门店排名列表
const RankingList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const RankingItem = styled.div<{ $selected: boolean }>`
  display: grid;
  grid-template-columns: 30px 1fr repeat(4, 60px);
  gap: 8px;
  align-items: center;
  padding: 10px 12px;
  background: ${props => props.$selected 
    ? 'linear-gradient(90deg, rgba(0, 240, 255, 0.2) 0%, rgba(0, 100, 150, 0.1) 100%)'
    : 'rgba(255, 255, 255, 0.02)'};
  border: 1px solid ${props => props.$selected 
    ? 'rgba(0, 240, 255, 0.5)' 
    : 'rgba(0, 240, 255, 0.1)'};
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
  
  &:hover {
    background: rgba(0, 240, 255, 0.1);
    border-color: rgba(0, 240, 255, 0.3);
    transform: translateX(3px);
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
    return 'rgba(0, 240, 255, 0.2)';
  }};
  color: ${props => props.$rank <= 3 ? '#000' : '#00f0ff'};
`;

const StoreName = styled.div`
  font-size: 13px;
  color: #ffffff;
  font-weight: 500;
  
  .rooms {
    font-size: 10px;
    color: rgba(255, 255, 255, 0.5);
    margin-top: 2px;
  }
`;

const MetricValue = styled.div<{ $highlight?: boolean }>`
  text-align: right;
  
  .value {
    font-size: 13px;
    font-weight: bold;
    color: ${props => props.$highlight ? '#00ff88' : '#00f0ff'};
  }
  
  .label {
    font-size: 9px;
    color: rgba(255, 255, 255, 0.5);
  }
`;

// 房态数据表格
const RoomStatusGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 10px;
`;

const RoomStatusCard = styled.div`
  background: rgba(0, 240, 255, 0.05);
  border: 1px solid rgba(0, 240, 255, 0.15);
  border-radius: 6px;
  padding: 10px;
  
  .store-name {
    font-size: 11px;
    color: #00f0ff;
    font-weight: 500;
    margin-bottom: 8px;
    text-align: center;
    border-bottom: 1px solid rgba(0, 240, 255, 0.2);
    padding-bottom: 6px;
  }
  
  .stat-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 4px;
    
    .label {
      font-size: 9px;
      color: rgba(255, 255, 255, 0.6);
    }
    
    .value {
      font-size: 11px;
      font-weight: bold;
      color: #ffffff;
    }
    
    .value.highlight {
      color: #00ff88;
    }
    
    .value.warning {
      color: #ff6b6b;
    }
  }
`;

// 集群均值卡片
const ClusterAverage = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-bottom: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(0, 240, 255, 0.2);
  
  .avg-item {
    text-align: center;
    
    .label {
      font-size: 10px;
      color: rgba(255, 255, 255, 0.6);
      margin-bottom: 2px;
    }
    
    .value {
      font-size: 16px;
      font-weight: bold;
      color: #00f0ff;
    }
    
    .unit {
      font-size: 10px;
      color: rgba(255, 255, 255, 0.5);
    }
  }
`;

// 数字滚动组件
const AnimatedNumber: React.FC<{ value: number; duration?: number; suffix?: string }> = ({ 
  value, 
  duration = 1000,
  suffix = ''
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  const startTime = useRef<number | null>(null);
  const startValue = useRef(0);

  useEffect(() => {
    startValue.current = displayValue;
    startTime.current = null;
    
    const animate = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp;
      const progress = Math.min((timestamp - startTime.current) / duration, 1);
      
      const currentValue = startValue.current + (value - startValue.current) * progress;
      setDisplayValue(currentValue);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [value, duration]);

  // 格式化数字
  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return num.toFixed(0);
    } else if (num >= 100) {
      return num.toFixed(1);
    } else if (num >= 10) {
      return num.toFixed(1);
    } else {
      return num.toFixed(1);
    }
  };

  return <>{formatNumber(displayValue)}{suffix}</>;
};

interface StoreData {
  storeName: string;
  storeCode: string;
  roomCount: number;
  revenue: number;
  occupancy: number;
  revPAR: number;
  gopRate: number;
  rank: number;
  trend: string;
}

interface RoomStatusItem {
  storeName: string;
  totalRooms: number;
  available: number;
  occupied: {
    total: number;
    longTerm: number;
    shortTerm: number;
  };
  dirty: number;
  arriving: number;
  departing: number;
}

interface CenterPanelProps {
  storeData: StoreData[];
  roomStatus: RoomStatusItem[];
  selectedStore: StoreData;
  onStoreChange?: (store: StoreData) => void;
  headerData: {
    todayRevenue: number;
    yoyGrowth: number;
    momGrowth: number;
    monthlyRevenue: number;
    annualTargetRate: number;
    overallOccupancy: number;
    clusterADR: number;
    revPAR: number;
    gopMargin: number;
  };
}

const CenterPanel: React.FC<CenterPanelProps> = ({
  storeData,
  roomStatus,
  selectedStore,
  onStoreChange,
  headerData
}) => {
  // 多语言支持
  const { language, t } = useLanguage();
  
  // 调试日志：显示综合入住率的来源
  useEffect(() => {
    const headerOccupancy = headerData.overallOccupancy;
    const calculatedOccupancy = (storeData.reduce((sum, s) => sum + s.occupancy * s.roomCount, 0) /
                                   storeData.reduce((sum, s) => sum + s.roomCount, 0));

    console.log('=== 综合入住率调试 ===');
    console.log('headerData.overallOccupancy:', headerOccupancy);
    console.log('计算的综合入住率（加权）:', calculatedOccupancy.toFixed(1));
    console.log('门店数据:', storeData.map(s => ({ name: s.storeName, occ: s.occupancy, rooms: s.roomCount })));

    // 如果检测到 NaN，输出警告
    if (!Number.isFinite(headerOccupancy)) {
      console.warn('⚠️ 检测到 headerData.overallOccupancy 为 NaN，将使用计算值代替');
    }
  }, [headerData, storeData]);

  // 防御性处理：确保所有数值字段都有有效值
  const safeData = {
    todayRevenue: Number.isFinite(headerData.todayRevenue) ? headerData.todayRevenue : 0,
    monthlyRevenue: Number.isFinite(headerData.monthlyRevenue) ? headerData.monthlyRevenue : 0,
    annualTargetRate: Number.isFinite(headerData.annualTargetRate) ? headerData.annualTargetRate : 0,
    overallOccupancy: Number.isFinite(headerData.overallOccupancy) ? headerData.overallOccupancy :
      (storeData.reduce((sum, s) => sum + s.occupancy * s.roomCount, 0) /
       storeData.reduce((sum, s) => sum + s.roomCount, 0)),
    clusterADR: Number.isFinite(headerData.clusterADR) ? headerData.clusterADR : 0,
    revPAR: Number.isFinite(headerData.revPAR) ? headerData.revPAR : 0,
    gopMargin: Number.isFinite(headerData.gopMargin) ? headerData.gopMargin : 0,
    yoyGrowth: Number.isFinite(headerData.yoyGrowth) ? headerData.yoyGrowth : 0,
    momGrowth: Number.isFinite(headerData.momGrowth) ? headerData.momGrowth : 0
  };

  // 从 props 获取 KPI 数据（使用安全的数据）
  const kpiData = [
    {
      label: t(headerLabels.todayRevenue),
      value: safeData.todayRevenue,
      unit: language === 'zh' ? '万元' : '10K CNY',
      icon: '💰',
      trend: { yoy: safeData.yoyGrowth, mom: safeData.momGrowth },
      type: 'revenue'
    },
    {
      label: t(headerLabels.monthlyRevenue),
      value: safeData.monthlyRevenue,
      unit: language === 'zh' ? '万元' : '10K CNY',
      icon: '📊',
      note: { label: t(headerLabels.annualTargetRate), value: `${safeData.annualTargetRate.toFixed(1)}%` },
      type: 'monthly'
    },
    {
      label: t(headerLabels.overallOccupancy),
      value: safeData.overallOccupancy,
      unit: '%',
      icon: '🏨',
      type: 'occupancy'
    },
    {
      label: t(headerLabels.clusterADR),
      value: safeData.clusterADR,
      unit: language === 'zh' ? '元' : 'CNY',
      icon: '💵',
      type: 'adr'
    },
    {
      label: t(headerLabels.revPAR),
      value: safeData.revPAR,
      unit: language === 'zh' ? '元' : 'CNY',
      icon: '📈',
      type: 'revpar'
    },
    {
      label: t(headerLabels.gopMargin),
      value: safeData.gopMargin,
      unit: '%',
      icon: '🎯',
      type: 'gop'
    }
  ];

  // 计算集群均值
  const avgRevenue = (storeData.reduce((sum, s) => sum + s.revenue, 0) / storeData.length).toFixed(2);
  const avgOccupancy = (storeData.reduce((sum, s) => sum + s.occupancy, 0) / storeData.length).toFixed(1);
  const avgRevPAR = Math.round(storeData.reduce((sum, s) => sum + s.revPAR, 0) / storeData.length);
  const avgGOPRate = (storeData.reduce((sum, s) => sum + s.gopRate, 0) / storeData.length).toFixed(1);

  return (
    <PanelContainer>
      {/* 核心指标卡片区 */}
      <KPICardsGrid>
        {kpiData.map((kpi, index) => (
          <KPICard key={kpi.type} $delay={index * 100}>
            <CardHeader>
              <CardLabel>{kpi.label}</CardLabel>
              <CardIcon>{kpi.icon}</CardIcon>
            </CardHeader>
            <CardValue>
              <AnimatedNumber value={kpi.value} />
              <span className="unit">{kpi.unit}</span>
            </CardValue>
            {kpi.trend && (
              <CardTrend $positive={kpi.trend.yoy > 0}>
                <span className="trend-item">
                  <span className="label">{t(headerLabels.yoyGrowth)}</span>
                  {kpi.trend.yoy > 0 ? '+' : ''}{kpi.trend.yoy}%
                </span>
                <span className="trend-item">
                  <span className="label">{t(headerLabels.momGrowth)}</span>
                  {kpi.trend.mom > 0 ? '+' : ''}{kpi.trend.mom}%
                </span>
              </CardTrend>
            )}
            {kpi.note && (
              <CardNote>
                {kpi.note.label}: <span className="highlight">{kpi.note.value}</span>
              </CardNote>
            )}
          </KPICard>
        ))}
      </KPICardsGrid>
      
      {/* 6店业绩排名 */}
      <ChartCard>
        <ChartTitle>
          🏆 {language === 'zh' ? '6店业绩排名' : '6-Store Ranking'}
          <span className="sub">{language === 'zh' ? '点击切换门店' : 'Click to switch'}</span>
        </ChartTitle>
        <ClusterAverage>
          <div className="avg-item">
            <div className="label">{language === 'zh' ? '营收均值' : 'Avg Revenue'}</div>
            <div className="value">{avgRevenue}<span className="unit">{language === 'zh' ? '万' : '10K'}</span></div>
          </div>
          <div className="avg-item">
            <div className="label">{language === 'zh' ? '入住率均值' : 'Avg Occupancy'}</div>
            <div className="value">{avgOccupancy}<span className="unit">%</span></div>
          </div>
          <div className="avg-item">
            <div className="label">{language === 'zh' ? 'RevPAR均值' : 'Avg RevPAR'}</div>
            <div className="value">{avgRevPAR}<span className="unit">{language === 'zh' ? '元' : 'CNY'}</span></div>
          </div>
          <div className="avg-item">
            <div className="label">{language === 'zh' ? 'GOP率均值' : 'Avg GOP'}</div>
            <div className="value">{avgGOPRate}<span className="unit">%</span></div>
          </div>
        </ClusterAverage>
        <ChartWrapper>
          <RankingList>
            {storeData.map((store) => (
              <RankingItem 
                key={store.storeName}
                $selected={selectedStore.storeName === store.storeName}
                onClick={() => onStoreChange?.(store)}
              >
                <Rank $rank={store.rank}>{store.rank}</Rank>
                <StoreName>
                  {getStoreName(store.storeName, language)}
                  <div className="rooms">{store.roomCount}{language === 'zh' ? '间房' : ' rooms'}</div>
                </StoreName>
                <MetricValue $highlight={store.revenue === storeData[0].revenue}>
                  <div className="value">{store.revenue}{language === 'zh' ? '万' : 'K'}</div>
                  <div className="label">{t(storeLabels.revenue)}</div>
                </MetricValue>
                <MetricValue>
                  <div className="value">{store.occupancy}%</div>
                  <div className="label">{t(storeLabels.occupancy)}</div>
                </MetricValue>
                <MetricValue>
                  <div className="value">{store.revPAR}</div>
                  <div className="label">{t(headerLabels.revPAR)}</div>
                </MetricValue>
                <MetricValue>
                  <div className="value">{store.gopRate}%</div>
                  <div className="label">{t(storeLabels.gopRate)}</div>
                </MetricValue>
              </RankingItem>
            ))}
          </RankingList>
        </ChartWrapper>
      </ChartCard>
      
      {/* 实时房态监控 */}
      <ChartCard>
        <ChartTitle>🚪 {language === 'zh' ? '实时房态监控' : 'Real-time Room Status'}</ChartTitle>
        <ChartWrapper>
          <RoomStatusGrid>
            {roomStatus.map((store) => (
              <RoomStatusCard key={store.storeName}>
                <div className="store-name">{getStoreName(store.storeName, language).replace(language === 'zh' ? '店' : ' Hotel', '')}</div>
                <div className="stat-row">
                  <span className="label">{t(roomStatusLabels.available)}</span>
                  <span className="value highlight">{store.available}</span>
                </div>
                <div className="stat-row">
                  <span className="label">{t(roomStatusLabels.occupied)}</span>
                  <span className="value">{store.occupied.total}</span>
                </div>
                <div className="stat-row">
                  <span className="label">├ {t(roomStatusLabels.longTerm)}</span>
                  <span className="value">{store.occupied.longTerm}</span>
                </div>
                <div className="stat-row">
                  <span className="label">└ {t(roomStatusLabels.shortTerm)}</span>
                  <span className="value">{store.occupied.shortTerm}</span>
                </div>
                <div className="stat-row">
                  <span className="label">{t(roomStatusLabels.dirty)}</span>
                  <span className="value warning">{store.dirty}</span>
                </div>
                <div className="stat-row">
                  <span className="label">{t(roomStatusLabels.arriving)}/{t(roomStatusLabels.departing)}</span>
                  <span className="value">{store.arriving}/{store.departing}</span>
                </div>
              </RoomStatusCard>
            ))}
          </RoomStatusGrid>
        </ChartWrapper>
      </ChartCard>
    </PanelContainer>
  );
};

export default CenterPanel;

import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import styled from 'styled-components';
import StoreSelector from './StoreSelector';
import RoomStatusMonitor from './RoomStatusMonitor';
import ServiceQualityChart from './ServiceQualityChart';
import BusinessConversionChart from './BusinessConversionChart';
import StoreEnergyEfficiency from './StoreEnergyEfficiency';
import { useLanguage } from '../i18n/LanguageContext';
import { panelTitles, predictionLabels, getStoreName, Language } from '../i18n/translations';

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
  padding: 15px;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  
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

const ChartTitle = styled.h3`
  font-size: 14px;
  color: #00f0ff;
  margin-bottom: 10px;
  padding-left: 10px;
  border-left: 3px solid #00f0ff;
  font-weight: 500;
  letter-spacing: 1px;
  
  .store-name {
    color: #ffffff;
    margin-left: 8px;
  }
`;

const ChartWrapper = styled.div`
  flex: 1;
  min-height: 0;
`;

// 单店详情卡片
const StoreDetailGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
`;

const DetailItem = styled.div`
  background: rgba(0, 240, 255, 0.05);
  border: 1px solid rgba(0, 240, 255, 0.15);
  border-radius: 6px;
  padding: 8px 10px;
  
  .label {
    font-size: 10px;
    color: rgba(255, 255, 255, 0.6);
    margin-bottom: 2px;
  }
  
  .value {
    font-size: 16px;
    font-weight: bold;
    color: #00f0ff;
    
    .unit {
      font-size: 10px;
      color: rgba(255, 255, 255, 0.5);
      margin-left: 2px;
    }
  }
`;

// 服务质量雷达图
const ServiceRadarChart: React.FC<{ data: { nps: number; positiveRate: number; negativeRate: number; responseTime: number; completionRate: number }; language: Language }> = ({ data, language }) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;
    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    // 根据语言设置雷达图指示器名称
    const indicatorNames = language === 'zh' 
      ? ['NPS评分', '好评率', '差评率', '响应时长', '工单完成率']
      : ['NPS Score', 'Positive Rate', 'Negative Rate', 'Response Time', 'Completion Rate'];

    const option = {
      tooltip: {
        backgroundColor: 'rgba(10, 14, 39, 0.9)',
        borderColor: '#00f0ff',
        borderWidth: 1,
        textStyle: { color: '#fff' }
      },
      radar: {
        indicator: [
          { name: indicatorNames[0], max: 100 },
          { name: indicatorNames[1], max: 100 },
          { name: indicatorNames[2], max: 1 },
          { name: indicatorNames[3], max: 5 },
          { name: indicatorNames[4], max: 100 }
        ],
        center: ['50%', '55%'],
        radius: '65%',
        axisName: {
          color: 'rgba(255, 255, 255, 0.7)',
          fontSize: 9
        },
        splitArea: {
          areaStyle: {
            color: ['rgba(0, 240, 255, 0.02)', 'rgba(0, 240, 255, 0.04)']
          }
        },
        axisLine: {
          lineStyle: { color: 'rgba(0, 240, 255, 0.2)' }
        },
        splitLine: {
          lineStyle: { color: 'rgba(0, 240, 255, 0.2)' }
        }
      },
      series: [{
        type: 'radar',
        data: [{
          value: [data.nps, data.positiveRate, data.negativeRate * 100, data.responseTime, data.completionRate],
          name: language === 'zh' ? '服务质量' : 'Service Quality',
          symbol: 'circle',
          symbolSize: 4,
          lineStyle: { color: '#00f0ff', width: 2 },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(0, 240, 255, 0.4)' },
              { offset: 1, color: 'rgba(0, 240, 255, 0.1)' }
            ])
          },
          itemStyle: { color: '#00f0ff' }
        }]
      }]
    };

    chartInstance.current.setOption(option);
    const handleResize = () => chartInstance.current?.resize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [data, language]);

  return <div ref={chartRef} style={{ width: '100%', height: '100%' }} />;
};

// 渠道分布饼图
const ChannelPieChart: React.FC<{ data: { protocol: number; ota: number; tmc: number; miniapp: number; newMedia: number; other: number }; language: Language }> = ({ data, language }) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;
    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    // 根据语言设置饼图数据名称
    const pieData = language === 'zh' 
      ? [
          { name: '协议单位', value: data.protocol },
          { name: 'OTA', value: data.ota },
          { name: 'TMC商旅', value: data.tmc },
          { name: '小程序', value: data.miniapp },
          { name: '新媒体', value: data.newMedia },
          { name: '其他', value: data.other }
        ]
      : [
          { name: 'Corporate', value: data.protocol },
          { name: 'OTA', value: data.ota },
          { name: 'TMC', value: data.tmc },
          { name: 'Mini App', value: data.miniapp },
          { name: 'New Media', value: data.newMedia },
          { name: 'Other', value: data.other }
        ];

    const option = {
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(10, 14, 39, 0.9)',
        borderColor: '#00f0ff',
        borderWidth: 1,
        textStyle: { color: '#fff' },
        formatter: '{b}: {c}%'
      },
      series: [{
        type: 'pie',
        radius: ['35%', '60%'],
        center: ['50%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 3,
          borderColor: 'rgba(10, 14, 39, 0.8)',
          borderWidth: 1
        },
        label: {
          show: true,
          position: 'outside',
          color: 'rgba(255, 255, 255, 0.8)',
          fontSize: 9,
          formatter: '{b}\n{c}%'
        },
        labelLine: {
          show: true,
          lineStyle: { color: 'rgba(0, 240, 255, 0.3)' }
        },
        data: pieData.map((item, index) => ({
          ...item,
          itemStyle: { color: ['#00f0ff', '#00ff88', '#ffc107', '#a855f7', '#ff6b6b', '#06b6d4'][index] }
        }))
      }]
    };

    chartInstance.current.setOption(option);
    const handleResize = () => chartInstance.current?.resize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [data, language]);

  return <div ref={chartRef} style={{ width: '100%', height: '100%' }} />;
};

// 能耗人效数据
const EfficiencyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
`;

const EfficiencyItem = styled.div`
  background: rgba(0, 240, 255, 0.05);
  border: 1px solid rgba(0, 240, 255, 0.15);
  border-radius: 6px;
  padding: 10px;
  
  .label {
    font-size: 10px;
    color: rgba(255, 255, 255, 0.6);
    margin-bottom: 4px;
  }
  
  .value {
    font-size: 18px;
    font-weight: bold;
    color: #00ff88;
    
    .unit {
      font-size: 10px;
      color: rgba(255, 255, 255, 0.5);
      margin-left: 2px;
    }
  }
  
  .sub {
    font-size: 9px;
    color: rgba(255, 255, 255, 0.5);
    margin-top: 2px;
  }
`;

// AI预测卡片
const PredictionCard = styled.div`
  background: linear-gradient(135deg, rgba(0, 255, 136, 0.1) 0%, rgba(0, 240, 255, 0.05) 100%);
  border: 1px solid rgba(0, 255, 136, 0.3);
  border-radius: 8px;
  padding: 12px;
  
  .title {
    font-size: 12px;
    color: #00ff88;
    font-weight: 500;
    margin-bottom: 8px;
  }
  
  .prediction-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 6px;
    
    .label {
      font-size: 11px;
      color: rgba(255, 255, 255, 0.7);
    }
    
    .value {
      font-size: 14px;
      font-weight: bold;
      color: #00f0ff;
    }
  }
  
  .suggestion {
    margin-top: 8px;
    padding-top: 8px;
    border-top: 1px solid rgba(0, 240, 255, 0.2);
    font-size: 10px;
    color: rgba(255, 255, 255, 0.7);
    
    strong {
      color: #ffc107;
    }
  }
`;

interface StoreDailyData {
  storeName: string;
  revenue: number;
  occupancy: number;
  adr: number;
  channelDistribution: {
    protocol: number;
    ota: number;
    tmc: number;
    miniapp: number;
    newMedia: number;
    other: number;
  };
}

interface ServiceQualityItem {
  storeName: string;
  nps: number;
  positiveRate: number;
  negativeRate: number;
  responseTime: number;
  completionRate: number;
  rank: number;
}

interface EnergyEfficiencyItem {
  storeName: string;
  dailyEnergyCost: number;
  energyPerRoom: number;
  laborCostRatio: number;
  efficiencyPerPerson: number;
}

interface Prediction {
  overall: {
    future30DaysOccupancy: number;
    weekendOccupancy: number;
    weekdayOccupancy: number;
    revenuePredictionGrowth: number;
  };
  storePrediction: Array<{
    storeName: string;
    predictionOccupancy: string | number;
    storeType: string;
  }>;
}

interface SupplyChain {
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

interface RightPanelProps {
  storeData: Array<{
    storeName: string;
    storeCode: string;
    roomCount: number;
    revenue: number;
    occupancy: number;
    revPAR: number;
    gopRate: number;
    rank: number;
    trend: string;
  }>;
  storeDailyData: StoreDailyData[];
  serviceQuality: ServiceQualityItem[];
  businessConversion: any[];
  energyEfficiency: EnergyEfficiencyItem[];
  prediction: Prediction;
  supplyChain: SupplyChain;
  roomStatus: RoomStatusItem[];
  selectedStore: { storeName: string; roomCount?: number; revenue?: number; occupancy?: number; revPAR?: number; gopRate?: number; rank?: number; trend?: string };
  onStoreChange: (store: any) => void;
}

const RightPanel: React.FC<RightPanelProps> = ({ 
  storeData,
  storeDailyData, 
  serviceQuality, 
  businessConversion,
  energyEfficiency, 
  prediction,
  supplyChain,
  roomStatus,
  selectedStore,
  onStoreChange
}) => {
  // 多语言支持
  const { language, t } = useLanguage();
  
  // 获取当前选中门店的数据
  const currentStoreDaily = storeDailyData.find(s => s.storeName === selectedStore.storeName) || storeDailyData[0];
  const currentServiceQuality = serviceQuality.find(s => s.storeName === selectedStore.storeName) || serviceQuality[0];
  const currentEfficiency = energyEfficiency.find(s => s.storeName === selectedStore.storeName) || energyEfficiency[0];
  const currentPrediction = prediction.storePrediction.find(s => s.storeName === selectedStore.storeName);
  const currentLinenLoss = supplyChain.linenLossRate.data.find(s => s.storeName === selectedStore.storeName);

  return (
    <PanelContainer>
      {/* 门店选择器 - 整合了核心指标和客源渠道 */}
      <StoreSelector 
        storeData={storeData}
        selectedStore={selectedStore as any}
        onStoreChange={onStoreChange}
        channelDistribution={currentStoreDaily?.channelDistribution}
        adr={currentStoreDaily?.adr}
      />
      
      {/* 实时房态监控 */}
      <RoomStatusMonitor 
        roomStatus={roomStatus}
        selectedStore={selectedStore}
      />
      
      {/* 服务质量看板 */}
      <ServiceQualityChart 
        serviceQuality={serviceQuality}
        selectedStore={selectedStore}
      />
      
      {/* 业态联动转化 */}
      <BusinessConversionChart 
        businessConversion={businessConversion}
        selectedStore={selectedStore}
      />
      
      {/* 单店能耗&人效 */}
      <StoreEnergyEfficiency 
        energyEfficiency={energyEfficiency}
        selectedStore={selectedStore}
      />
      
      <ChartCard style={{ flexShrink: 0, minHeight: '160px' }}>
        <ChartTitle>🔮 {t(panelTitles.aiPrediction)}</ChartTitle>
        <PredictionCard>
          <div className="title">{language === 'zh' ? '未来30天预测' : '30-Day Forecast'}</div>
          <div className="prediction-row">
            <span className="label">{language === 'zh' ? '预计入住率' : 'Predicted Occupancy'}</span>
            <span className="value">{typeof currentPrediction?.predictionOccupancy === 'string' 
              ? currentPrediction.predictionOccupancy 
              : currentPrediction?.predictionOccupancy + '%'}</span>
          </div>
          <div className="prediction-row">
            <span className="label">{language === 'zh' ? '门店类型' : 'Store Type'}</span>
            <span className="value">{currentPrediction?.storeType}</span>
          </div>
          <div className="prediction-row">
            <span className="label">{language === 'zh' ? '整体营收环比' : 'Revenue QoQ'}</span>
            <span className="value">+{prediction.overall.revenuePredictionGrowth}%</span>
          </div>
          <div className="suggestion">
            <strong>{language === 'zh' ? '建议：' : 'Suggestion: '}</strong>
            {currentPrediction?.storeType === '齐全' && (language === 'zh' ? '推出会议套餐提升工作日入住率' : 'Launch meeting packages to boost weekday occupancy')}
            {currentPrediction?.storeType === '部分业态' && (language === 'zh' ? '推出西餐套餐提升转化' : 'Launch western dining packages to boost conversion')}
            {currentPrediction?.storeType === '基础业态' && (language === 'zh' ? '推出长租周租套餐（下浮6%）' : 'Launch long-term packages (6% discount)')}
          </div>
        </PredictionCard>
      </ChartCard>
    </PanelContainer>
  );
};

export default RightPanel;

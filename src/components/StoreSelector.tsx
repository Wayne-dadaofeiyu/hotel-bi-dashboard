import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import styled from 'styled-components';
import { useLanguage } from '../i18n/LanguageContext';

const SelectorContainer = styled.div`
  background: linear-gradient(135deg, rgba(10, 14, 39, 0.8) 0%, rgba(26, 31, 58, 0.8) 100%);
  border: 1px solid rgba(0, 240, 255, 0.2);
  border-radius: 8px;
  padding: 12px;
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

const SelectorLabel = styled.div`
  font-size: 11px;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 6px;
`;

const SelectWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const StyledSelect = styled.select`
  width: 100%;
  height: 32px;
  background: rgba(0, 240, 255, 0.1);
  border: 1px solid #00f0ff;
  border-radius: 6px;
  padding: 0 32px 0 12px;
  font-size: 13px;
  color: #ffffff;
  cursor: pointer;
  appearance: none;
  outline: none;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(0, 240, 255, 0.15);
    box-shadow: 0 0 10px rgba(0, 240, 255, 0.3);
  }
  
  &:focus {
    border-color: #00f0ff;
    box-shadow: 0 0 15px rgba(0, 240, 255, 0.4);
  }
  
  option {
    background: #1a1f3a;
    color: #ffffff;
    padding: 10px;
  }
`;

const ArrowIcon = styled.div`
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid #ffffff;
  pointer-events: none;
`;

// 核心指标区
const KPISection = styled.div`
  margin-top: 10px;
`;

const KPIGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
`;

const KPIItem = styled.div`
  text-align: center;
  padding: 8px 4px;
  background: rgba(0, 240, 255, 0.05);
  border: 1px solid rgba(0, 240, 255, 0.15);
  border-radius: 6px;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: rgba(0, 240, 255, 0.4);
    background: rgba(0, 240, 255, 0.08);
  }
  
  .value {
    font-size: 16px;
    font-weight: bold;
    color: #00f0ff;
    margin-bottom: 2px;
    
    &.green {
      color: #00ff88;
    }
    
    &.yellow {
      color: #ffd93d;
    }
  }
  
  .unit {
    font-size: 9px;
    color: rgba(255, 255, 255, 0.5);
  }
  
  .label {
    font-size: 10px;
    color: rgba(255, 255, 255, 0.6);
    margin-top: 2px;
  }
`;

// 业态标签
const BusinessTag = styled.div`
  font-size: 9px;
  color: #00f0ff;
  padding: 2px 6px;
  background: rgba(0, 240, 255, 0.1);
  border-radius: 4px;
  white-space: nowrap;
`;

// 客源渠道图区域
const ChannelSection = styled.div`
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid rgba(0, 240, 255, 0.15);
`;

const ChannelTitle = styled.div`
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 6px;
  
  .icon {
    font-size: 14px;
  }
`;

const ChartWrapper = styled.div`
  height: 140px;
`;

// 6家真实门店列表
const STORE_LIST = [
  { storeName: '喜来登店', storeNameEn: 'Sheraton Hotel', storeCode: 'XLD' },
  { storeName: '机场店', storeNameEn: 'Airport Hotel', storeCode: 'JC' },
  { storeName: '人民路店', storeNameEn: 'Renmin Road Hotel', storeCode: 'RML' },
  { storeName: '杨家坪店', storeNameEn: 'Yangjiaping Hotel', storeCode: 'YJP' },
  { storeName: '万科里店', storeNameEn: 'Vanke Center Hotel', storeCode: 'WKL' },
  { storeName: '国汇店', storeNameEn: 'Guohui Hotel', storeCode: 'GH' }
];

// 业态映射
const BUSINESS_TYPES_MAP: Record<string, { zh: string; en: string }> = {
  '喜来登店': { zh: '西餐+水疗+会议', en: 'Restaurant+Spa+Meeting' },
  '机场店': { zh: '西餐+水疗+会议', en: 'Restaurant+Spa+Meeting' },
  '人民路店': { zh: '西餐+水疗+会议', en: 'Restaurant+Spa+Meeting' },
  '杨家坪店': { zh: '西餐+会议', en: 'Restaurant+Meeting' },
  '万科里店': { zh: '西餐+会议', en: 'Restaurant+Meeting' },
  '国汇店': { zh: '仅早餐', en: 'Breakfast Only' }
};

// 客源渠道配色
const CHANNEL_COLORS: Record<string, string> = {
  protocol: '#ff6b6b',
  ota: '#ffd93d',
  tmc: '#6bcb77',
  miniapp: '#4d96ff',
  newMedia: '#9b5de5',
  other: '#9ca3af'
};

const CHANNEL_NAMES: Record<string, { zh: string; en: string }> = {
  protocol: { zh: '协议', en: 'Contract' },
  ota: { zh: 'OTA', en: 'OTA' },
  tmc: { zh: 'TMC', en: 'TMC' },
  miniapp: { zh: '小程序', en: 'Mini App' },
  newMedia: { zh: '新媒体', en: 'New Media' },
  other: { zh: '其他', en: 'Other' }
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

interface ChannelDistribution {
  protocol: number;
  ota: number;
  tmc: number;
  miniapp: number;
  newMedia: number;
  other: number;
}

interface StoreSelectorProps {
  storeData: StoreData[];
  selectedStore: StoreData;
  onStoreChange: (store: StoreData) => void;
  channelDistribution?: ChannelDistribution;
  adr?: number;
}

const StoreSelector: React.FC<StoreSelectorProps> = ({
  storeData,
  selectedStore,
  onStoreChange,
  channelDistribution,
  adr
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const { language, t } = useLanguage();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedName = e.target.value;
    const store = storeData.find(s => s.storeName === selectedName);
    if (store) {
      onStoreChange(store);
    }
  };

  // 获取当前门店业态（支持双语）
  const businessTypesObj = BUSINESS_TYPES_MAP[selectedStore.storeName] || { zh: '-', en: '-' };
  const businessTypes = language === 'en' ? businessTypesObj.en : businessTypesObj.zh;

  // 客源渠道图
  useEffect(() => {
    if (!chartRef.current || !channelDistribution) return;
    
    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    const chartData = Object.entries(channelDistribution).map(([key, value]) => ({
      name: language === 'en' ? CHANNEL_NAMES[key]?.en : CHANNEL_NAMES[key]?.zh || key,
      value: value,
      itemStyle: {
        color: CHANNEL_COLORS[key] || '#9ca3af'
      }
    }));

    const option = {
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(10, 14, 39, 0.95)',
        borderColor: '#00f0ff',
        borderWidth: 1,
        textStyle: { color: '#ffffff', fontSize: 10 },
        formatter: '{b}: {c}%'
      },
      legend: {
        orient: 'horizontal',
        bottom: '0%',
        textStyle: { color: '#ffffff', fontSize: 9 },
        itemWidth: 8,
        itemHeight: 8,
        itemGap: 6
      },
      series: [{
        name: language === 'en' ? 'Channel Distribution' : '客源渠道',
        type: 'pie',
        radius: ['35%', '55%'],
        center: ['50%', '42%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 2,
          borderColor: 'rgba(10, 14, 39, 0.8)',
          borderWidth: 1
        },
        label: {
          show: true,
          position: 'outside',
          color: '#ffffff',
          fontSize: 9,
          formatter: (params: any) => params.value >= 5 ? `${params.value}%` : ''
        },
        labelLine: {
          show: true,
          length: 6,
          length2: 4,
          lineStyle: { color: 'rgba(0, 240, 255, 0.3)' }
        },
        data: chartData
      }]
    };

    chartInstance.current.setOption(option);
    const handleResize = () => chartInstance.current?.resize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [channelDistribution, language]);

  return (
    <SelectorContainer>
      <SelectorLabel>{t('selectStoreDetail')}</SelectorLabel>
      <SelectWrapper>
        <StyledSelect 
          value={selectedStore.storeName}
          onChange={handleChange}
        >
          {STORE_LIST.map(store => (
            <option key={store.storeCode} value={store.storeName}>
              {language === 'en' ? store.storeNameEn : store.storeName}
            </option>
          ))}
        </StyledSelect>
        <ArrowIcon />
      </SelectWrapper>
      
      {/* 核心指标 - 5个 */}
      <KPISection>
        <KPIGrid>
          <KPIItem>
            <div className="value">{selectedStore.roomCount}<span className="unit">{language === 'en' ? 'rooms' : '间'}</span></div>
            <div className="label">{t('roomCount')}</div>
          </KPIItem>
          <KPIItem>
            <div className="value green">{selectedStore.revenue}<span className="unit">{language === 'en' ? 'K' : '万'}</span></div>
            <div className="label">{t('todayRevenue')}</div>
          </KPIItem>
          <KPIItem>
            <div className="value yellow">{selectedStore.occupancy}<span className="unit">%</span></div>
            <div className="label">{t('occupancyRate')}</div>
          </KPIItem>
          <KPIItem>
            <div className="value">{adr || selectedStore.revPAR}<span className="unit">{language === 'en' ? '' : '元'}</span></div>
            <div className="label">{t('adr')}</div>
          </KPIItem>
          <KPIItem>
            <BusinessTag>{businessTypes}</BusinessTag>
            <div className="label">{t('businessType')}</div>
          </KPIItem>
        </KPIGrid>
      </KPISection>
      
      {/* 客源渠道分布 */}
      {channelDistribution && (
        <ChannelSection>
          <ChannelTitle>
            <span className="icon">📊</span>
            {t('channelDistribution')}
          </ChannelTitle>
          <ChartWrapper ref={chartRef} />
        </ChannelSection>
      )}
    </SelectorContainer>
  );
};

export default StoreSelector;

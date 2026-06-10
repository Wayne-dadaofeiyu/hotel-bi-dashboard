import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import styled from 'styled-components';
import { useLanguage } from '../i18n/LanguageContext';
import { getStoreName } from '../i18n/translations';

const QualityContainer = styled.div`
  background: linear-gradient(135deg, rgba(10, 14, 39, 0.8) 0%, rgba(26, 31, 58, 0.8) 100%);
  border: 1px solid rgba(0, 240, 255, 0.2);
  border-radius: 8px;
  padding: 12px;
  flex-shrink: 0;
  min-height: 220px;
  display: flex;
  flex-direction: column;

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

const QualityTitle = styled.h3`
  font-size: 14px;
  color: #00f0ff;
  margin: 0 0 8px 0;
  padding-left: 10px;
  border-left: 3px solid #00f0ff;
  font-weight: 500;
  letter-spacing: 1px;
`;

const ChartWrapper = styled.div`
  flex: 1;
  min-height: 0;
`;

// 下部：数字卡片
const MetricCards = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  flex-shrink: 0;
`;

const MetricCard = styled.div`
  background: rgba(0, 240, 255, 0.05);
  border: 1px solid rgba(0, 240, 255, 0.15);
  border-radius: 6px;
  padding: 6px;
  text-align: center;
  
  .value {
    font-size: 16px;
    font-weight: bold;
    color: #00f0ff;
    margin-bottom: 2px;
    
    &.green { color: #00ff88; }
    &.yellow { color: #ffd93d; }
  }
  
  .unit {
    font-size: 9px;
    color: rgba(255, 255, 255, 0.5);
  }
  
  .label {
    font-size: 9px;
    color: rgba(255, 255, 255, 0.6);
    margin-top: 2px;
  }
`;

// 6店颜色映射（按排名）
const STORE_COLORS: Record<string, string> = {
  '喜来登店': '#ff6b6b',
  '机场店': '#ffd93d',
  '人民路店': '#6bcb77',
  '杨家坪店': '#4d96ff',
  '万科里店': '#9b5de5',
  '国汇店': '#9ca3af'
};

// 服务质量数据（严格按照方案）
const SERVICE_QUALITY_DATA = [
  { storeName: '喜来登店', nps: 78.3, positiveRate: 97.5, negativeRate: 0.2, responseTime: 1.8, completionRate: 100, rank: 1 },
  { storeName: '机场店', nps: 77.8, positiveRate: 97.2, negativeRate: 0.3, responseTime: 2.0, completionRate: 100, rank: 2 },
  { storeName: '人民路店', nps: 76.9, positiveRate: 96.8, negativeRate: 0.3, responseTime: 2.1, completionRate: 100, rank: 3 },
  { storeName: '杨家坪店', nps: 75.7, positiveRate: 96.5, negativeRate: 0.4, responseTime: 2.2, completionRate: 100, rank: 4 },
  { storeName: '万科里店', nps: 74.9, positiveRate: 96.2, negativeRate: 0.4, responseTime: 2.3, completionRate: 100, rank: 5 },
  { storeName: '国汇店', nps: 73.5, positiveRate: 95.8, negativeRate: 0.5, responseTime: 2.5, completionRate: 100, rank: 6 }
];

// 数据标准化函数
const normalizeData = (data: typeof SERVICE_QUALITY_DATA[0]) => {
  return [
    data.nps,
    data.positiveRate,
    100 - data.negativeRate,
    100 - data.responseTime,
    data.completionRate
  ];
};

interface ServiceQualityChartProps {
  serviceQuality: typeof SERVICE_QUALITY_DATA;
  selectedStore: { storeName: string };
}

const ServiceQualityChart: React.FC<ServiceQualityChartProps> = ({
  serviceQuality,
  selectedStore
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const { language, t } = useLanguage();

  // 获取当前门店数据
  const currentStore = serviceQuality.find(s => s.storeName === selectedStore.storeName) || serviceQuality[0];

  useEffect(() => {
    if (!chartRef.current) return;
    
    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    // 雷达图指标（多语言）
    const indicator = language === 'zh' 
      ? [
          { name: 'NPS评分', max: 100 },
          { name: '好评率', max: 100 },
          { name: '差评率(反)', max: 100 },
          { name: '响应速度', max: 100 },
          { name: '工单完成率', max: 100 }
        ]
      : [
          { name: 'NPS Score', max: 100 },
          { name: 'Positive Rate', max: 100 },
          { name: 'Negative Rate(R)', max: 100 },
          { name: 'Response Speed', max: 100 },
          { name: 'Completion Rate', max: 100 }
        ];

    const series = [{
      type: 'radar',
      data: [{
        value: normalizeData(currentStore),
        name: currentStore.storeName,
        symbol: 'circle',
        symbolSize: 4,
        lineStyle: {
          color: '#00f0ff',
          width: 2
        },
        areaStyle: {
          color: 'rgba(0, 240, 255, 0.3)'
        },
        itemStyle: {
          color: '#ffffff'
        }
      }]
    }];

    const option = {
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(10, 14, 39, 0.95)',
        borderColor: '#00f0ff',
        borderWidth: 1,
        textStyle: {
          color: '#ffffff',
          fontSize: 11
        },
        formatter: (params: any) => {
          const store = currentStore;
          if (!store) return '';
          
          const storeDisplayName = getStoreName(store.storeName, language);
          
          if (language === 'zh') {
            return `${storeDisplayName}<br/>
              NPS评分: ${store.nps}<br/>
              好评率: ${store.positiveRate}%<br/>
              差评率: ${store.negativeRate}%<br/>
              响应时长: ${store.responseTime}分钟<br/>
              工单完成率: ${store.completionRate}%`;
          } else {
            return `${storeDisplayName}<br/>
              NPS Score: ${store.nps}<br/>
              Positive Rate: ${store.positiveRate}%<br/>
              Negative Rate: ${store.negativeRate}%<br/>
              Response Time: ${store.responseTime}min<br/>
              Completion Rate: ${store.completionRate}%`;
          }
        }
      },
      radar: {
        indicator: indicator,
        center: ['50%', '52%'],
        radius: '49.4%',
        axisName: {
          color: '#ffffff',
          fontSize: 11,
          padding: [3, 5]
        },
        splitNumber: 4,
        shape: 'polygon',
        splitArea: {
          areaStyle: {
            color: ['rgba(0, 240, 255, 0.02)', 'rgba(0, 240, 255, 0.05)']
          }
        },
        axisLine: {
          lineStyle: {
            color: 'rgba(0, 240, 255, 0.2)'
          }
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(0, 240, 255, 0.2)'
          }
        }
      },
      series: series
    };

    chartInstance.current.setOption(option);

    const handleResize = () => {
      chartInstance.current?.resize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [currentStore, serviceQuality, language]);

  // 多语言标签
  const labels = {
    title: language === 'zh' ? '服务质量看板' : 'Service Quality Board',
    nps: language === 'zh' ? 'NPS评分' : 'NPS Score',
    positiveRate: language === 'zh' ? '好评率' : 'Positive Rate',
    negativeRate: language === 'zh' ? '差评率' : 'Negative Rate',
    responseTime: language === 'zh' ? '响应时长' : 'Response Time',
    minutes: language === 'zh' ? '分钟' : 'min'
  };

  return (
    <QualityContainer>
      <QualityTitle>{labels.title}</QualityTitle>

      <ChartWrapper ref={chartRef} />

      <MetricCards>
        <MetricCard>
          <div className="value">{currentStore.nps}</div>
          <div className="label">{labels.nps}</div>
        </MetricCard>
        <MetricCard>
          <div className="value">{currentStore.positiveRate}<span className="unit">%</span></div>
          <div className="label">{labels.positiveRate}</div>
        </MetricCard>
        <MetricCard>
          <div className="value">{currentStore.negativeRate}<span className="unit">%</span></div>
          <div className="label">{labels.negativeRate}</div>
        </MetricCard>
        <MetricCard>
          <div className="value">{currentStore.responseTime}<span className="unit">{labels.minutes}</span></div>
          <div className="label">{labels.responseTime}</div>
        </MetricCard>
      </MetricCards>
    </QualityContainer>
  );
};

export default ServiceQualityChart;
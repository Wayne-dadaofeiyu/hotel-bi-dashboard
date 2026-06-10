import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import styled from 'styled-components';
import { useLanguage } from '../i18n/LanguageContext';

const ChartContainer = styled.div`
  background: linear-gradient(135deg, rgba(10, 14, 39, 0.8) 0%, rgba(26, 31, 58, 0.8) 100%);
  border: 1px solid rgba(0, 240, 255, 0.2);
  border-radius: 8px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  min-height: 200px;
  flex: 0 0 auto;
  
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
  margin: 0 0 8px 0;
  padding-left: 10px;
  border-left: 3px solid #00f0ff;
  font-weight: 500;
  letter-spacing: 1px;
`;

const ChartWrapper = styled.div`
  flex: 1;
  width: 100%;
  min-height: 0;
`;

interface StoreData {
  storeName: string;
  storeNameEn?: string;
  roomCount: number;
  revenue: number;
  occupancy: number;
  revPAR: number;
  gopRate: number;
  rank: number;
}

interface StoreRevenueChartProps {
  storeData: StoreData[];
  clusterAvgRevenue?: number;
}

const StoreRevenueChart: React.FC<StoreRevenueChartProps> = ({ 
  storeData, 
  clusterAvgRevenue = 2.42 
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const { t, language } = useLanguage();

  useEffect(() => {
    if (!chartRef.current) return;
    
    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    // 按营收从高到低排序
    const sortedData = [...storeData].sort((a, b) => b.revenue - a.revenue);
    
    // Y轴门店名称（根据语言选择）
    const storeNames = sortedData.map(item => 
      language === 'en' ? (item.storeNameEn || item.storeName) : item.storeName
    );
    
    // X轴营收数据
    const revenues = sortedData.map(item => item.revenue);

    // 获取显示店名（双语）
    const getDisplayName = (data: StoreData) => 
      language === 'en' ? (data.storeNameEn || data.storeName) : data.storeName;

    const option = {
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        },
        backgroundColor: 'rgba(10, 14, 39, 0.95)',
        borderColor: '#00f0ff',
        borderWidth: 1,
        textStyle: {
          color: '#ffffff',
          fontSize: 10
        },
        formatter: (params: any) => {
          const data = sortedData[params[0].dataIndex];
          const displayName = getDisplayName(data);
          const roomCountLabel = t('roomCount');
          const occLabel = t('occupancyRate');
          const revparLabel = t('revpar');
          const gopLabel = t('gopMargin');
          if (language === 'en') {
            return `${displayName}<br/>${roomCountLabel}: ${data.roomCount}<br/>${occLabel}: ${data.occupancy}%<br/>${revparLabel}: ${data.revPAR} CNY<br/>${gopLabel}: ${data.gopRate}%`;
          }
          return `${displayName}<br/>房量: ${data.roomCount}间<br/>入住率: ${data.occupancy}%<br/>RevPAR: ${data.revPAR}元<br/>GOP率: ${data.gopRate}%`;
        }
      },
      grid: {
        left: '20%',
        right: '12%',
        top: '5%',
        bottom: '8%'
      },
      xAxis: {
        type: 'value',
        name: language === 'en' ? 'Revenue (10K CNY)' : '营收(万元)',
        nameTextStyle: {
          color: 'rgba(255, 255, 255, 0.5)',
          fontSize: 9
        },
        min: 0,
        max: 4,
        axisLine: {
          lineStyle: {
            color: 'rgba(0, 240, 255, 0.3)'
          }
        },
        axisLabel: {
          color: 'rgba(255, 255, 255, 0.6)',
          fontSize: 9
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(0, 240, 255, 0.1)'
          }
        }
      },
      yAxis: {
        type: 'category',
        data: storeNames,
        axisLine: {
          lineStyle: {
            color: 'rgba(0, 240, 255, 0.3)'
          }
        },
        axisLabel: {
          color: 'rgba(255, 255, 255, 0.7)',
          fontSize: 10
        },
        axisTick: {
          show: false
        }
      },
      series: [
        {
          name: t('revenue'),
          type: 'bar',
          data: revenues,
          barWidth: 16,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: '#00f0ff' },
              { offset: 1, color: '#0077ff' }
            ]),
            borderRadius: [0, 6, 6, 0]
          },
          label: {
            show: true,
            position: 'right',
            color: '#00f0ff',
            fontSize: 10,
            formatter: language === 'en' ? '{c}' : '{c}万'
          },
          markLine: {
            silent: true,
            symbol: 'none',
            label: {
              show: true,
              position: 'end',
              formatter: language === 'en' ? `Avg: ${clusterAvgRevenue}` : `均值: ${clusterAvgRevenue}万`,
              color: 'rgba(255, 255, 255, 0.5)',
              fontSize: 8
            },
            lineStyle: {
              color: 'rgba(255, 255, 255, 0.4)',
              type: 'dashed' as const,
              width: 1
            },
            data: [
              {
                xAxis: clusterAvgRevenue
              }
            ]
          }
        }
      ]
    };

    chartInstance.current.setOption(option);

    const handleResize = () => {
      chartInstance.current?.resize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [storeData, clusterAvgRevenue, t, language]);

  return (
    <ChartContainer>
      <ChartTitle>📊 {t('storePerformanceMatrix')}</ChartTitle>
      <ChartWrapper ref={chartRef} />
    </ChartContainer>
  );
};

export default StoreRevenueChart;
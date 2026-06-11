import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import styled from 'styled-components';
import { useLanguage } from '../i18n/LanguageContext';

const ChartContainer = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
`;

const ChartTitle = styled.h3`
  font-size: 14px;
  color: #ffffff;
  text-align: center;
  margin: 0 0 8px 0;
  font-weight: 500;
`;

const ChartWrapper = styled.div`
  flex: 1;
  width: 100%;
  position: relative;
  min-height: 0;
`;

const BusinessNote = styled.div`
  font-size: 9px;
  color: rgba(255, 255, 255, 0.6);
  text-align: center;
  padding: 5px 8px;
  background: rgba(0, 240, 255, 0.05);
  border-radius: 4px;
  line-height: 1.4;
  flex-shrink: 0;
  
  .highlight {
    color: #00f0ff;
    font-weight: 500;
  }
`;

interface RevenueStructureChartProps {
  data?: {
    outer: Array<{ name: string; value: number; color?: string }>;
    inner: Array<{ name: string; value: number; color?: string }>;
  };
}

const RevenueStructureChart: React.FC<RevenueStructureChartProps> = ({ data }) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const { t, language } = useLanguage();

  // 翻译业态名称
  const translateBusinessName = (name: string): string => {
    const translations: Record<string, { zh: string; en: string }> = {
      '客房': { zh: '客房', en: 'Room' },
      '早餐': { zh: '早餐', en: 'Breakfast' },
      '西餐': { zh: '西餐', en: 'Western Dining' },
      '水疗': { zh: '水疗', en: 'Spa' },
      '会议': { zh: '会议', en: 'Conference' },
      '客房-长租': { zh: '客房-长租', en: 'Room-Long Term' },
      '客房-短租': { zh: '客房-短租', en: 'Room-Short Term' }
    };
    return translations[name]?.[language] || name;
  };

  // 方案中的真实数据
  const defaultData = {
    outer: [
      { name: '客房', value: 58.5, color: '#4d96ff' },
      { name: '早餐', value: 1.8, color: '#ffd93d' },
      { name: '西餐', value: 10.6, color: '#6bcb77' },
      { name: '水疗', value: 23.5, color: '#9b5de5' },
      { name: '会议', value: 5.6, color: '#ff6b6b' }
    ],
    inner: [
      { name: '客房-长租', value: 20.1, color: '#4d96ff' },
      { name: '客房-短租', value: 38.4, color: '#82caff' }
    ]
  };

  const chartData = data || defaultData;

  useEffect(() => {
    if (!chartRef.current) return;
    
    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    // 翻译数据名称
    const translatedOuter = chartData.outer.map(item => ({
      ...item,
      name: translateBusinessName(item.name)
    }));
    const translatedInner = chartData.inner.map(item => ({
      ...item,
      name: translateBusinessName(item.name)
    }));

    const option = {
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(10, 14, 39, 0.95)',
        borderColor: '#00f0ff',
        borderWidth: 1,
        textStyle: {
          color: '#ffffff',
          fontSize: 10
        },
        formatter: (params: any) => {
          return `${params.name}: ${params.value}%`;
        }
      },
      legend: [
        {
          orient: 'horizontal',
          right: 'center',
          top: '2%',
          textStyle: {
            color: '#ffffff',
            fontSize: 9
          },
          itemWidth: 10,
          itemHeight: 10,
          itemGap: 8,
          data: translatedOuter.map(item => item.name)
        },
        {
          orient: 'horizontal',
          right: 'center',
          bottom: '2%',
          textStyle: {
            color: '#ffffff',
            fontSize: 9
          },
          itemWidth: 10,
          itemHeight: 10,
          itemGap: 8,
          data: translatedInner.map(item => item.name)
        }
      ],
      series: [
        // 外层饼图 - 业态分布
        {
          name: t('businessRevenue'),
          type: 'pie',
          radius: ['40%', '60%'],
          center: ['32%', '50%'],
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
            formatter: '{b}\n{d}%'
          },
          labelLine: {
            show: true,
            length: 10,
            length2: 5,
            lineStyle: {
              color: 'rgba(0, 240, 255, 0.3)',
              width: 1
            }
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 10,
              fontWeight: 'bold'
            },
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 240, 255, 0.5)'
            }
          },
          data: translatedOuter.map(item => ({
            value: item.value,
            name: item.name,
            itemStyle: {
              color: item.color
            }
          }))
        },
        // 内层饼图 - 客房细分
        {
          name: t('roomBreakdown'),
          type: 'pie',
          radius: ['20%', '38%'],
          center: ['32%', '50%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 2,
            borderColor: 'rgba(10, 14, 39, 0.8)',
            borderWidth: 1
          },
          label: {
            show: true,
            position: 'outside',
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: 8,
            formatter: '{b}\n{d}%'
          },
          labelLine: {
            show: true,
            length: 8,
            length2: 4,
            lineStyle: {
              color: 'rgba(0, 240, 255, 0.3)',
              width: 1
            }
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 9,
              fontWeight: 'bold'
            },
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 240, 255, 0.5)'
            }
          },
          data: translatedInner.map(item => ({
            value: item.value,
            name: item.name,
            itemStyle: {
              color: item.color
            }
          }))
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
  }, [chartData, t, language]);

  const businessNoteText = language === 'en' 
    ? 'Sheraton/Airport/Renmin Road (Western Dining+Spa+Conference) | Yangjiaping/Vanke (Western Dining+Conference) | Guohui (Breakfast only)'
    : '喜来登/机场/人民路（西餐+水疗+会议）｜杨家坪/万科里（西餐+会议）｜国汇（仅早餐）';

  return (
    <ChartContainer>
      <ChartTitle>{t('revenueStructure')}</ChartTitle>
      <ChartWrapper ref={chartRef} />
      <BusinessNote>
        <span className="highlight">{t('businessDifference')}：</span>
        {businessNoteText}
      </BusinessNote>
    </ChartContainer>
  );
};

export default RevenueStructureChart;
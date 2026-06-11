import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import styled from 'styled-components';
import { useLanguage } from '../i18n/LanguageContext';
import { getStoreName } from '../i18n/translations';

const ChartContainer = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
`;

const ChartTitle = styled.h3`
  font-size: 14px;
  color: #ffffff;
  text-align: center;
  margin: 0 0 6px 0;
  font-weight: 500;
`;

const ChartsSection = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  min-height: 0;
`;

const ChartBox = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  
  .subtitle {
    font-size: 10px;
    color: rgba(255, 255, 255, 0.7);
    text-align: center;
    margin-bottom: 4px;
  }
  
  .chart {
    flex: 1;
  }
`;

const SummaryInfo = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  padding: 6px 0;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.7);
  background: rgba(0, 240, 255, 0.05);
  border-radius: 4px;
  margin-top: 6px;
  flex-shrink: 0;
  
  .item {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  
  .label {
    color: rgba(255, 255, 255, 0.6);
  }
  
  .value {
    color: #00ff88;
    font-weight: 500;
  }
`;

interface SupplyChainChartProps {
  data?: {
    linenWearRate: Array<{ storeName: string; value: number }>;
    energyCost: Array<{ storeName: string; value: number }>;
    avgLinenWearRate: number;
    linenWearRateYoy: number;
    avgEnergyCost: number;
    energyCostYoy: number;
    foodProcurementYoy: number;
    inventoryTurnoverDays: number;
  };
}

const SupplyChainChart: React.FC<SupplyChainChartProps> = ({ data }) => {
  const linenChartRef = useRef<HTMLDivElement>(null);
  const linenChartInstance = useRef<echarts.ECharts | null>(null);
  const energyChartRef = useRef<HTMLDivElement>(null);
  const energyChartInstance = useRef<echarts.ECharts | null>(null);
  const { t, language } = useLanguage();

  // 方案中的真实数据
  const defaultData = {
    linenWearRate: [
      { storeName: '喜来登店', value: 1.5 },
      { storeName: '机场店', value: 1.6 },
      { storeName: '人民路店', value: 1.5 },
      { storeName: '杨家坪店', value: 1.7 },
      { storeName: '万科里店', value: 1.8 },
      { storeName: '国汇店', value: 1.8 }
    ],
    energyCost: [
      { storeName: '喜来登店', value: 1.35 },
      { storeName: '机场店', value: 1.28 },
      { storeName: '人民路店', value: 1.25 },
      { storeName: '杨家坪店', value: 1.22 },
      { storeName: '万科里店', value: 1.18 },
      { storeName: '国汇店', value: 1.15 }
    ],
    avgLinenWearRate: 1.6,
    linenWearRateYoy: -41,
    avgEnergyCost: 1.24,
    energyCostYoy: -12.1,
    foodProcurementYoy: -8.3,
    inventoryTurnoverDays: 10.3
  };

  const chartData = data || defaultData;

  // 布草损耗率图表
  useEffect(() => {
    if (!linenChartRef.current) return;
    
    if (!linenChartInstance.current) {
      linenChartInstance.current = echarts.init(linenChartRef.current);
    }

    const storeNames = chartData.linenWearRate.map(item => {
      const shortName = item.storeName.replace('店', '');
      return language === 'en' 
        ? getStoreName(item.storeName, language).replace(' Hotel', '')
        : shortName;
    });
    const values = chartData.linenWearRate.map(item => item.value);

    const avgLabel = language === 'en' ? 'Avg' : '均值';

    const option = {
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(10, 14, 39, 0.95)',
        borderColor: '#00f0ff',
        borderWidth: 1,
        textStyle: { color: '#ffffff', fontSize: 10 },
        formatter: '{b}: {c}%'
      },
      grid: {
        left: '18%',
        right: '5%',
        top: '15%',
        bottom: '22%'
      },
      xAxis: {
        type: 'category',
        data: storeNames,
        axisLine: { lineStyle: { color: 'rgba(0, 240, 255, 0.3)' } },
        axisLabel: { color: 'rgba(255, 255, 255, 0.6)', fontSize: 8, rotate: 30 },
        axisTick: { show: false }
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 2,
        axisLine: { show: false },
        axisLabel: { color: 'rgba(255, 255, 255, 0.6)', fontSize: 8 },
        splitLine: { lineStyle: { color: 'rgba(0, 240, 255, 0.1)' } }
      },
      series: [{
        type: 'bar',
        data: values,
        barWidth: '40%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#ff9f43' },
            { offset: 1, color: '#ff6b6b' }
          ]),
          borderRadius: [2, 2, 0, 0]
        },
        label: {
          show: true,
          position: 'top',
          color: '#ff9f43',
          fontSize: 8,
          formatter: '{c}%'
        },
        markLine: {
          silent: true,
          symbol: 'none',
          label: {
            show: true,
            position: 'end',
            formatter: `${avgLabel}: ${chartData.avgLinenWearRate}%`,
            color: 'rgba(255, 255, 255, 0.5)',
            fontSize: 8
          },
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.4)',
            type: 'dashed' as const,
            width: 1
          },
          data: [{ yAxis: chartData.avgLinenWearRate }]
        }
      }]
    };

    linenChartInstance.current.setOption(option);
    const handleResize = () => linenChartInstance.current?.resize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [chartData, language]);

  // 单店月均能耗图表
  useEffect(() => {
    if (!energyChartRef.current) return;
    
    if (!energyChartInstance.current) {
      energyChartInstance.current = echarts.init(energyChartRef.current);
    }

    const storeNames = chartData.energyCost.map(item => {
      const shortName = item.storeName.replace('店', '');
      return language === 'en' 
        ? getStoreName(item.storeName, language).replace(' Hotel', '')
        : shortName;
    });
    const values = chartData.energyCost.map(item => item.value);

    const avgLabel = language === 'en' ? 'Avg' : '均值';
    const unitLabel = language === 'en' ? '' : '万';

    const option = {
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(10, 14, 39, 0.95)',
        borderColor: '#00f0ff',
        borderWidth: 1,
        textStyle: { color: '#ffffff', fontSize: 10 },
        formatter: language === 'en' ? '{b}: {c}' : '{b}: {c}万'
      },
      grid: {
        left: '18%',
        right: '5%',
        top: '15%',
        bottom: '22%'
      },
      xAxis: {
        type: 'category',
        data: storeNames,
        axisLine: { lineStyle: { color: 'rgba(0, 240, 255, 0.3)' } },
        axisLabel: { color: 'rgba(255, 255, 255, 0.6)', fontSize: 8, rotate: 30 },
        axisTick: { show: false }
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 1.5,
        axisLine: { show: false },
        axisLabel: { color: 'rgba(255, 255, 255, 0.6)', fontSize: 8 },
        splitLine: { lineStyle: { color: 'rgba(0, 240, 255, 0.1)' } }
      },
      series: [{
        type: 'bar',
        data: values,
        barWidth: '40%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#a8e6cf' },
            { offset: 1, color: '#6bcb77' }
          ]),
          borderRadius: [2, 2, 0, 0]
        },
        label: {
          show: true,
          position: 'top',
          color: '#6bcb77',
          fontSize: 8,
          formatter: language === 'en' ? '{c}' : '{c}万'
        },
        markLine: {
          silent: true,
          symbol: 'none',
          label: {
            show: true,
            position: 'end',
            formatter: `${avgLabel}: ${chartData.avgEnergyCost}${unitLabel}`,
            color: 'rgba(255, 255, 255, 0.5)',
            fontSize: 8
          },
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.4)',
            type: 'dashed' as const,
            width: 1
          },
          data: [{ yAxis: chartData.avgEnergyCost }]
        }
      }]
    };

    energyChartInstance.current.setOption(option);
    const handleResize = () => energyChartInstance.current?.resize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [chartData, language]);

  const yoyLabel = language === 'en' ? 'YoY' : '同比';
  const daysLabel = language === 'en' ? 'days' : '天';

  return (
    <ChartContainer>
      <ChartTitle>{t('supplyChainControl')}</ChartTitle>
      
      <ChartsSection>
        <ChartBox>
          <div className="subtitle">{t('linenWearRate')}（{yoyLabel}{chartData.linenWearRateYoy}%）</div>
          <div className="chart" ref={linenChartRef} />
        </ChartBox>
        
        <ChartBox>
          <div className="subtitle">{t('monthlyEnergyCost')}（{yoyLabel}{chartData.energyCostYoy}%）</div>
          <div className="chart" ref={energyChartRef} />
        </ChartBox>
      </ChartsSection>
      
      <SummaryInfo>
        <div className="item">
          <span className="label">{t('foodProcurementYoY')}</span>
          <span className="value">{chartData.foodProcurementYoy}%</span>
        </div>
        <div className="item">
          <span className="label">{t('inventoryTurnover')}</span>
          <span className="value">{chartData.inventoryTurnoverDays}{daysLabel}</span>
        </div>
      </SummaryInfo>
    </ChartContainer>
  );
};

export default SupplyChainChart;
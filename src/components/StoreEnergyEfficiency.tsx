import React, { useEffect, useRef, useMemo } from 'react';
import * as echarts from 'echarts';
import styled from 'styled-components';
import { useLanguage } from '../i18n/LanguageContext';
import { getStoreName } from '../i18n/translations';

const Container = styled.div`
  background: linear-gradient(135deg, rgba(10, 14, 39, 0.8) 0%, rgba(26, 31, 58, 0.8) 100%);
  border: 1px solid rgba(0, 240, 255, 0.2);
  border-radius: 8px;
  padding: 12px;
  flex-shrink: 0;
  min-height: 280px;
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

const Title = styled.h3`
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
  min-height: 160px;
`;

const MetricCards = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  flex-shrink: 0;
`;

const MetricCard = styled.div`
  background: rgba(0, 240, 255, 0.05);
  border: 1px solid rgba(0, 240, 255, 0.15);
  border-radius: 6px;
  padding: 10px 6px;
  text-align: center;
  
  .value {
    font-size: 16px;
    font-weight: bold;
    color: #00f0ff;
    
    &.green { color: #00ff88; }
    &.yellow { color: #ffd93d; }
    &.red { color: #ff6b6b; }
    
    .unit {
      font-size: 9px;
      font-weight: normal;
      color: rgba(255, 255, 255, 0.5);
      margin-left: 2px;
    }
  }
  
  .label {
    font-size: 10px;
    color: rgba(255, 255, 255, 0.6);
    margin-top: 4px;
  }
`;

interface EnergyEfficiencyItem {
  storeName: string;
  dailyEnergyCost: number;
  energyPerRoom: number;
  laborCostRatio: number;
  efficiencyPerPerson: number;
}

interface StoreEnergyEfficiencyProps {
  energyEfficiency: EnergyEfficiencyItem[];
  selectedStore: { storeName: string };
}

const StoreEnergyEfficiency: React.FC<StoreEnergyEfficiencyProps> = ({
  energyEfficiency,
  selectedStore
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const { language } = useLanguage();

  const currentData = useMemo(() => {
    return energyEfficiency.find(item => item.storeName === selectedStore.storeName) || energyEfficiency[0];
  }, [energyEfficiency, selectedStore.storeName]);

  const currentIndex = useMemo(() => {
    return energyEfficiency.findIndex(item => item.storeName === selectedStore.storeName);
  }, [energyEfficiency, selectedStore.storeName]);

  // 多语言标签
  const labels = {
    title: language === 'zh' ? '⚡ 单店能耗&人效' : '⚡ Energy & Efficiency',
    dailyEnergy: language === 'zh' ? '今日能耗' : 'Daily Energy',
    energyPerRoom: language === 'zh' ? '单位客房能耗' : 'Energy/Room',
    laborCostRatio: language === 'zh' ? '人力成本占比' : 'Labor Cost Ratio',
    efficiencyPerPerson: language === 'zh' ? '人均人效' : 'Efficiency/Person',
    // 图表legend
    chartLegend: {
      dailyEnergy: language === 'zh' ? '今日能耗' : 'Daily Energy',
      energyPerRoom: language === 'zh' ? '单位客房能耗' : 'Energy/Room',
      laborCostRatio: language === 'zh' ? '人力成本占比' : 'Labor Cost %',
      efficiencyPerPerson: language === 'zh' ? '人均人效' : 'Efficiency'
    },
    // 单位
    unitWan: language === 'zh' ? '万' : 'K',
    unitYuanRoom: language === 'zh' ? '元/间' : 'CNY/room',
    unitYuanPerson: language === 'zh' ? '元/人' : 'CNY/person',
    // Y轴名称
    yAxisEnergy: language === 'zh' ? '能耗(万)' : 'Energy(K)',
    yAxisRatio: language === 'zh' ? '占比(%)' : 'Ratio(%)',
    yAxisEfficiency: language === 'zh' ? '人效(元)' : 'Efficiency'
  };

  useEffect(() => {
    if (!chartRef.current) return;
    
    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    // 门店名称（多语言）
    const storeNames = energyEfficiency.map(item => {
      const shortName = item.storeName.replace('店', '');
      return language === 'zh' ? shortName : getStoreName(item.storeName, language).replace(' Hotel', '');
    });
    
    const option = {
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(10, 14, 39, 0.95)',
        borderColor: '#00f0ff',
        borderWidth: 1,
        textStyle: { color: '#fff', fontSize: 10 },
        axisPointer: {
          type: 'cross',
          crossStyle: { color: 'rgba(0, 240, 255, 0.3)' }
        }
      },
      legend: {
        data: [
          labels.chartLegend.dailyEnergy,
          labels.chartLegend.energyPerRoom,
          labels.chartLegend.laborCostRatio,
          labels.chartLegend.efficiencyPerPerson
        ],
        top: 0,
        right: 0,
        textStyle: {
          color: 'rgba(255, 255, 255, 0.7)',
          fontSize: 9
        },
        itemWidth: 10,
        itemHeight: 6,
        itemGap: 6
      },
      grid: {
        left: '10%',
        right: '15%',
        top: '22%',
        bottom: '12%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: storeNames,
        axisLine: { lineStyle: { color: 'rgba(0, 240, 255, 0.3)' } },
        axisLabel: {
          color: 'rgba(255, 255, 255, 0.7)',
          fontSize: 9,
          interval: 0
        },
        axisTick: { show: false }
      },
      yAxis: [
        {
          type: 'value',
          name: labels.yAxisEnergy,
          nameTextStyle: { color: 'rgba(255, 255, 255, 0.5)', fontSize: 8 },
          min: 0,
          max: 1.5,
          splitLine: { lineStyle: { color: 'rgba(0, 240, 255, 0.1)' } },
          axisLine: { show: false },
          axisLabel: {
            color: 'rgba(255, 255, 255, 0.5)',
            fontSize: 8,
            formatter: '{value}'
          }
        },
        {
          type: 'value',
          name: labels.yAxisRatio,
          nameTextStyle: { color: 'rgba(255, 255, 255, 0.5)', fontSize: 8 },
          min: 16,
          max: 20,
          splitLine: { show: false },
          axisLine: { show: false },
          axisLabel: {
            color: 'rgba(255, 255, 255, 0.5)',
            fontSize: 8,
            formatter: '{value}'
          }
        },
        {
          type: 'value',
          name: labels.yAxisEfficiency,
          nameTextStyle: { color: 'rgba(255, 255, 255, 0.5)', fontSize: 8 },
          min: 600,
          max: 680,
          splitLine: { show: false },
          axisLine: { show: false },
          axisLabel: {
            color: 'rgba(255, 255, 255, 0.5)',
            fontSize: 8,
            formatter: '{value}'
          }
        }
      ],
      series: [
        {
          name: labels.chartLegend.dailyEnergy,
          type: 'line',
          yAxisIndex: 0,
          data: energyEfficiency.map((item, index) => ({
            value: item.dailyEnergyCost,
            symbol: 'circle',
            symbolSize: index === currentIndex ? 6 : 3,
            itemStyle: {
              color: '#ff6b6b',
              borderWidth: index === currentIndex ? 2 : 0,
              borderColor: '#fff'
            }
          })),
          lineStyle: { color: '#ff6b6b', width: 1.5 },
          smooth: true
        },
        {
          name: labels.chartLegend.energyPerRoom,
          type: 'line',
          yAxisIndex: 0,
          data: energyEfficiency.map((item, index) => ({
            value: item.energyPerRoom / 10,
            symbol: 'circle',
            symbolSize: index === currentIndex ? 6 : 3,
            itemStyle: {
              color: '#ffd93d',
              borderWidth: index === currentIndex ? 2 : 0,
              borderColor: '#fff'
            }
          })),
          lineStyle: { color: '#ffd93d', width: 1.5 },
          smooth: true
        },
        {
          name: labels.chartLegend.laborCostRatio,
          type: 'line',
          yAxisIndex: 1,
          data: energyEfficiency.map((item, index) => ({
            value: item.laborCostRatio,
            symbol: 'circle',
            symbolSize: index === currentIndex ? 6 : 3,
            itemStyle: {
              color: '#6bcb77',
              borderWidth: index === currentIndex ? 2 : 0,
              borderColor: '#fff'
            }
          })),
          lineStyle: { color: '#6bcb77', width: 1.5 },
          smooth: true
        },
        {
          name: labels.chartLegend.efficiencyPerPerson,
          type: 'line',
          yAxisIndex: 2,
          data: energyEfficiency.map((item, index) => ({
            value: item.efficiencyPerPerson,
            symbol: 'circle',
            symbolSize: index === currentIndex ? 6 : 3,
            itemStyle: {
              color: '#4d96ff',
              borderWidth: index === currentIndex ? 2 : 0,
              borderColor: '#fff'
            }
          })),
          lineStyle: { color: '#4d96ff', width: 1.5 },
          smooth: true
        }
      ]
    };

    chartInstance.current.setOption(option, true);

    const handleResize = () => chartInstance.current?.resize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [energyEfficiency, currentIndex, language, labels]);

  return (
    <Container>
      <Title>{labels.title}</Title>
      <ChartWrapper ref={chartRef} />
      <MetricCards>
        <MetricCard>
          <div className="value red">
            {currentData.dailyEnergyCost}
            <span className="unit">{labels.unitWan}</span>
          </div>
          <div className="label">{labels.dailyEnergy}</div>
        </MetricCard>
        <MetricCard>
          <div className="value yellow">
            {currentData.energyPerRoom}
            <span className="unit">{labels.unitYuanRoom}</span>
          </div>
          <div className="label">{labels.energyPerRoom}</div>
        </MetricCard>
        <MetricCard>
          <div className="value green">
            {currentData.laborCostRatio}
            <span className="unit">%</span>
          </div>
          <div className="label">{labels.laborCostRatio}</div>
        </MetricCard>
        <MetricCard>
          <div className="value">
            {currentData.efficiencyPerPerson}
            <span className="unit">{labels.unitYuanPerson}</span>
          </div>
          <div className="label">{labels.efficiencyPerPerson}</div>
        </MetricCard>
      </MetricCards>
    </Container>
  );
};

export default StoreEnergyEfficiency;
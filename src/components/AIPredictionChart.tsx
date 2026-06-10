import React, { useEffect, useRef, useMemo } from 'react';
import * as echarts from 'echarts';
import styled from 'styled-components';

const Container = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
`;

const Title = styled.h3`
  font-size: 13px;
  color: #ffffff;
  margin: 0;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 6px;
  
  .icon {
    font-size: 14px;
  }
`;

const StoreTag = styled.span`
  font-size: 10px;
  color: #00f0ff;
  padding: 2px 8px;
  background: rgba(0, 240, 255, 0.15);
  border: 1px solid rgba(0, 240, 255, 0.3);
  border-radius: 10px;
`;

// 核心指标展示
const MetricsRow = styled.div`
  display: flex;
  gap: 12px;
  margin-bottom: 4px;
  padding: 6px 8px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 4px;
`;

const MetricItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  
  .label {
    font-size: 9px;
    color: rgba(255, 255, 255, 0.5);
    margin-bottom: 2px;
  }
  
  .value {
    font-size: 14px;
    font-weight: bold;
    color: #00ff88;
    
    &.yellow {
      color: #ffd93d;
    }
    
    &.blue {
      color: #00f0ff;
    }
    
    .unit {
      font-size: 10px;
      font-weight: normal;
      color: rgba(255, 255, 255, 0.6);
    }
  }
`;

const ChartWrapper = styled.div`
  flex: 1;
  min-height: 0;
`;

const SuggestionBar = styled.div`
  display: flex;
  gap: 8px;
  padding: 5px 10px;
  background: linear-gradient(90deg, rgba(0, 255, 136, 0.08) 0%, rgba(0, 240, 255, 0.05) 100%);
  border: 1px solid rgba(0, 255, 136, 0.2);
  border-radius: 4px;
  margin-top: 4px;
  
  .item {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 10px;
    
    .label {
      color: rgba(255, 255, 255, 0.6);
    }
    
    .value {
      color: #00ff88;
      font-weight: 500;
    }
    
    &:not(:last-child)::after {
      content: '|';
      color: rgba(255, 255, 255, 0.2);
      margin-left: 8px;
    }
  }
`;

interface FutureDayData {
  date: string;
  dayOfWeek: string;
  predictedOccupancy: number;
}

interface PredictionOverall {
  future30DaysOccupancy: number;
  weekendOccupancy: number;
  weekdayOccupancy: number;
  revenuePredictionGrowth: number;
}

interface StorePredictionItem {
  storeName: string;
  predictionOccupancy: string | number;
  storeType: string;
}

interface AIPredictionChartProps {
  prediction: {
    overall: PredictionOverall;
    storePrediction: StorePredictionItem[];
    future30DaysData?: FutureDayData[];
    revenueSuggestions?: {
      weekendPriceAdjustment: {
        type: string;
        percentage: number;
        fromPrice: number;
        toPrice: number;
      };
      weekdayStrategies: Array<{
        stores: string[];
        suggestion: string;
      }>;
    };
  };
  selectedStore: { storeName: string };
}

const generateStorePredictionData = (
  baseData: FutureDayData[] | undefined,
  storeType: string
): FutureDayData[] => {
  if (!baseData) return [];
  
  let modifier = 1;
  switch (storeType) {
    case '业态齐全':
      modifier = 1.08;
      break;
    case '部分业态':
      modifier = 1.02;
      break;
    case '基础业态':
      modifier = 0.97;
      break;
  }
  
  return baseData.map(item => ({
    ...item,
    predictedOccupancy: Math.min(100, parseFloat((item.predictedOccupancy * modifier).toFixed(1)))
  }));
};

const AIPredictionChart: React.FC<AIPredictionChartProps> = ({
  prediction,
  selectedStore
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  const safePrediction = prediction || {
    storePrediction: [],
    future30DaysData: [],
    revenueSuggestions: undefined,
    overall: {
      future30DaysOccupancy: 84.5,
      weekendOccupancy: 91.5,
      weekdayOccupancy: 78.5,
      revenuePredictionGrowth: 7.3
    }
  };

  const currentStorePrediction = useMemo(() => {
    if (!safePrediction.storePrediction || safePrediction.storePrediction.length === 0) {
      return { storeName: selectedStore?.storeName || '', predictionOccupancy: '-', storeType: '业态齐全' };
    }
    return safePrediction.storePrediction.find(item => item.storeName === selectedStore?.storeName) || safePrediction.storePrediction[0];
  }, [safePrediction.storePrediction, selectedStore?.storeName]);

  const storeData = useMemo(() => {
    return generateStorePredictionData(
      safePrediction.future30DaysData,
      currentStorePrediction?.storeType || '业态齐全'
    );
  }, [safePrediction.future30DaysData, currentStorePrediction]);

  const weekendIndices = useMemo(() => {
    const indices: number[] = [];
    const data = safePrediction.future30DaysData || [];
    data.forEach((item, index) => {
      if (item.dayOfWeek === '六' || item.dayOfWeek === '日') {
        indices.push(index);
      }
    });
    return indices;
  }, [safePrediction.future30DaysData]);

  useEffect(() => {
    if (!chartRef.current || !safePrediction.future30DaysData || safePrediction.future30DaysData.length === 0) return;
    
    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    const dates = safePrediction.future30DaysData.map(item => item.date);
    const clusterData = safePrediction.future30DaysData.map(item => item.predictedOccupancy);
    const storePredictions = storeData.map(item => item.predictedOccupancy);

    const markAreas: Array<Array<{ xAxis: string }>> = [];
    let i = 0;
    while (i < dates.length) {
      if (weekendIndices.includes(i)) {
        const start = dates[i];
        let end = start;
        while (i + 1 < dates.length && weekendIndices.includes(i + 1)) {
          i++;
          end = dates[i];
        }
        markAreas.push([{ xAxis: start }, { xAxis: end }]);
      }
      i++;
    }

    const option = {
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(10, 14, 39, 0.95)',
        borderColor: '#00f0ff',
        borderWidth: 1,
        textStyle: { color: '#fff', fontSize: 11 },
        formatter: (params: any) => {
          const date = params[0].axisValue;
          let result = `<div style="font-weight:bold;margin-bottom:4px;">${date}</div>`;
          params.forEach((item: any) => {
            result += `<div style="color:${item.color};margin:2px 0;">${item.seriesName}: ${item.value}%</div>`;
          });
          return result;
        }
      },
      legend: {
        data: ['集群平均', selectedStore?.storeName || '当前门店'],
        top: 0,
        right: 0,
        textStyle: { color: 'rgba(255, 255, 255, 0.7)', fontSize: 9 },
        itemWidth: 12,
        itemHeight: 6
      },
      grid: {
        left: '8%',
        right: '5%',
        top: '20%',
        bottom: '12%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        data: dates,
        axisLine: { lineStyle: { color: 'rgba(0, 240, 255, 0.3)' } },
        axisLabel: {
          color: 'rgba(255, 255, 255, 0.5)',
          fontSize: 8,
          interval: 5
        },
        axisTick: { show: false }
      },
      yAxis: {
        type: 'value',
        min: 70,
        max: 100,
        splitLine: { lineStyle: { color: 'rgba(0, 240, 255, 0.1)' } },
        axisLine: { show: false },
        axisLabel: {
          color: 'rgba(255, 255, 255, 0.5)',
          fontSize: 8,
          formatter: '{value}%'
        }
      },
      series: [
        {
          name: '集群平均',
          type: 'line',
          data: clusterData,
          lineStyle: { 
            color: '#ffd93d', 
            width: 1.5,
            type: 'dashed' as const
          },
          symbol: 'none',
          smooth: true,
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(255, 217, 61, 0.15)' },
              { offset: 1, color: 'rgba(255, 217, 61, 0.02)' }
            ])
          },
          markArea: {
            silent: true,
            data: markAreas,
            itemStyle: {
              color: 'rgba(255, 217, 61, 0.06)'
            }
          }
        },
        {
          name: selectedStore?.storeName || '当前门店',
          type: 'line',
          data: storePredictions,
          lineStyle: { 
            color: '#00f0ff', 
            width: 1.5 
          },
          symbol: 'circle',
          symbolSize: 2,
          itemStyle: { color: '#00f0ff' },
          smooth: true,
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(0, 240, 255, 0.12)' },
              { offset: 1, color: 'rgba(0, 240, 255, 0.02)' }
            ])
          }
        }
      ]
    };

    chartInstance.current.setOption(option, true);

    const handleResize = () => chartInstance.current?.resize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [safePrediction.future30DaysData, storeData, weekendIndices, selectedStore?.storeName]);

  const currentSuggestion = useMemo(() => {
    if (!safePrediction.revenueSuggestions) return null;
    
    const strategy = safePrediction.revenueSuggestions.weekdayStrategies.find(s => 
      s.stores.includes(selectedStore?.storeName || '')
    );
    
    return {
      weekend: `房价上浮${safePrediction.revenueSuggestions.weekendPriceAdjustment.percentage}%`,
      weekday: strategy?.suggestion || '暂无建议'
    };
  }, [safePrediction.revenueSuggestions, selectedStore?.storeName]);

  const overall = safePrediction.overall;

  return (
    <Container>
      <Header>
        <Title>
          <span className="icon">🔮</span>
          AI经营预测
        </Title>
        <StoreTag>
          {selectedStore?.storeName}: {
            typeof currentStorePrediction?.predictionOccupancy === 'string' 
              ? currentStorePrediction.predictionOccupancy 
              : currentStorePrediction?.predictionOccupancy + '%'
          }
        </StoreTag>
      </Header>
      
      {/* 核心指标展示 */}
      <MetricsRow>
        <MetricItem>
          <span className="label">30天平均</span>
          <span className="value">{overall.future30DaysOccupancy}<span className="unit">%</span></span>
        </MetricItem>
        <MetricItem>
          <span className="label">周末</span>
          <span className="value yellow">{overall.weekendOccupancy}<span className="unit">%</span></span>
        </MetricItem>
        <MetricItem>
          <span className="label">工作日</span>
          <span className="value blue">{overall.weekdayOccupancy}<span className="unit">%</span></span>
        </MetricItem>
        <MetricItem>
          <span className="label">营收环比</span>
          <span className="value">+{overall.revenuePredictionGrowth}<span className="unit">%</span></span>
        </MetricItem>
      </MetricsRow>
      
      <ChartWrapper ref={chartRef} />
      
      {currentSuggestion && (
        <SuggestionBar>
          <div className="item">
            <span className="label">周末:</span>
            <span className="value">{currentSuggestion.weekend}</span>
          </div>
          <div className="item">
            <span className="label">工作日:</span>
            <span className="value">{currentSuggestion.weekday}</span>
          </div>
        </SuggestionBar>
      )}
    </Container>
  );
};

export default AIPredictionChart;

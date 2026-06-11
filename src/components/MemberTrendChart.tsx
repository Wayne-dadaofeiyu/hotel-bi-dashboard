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
  margin: 0 0 8px 0;
  font-weight: 500;
`;

const StatsGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 8px;
  flex-shrink: 0;
`;

const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 6px;
  
  &:last-child {
    grid-template-columns: repeat(3, 1fr);
  }
`;

const StatItem = styled.div`
  background: rgba(0, 240, 255, 0.05);
  border: 1px solid rgba(0, 240, 255, 0.15);
  border-radius: 6px;
  padding: 6px 8px;
  text-align: center;
  
  .label {
    font-size: 10px;
    color: rgba(255, 255, 255, 0.6);
    margin-bottom: 2px;
  }
  
  .value {
    font-size: 16px;
    font-weight: bold;
    color: #ffffff;
  }
  
  .unit {
    font-size: 10px;
    color: rgba(255, 255, 255, 0.5);
    margin-left: 2px;
  }
`;

const ChartSection = styled.div`
  flex: 1;
  display: flex;
  gap: 8px;
  min-height: 0;
`;

const MainChart = styled.div`
  flex: 1;
  min-width: 0;
`;

const SmallChart = styled.div`
  width: 130px;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  
  .title {
    font-size: 10px;
    color: rgba(255, 255, 255, 0.7);
    text-align: center;
    margin-bottom: 4px;
  }
  
  .chart {
    flex: 1;
  }
`;

interface MemberData {
  totalMembers: number;
  monthlyNewMembers: number;
  crossStoreRepurchase: number;
  memberConsumptionRatio: number;
  highValueRatio: number;
}

interface MemberTrendChartProps {
  memberData: MemberData;
  memberConsumptionByStore: Array<{ storeName: string; percentage: number }>;
  memberTrendData: Array<{ date: string; totalMembers: number; dailyNew: number }>;
}

const MemberTrendChart: React.FC<MemberTrendChartProps> = ({
  memberData,
  memberConsumptionByStore,
  memberTrendData
}) => {
  const mainChartRef = useRef<HTMLDivElement>(null);
  const mainChartInstance = useRef<echarts.ECharts | null>(null);
  const smallChartRef = useRef<HTMLDivElement>(null);
  const smallChartInstance = useRef<echarts.ECharts | null>(null);
  const { t, language } = useLanguage();

  // 主图表 - 会员增长趋势
  useEffect(() => {
    if (!mainChartRef.current) return;
    
    if (!mainChartInstance.current) {
      mainChartInstance.current = echarts.init(mainChartRef.current);
    }

    const dates = memberTrendData.map(item => item.date);
    const values = memberTrendData.map(item => item.totalMembers);

    const yAxisName = language === 'en' ? 'Members (K)' : '会员数(万)';
    const totalLabel = language === 'en' ? 'Total Members' : '会员总数';
    const newLabel = language === 'en' ? 'New Today' : '日新增';
    const unitLabel = language === 'en' ? 'K' : '万';

    const option = {
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(10, 14, 39, 0.95)',
        borderColor: '#00f0ff',
        borderWidth: 1,
        textStyle: {
          color: '#ffffff',
          fontSize: 10
        },
        formatter: (params: any) => {
          const data = memberTrendData[params[0].dataIndex];
          return `${params[0].axisValue}<br/>${totalLabel}: ${data.totalMembers}${unitLabel}<br/>${newLabel}: ${data.dailyNew}`;
        }
      },
      grid: {
        left: '12%',
        right: '5%',
        top: '15%',
        bottom: '15%'
      },
      xAxis: {
        type: 'category',
        data: dates,
        axisLine: {
          lineStyle: {
            color: 'rgba(0, 240, 255, 0.3)'
          }
        },
        axisLabel: {
          color: 'rgba(255, 255, 255, 0.6)',
          fontSize: 9,
          interval: 4
        },
        axisTick: {
          show: false
        }
      },
      yAxis: {
        type: 'value',
        name: yAxisName,
        nameTextStyle: {
          color: 'rgba(255, 255, 255, 0.5)',
          fontSize: 9
        },
        axisLine: {
          show: false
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
      series: [
        {
          type: 'line',
          data: values,
          smooth: true,
          lineStyle: {
            color: '#00f0ff',
            width: 2
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(0, 240, 255, 0.3)' },
              { offset: 1, color: 'rgba(0, 240, 255, 0.05)' }
            ])
          },
          symbol: 'circle',
          symbolSize: 3,
          itemStyle: {
            color: '#00f0ff'
          }
        }
      ]
    };

    mainChartInstance.current.setOption(option);

    const handleResize = () => {
      mainChartInstance.current?.resize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [memberTrendData, language]);

  // 小图表 - 6店会员消费占比
  useEffect(() => {
    if (!smallChartRef.current) return;
    
    if (!smallChartInstance.current) {
      smallChartInstance.current = echarts.init(smallChartRef.current);
    }

    const option = {
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(10, 14, 39, 0.95)',
        borderColor: '#00f0ff',
        borderWidth: 1,
        textStyle: {
          color: '#ffffff',
          fontSize: 9
        },
        formatter: '{b}: {c}%'
      },
      grid: {
        left: '8%',
        right: '8%',
        top: '10%',
        bottom: '22%'
      },
      xAxis: {
        type: 'category',
        data: memberConsumptionByStore.map(item => {
          const shortName = item.storeName.replace('店', '');
          return language === 'en' 
            ? getStoreName(item.storeName, language).replace(' Hotel', '')
            : shortName;
        }),
        axisLine: {
          lineStyle: {
            color: 'rgba(0, 240, 255, 0.3)'
          }
        },
        axisLabel: {
          color: 'rgba(255, 255, 255, 0.6)',
          fontSize: 8,
          rotate: 30
        },
        axisTick: {
          show: false
        }
      },
      yAxis: {
        type: 'value',
        min: 45,
        max: 60,
        axisLine: {
          show: false
        },
        axisLabel: {
          show: false
        },
        splitLine: {
          show: false
        }
      },
      series: [
        {
          type: 'bar',
          data: memberConsumptionByStore.map(item => item.percentage),
          barWidth: '50%',
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#00ff88' },
              { offset: 1, color: '#00cc6a' }
            ]),
            borderRadius: [2, 2, 0, 0]
          },
          label: {
            show: true,
            position: 'top',
            color: '#00f0ff',
            fontSize: 8,
            formatter: '{c}%'
          }
        }
      ]
    };

    smallChartInstance.current.setOption(option);

    const handleResize = () => {
      smallChartInstance.current?.resize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [memberConsumptionByStore]);

  const unitWan = language === 'en' ? 'K' : '万人';
  const unitPercent = '%';

  return (
    <ChartContainer>
      <ChartTitle>{t('memberFlywheel')}</ChartTitle>
      
      <StatsGrid>
        <StatsRow>
          <StatItem>
            <div className="label">{t('totalMembers')}</div>
            <div className="value">{memberData.totalMembers}<span className="unit">{unitWan}</span></div>
          </StatItem>
          <StatItem>
            <div className="label">{t('monthlyNewMembers')}</div>
            <div className="value">{memberData.monthlyNewMembers}<span className="unit">{unitWan}</span></div>
          </StatItem>
        </StatsRow>
        <StatsRow>
          <StatItem>
            <div className="label">{t('crossStoreRepurchase')}</div>
            <div className="value">{memberData.crossStoreRepurchase}<span className="unit">{unitPercent}</span></div>
          </StatItem>
          <StatItem>
            <div className="label">{t('memberConsumptionRatio')}</div>
            <div className="value">{memberData.memberConsumptionRatio}<span className="unit">{unitPercent}</span></div>
          </StatItem>
          <StatItem>
            <div className="label">{t('highValueMembers')}</div>
            <div className="value">{memberData.highValueRatio}<span className="unit">{unitPercent}</span></div>
          </StatItem>
        </StatsRow>
      </StatsGrid>
      
      <ChartSection>
        <MainChart ref={mainChartRef} />
        <SmallChart>
          <div className="title">{t('memberConsumptionByStore')}</div>
          <div className="chart" ref={smallChartRef} />
        </SmallChart>
      </ChartSection>
    </ChartContainer>
  );
};

export default MemberTrendChart;
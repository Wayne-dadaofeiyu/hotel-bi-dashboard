import React, { useEffect, useRef, useMemo } from 'react';
import * as echarts from 'echarts';
import styled from 'styled-components';
import { useLanguage } from '../i18n/LanguageContext';

const Container = styled.div`
  background: linear-gradient(135deg, rgba(10, 14, 39, 0.8) 0%, rgba(26, 31, 58, 0.8) 100%);
  border: 1px solid rgba(0, 240, 255, 0.2);
  border-radius: 8px;
  padding: 12px;
  min-height: 250px;
  flex-shrink: 0;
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

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

const Title = styled.h3`
  font-size: 14px;
  color: #00f0ff;
  margin: 0;
  padding-left: 10px;
  border-left: 3px solid #00f0ff;
  font-weight: 500;
  letter-spacing: 1px;
`;

const BusinessTypeTag = styled.span<{ $type: string }>`
  background: ${props => {
    switch (props.$type) {
      case '业态齐全': return 'rgba(0, 240, 255, 0.2)';
      case '部分业态': return 'rgba(255, 217, 61, 0.2)';
      case '基础业态': return 'rgba(156, 163, 175, 0.2)';
      case 'Complete': return 'rgba(0, 240, 255, 0.2)';
      case 'Partial Business': return 'rgba(255, 217, 61, 0.2)';
      case 'Basic Business': return 'rgba(156, 163, 175, 0.2)';
      default: return 'rgba(0, 240, 255, 0.2)';
    }
  }};
  border: 1px solid ${props => {
    switch (props.$type) {
      case '业态齐全': return '#00f0ff';
      case '部分业态': return '#ffd93d';
      case '基础业态': return '#9ca3af';
      case 'Complete': return '#00f0ff';
      case 'Partial Business': return '#ffd93d';
      case 'Basic Business': return '#9ca3af';
      default: return '#00f0ff';
    }
  }};
  border-radius: 10px;
  padding: 2px 8px;
  font-size: 10px;
  color: #ffffff;
`;

const ContentWrapper = styled.div`
  flex: 1;
  display: flex;
  min-height: 0;
`;

const RevenueCard = styled.div`
  width: 90px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-right: 1px solid rgba(0, 240, 255, 0.15);
  margin-right: 12px;
  padding-right: 12px;
  flex-shrink: 0;
`;

const RevenueLabel = styled.div`
  font-size: 10px;
  color: rgba(255, 255, 255, 0.6);
  text-align: center;
  line-height: 1.4;
  margin-bottom: 6px;
`;

const RevenueValue = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: #00f0ff;
  
  span {
    font-size: 12px;
    font-weight: normal;
    margin-left: 2px;
  }
`;

const ChartContainer = styled.div`
  flex: 1;
  min-height: 0;
`;

interface ConversionRates {
  roomToBreakfast?: number;
  roomToWestern?: number;
  roomToSpa?: number;
  roomToMeeting?: number;
}

interface BusinessConversionItem {
  storeName: string;
  conversions: ConversionRates;
  totalConversionRevenue: number;
}

interface BusinessConversionChartProps {
  businessConversion: BusinessConversionItem[];
  selectedStore: { storeName: string };
}

// 配色映射
const conversionColorsZh: Record<string, string> = {
  '客房→早餐': '#ffd93d',
  '客房→西餐': '#6bcb77',
  '客房→水疗': '#9b5de5',
  '客房→会议': '#ff6b6b'
};

const conversionColorsEn: Record<string, string> = {
  'Room→Breakfast': '#ffd93d',
  'Room→Restaurant': '#6bcb77',
  'Room→SPA': '#9b5de5',
  'Room→Meeting': '#ff6b6b'
};

const BusinessConversionChart: React.FC<BusinessConversionChartProps> = ({
  businessConversion,
  selectedStore
}) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const { language } = useLanguage();

  // 获取当前门店数据
  const currentData = useMemo(() => {
    return businessConversion.find(item => item.storeName === selectedStore.storeName) || businessConversion[0];
  }, [businessConversion, selectedStore.storeName]);

  // 多语言标签
  const labels = {
    title: language === 'zh' ? '🔄 业态联动转化' : '🔄 Business Conversion',
    conversionRevenue: language === 'zh' ? '联动营收占比' : 'Conversion Revenue',
    businessType: {
      complete: language === 'zh' ? '业态齐全' : 'Complete',
      partial: language === 'zh' ? '部分业态' : 'Partial Business',
      basic: language === 'zh' ? '基础业态' : 'Basic Business'
    },
    conversions: {
      breakfast: language === 'zh' ? '客房→早餐' : 'Room→Breakfast',
      western: language === 'zh' ? '客房→西餐' : 'Room→Restaurant',
      spa: language === 'zh' ? '客房→水疗' : 'Room→SPA',
      meeting: language === 'zh' ? '客房→会议' : 'Room→Meeting'
    }
  };

  // 获取业态类型
  const businessType = useMemo(() => {
    const fullBusinessStores = ['喜来登店', '机场店', '人民路店'];
    const partialBusinessStores = ['杨家坪店', '万科里店'];
    
    if (fullBusinessStores.includes(selectedStore.storeName)) return labels.businessType.complete;
    if (partialBusinessStores.includes(selectedStore.storeName)) return labels.businessType.partial;
    return labels.businessType.basic;
  }, [selectedStore.storeName, labels.businessType]);

  // 配色映射（根据语言）
  const conversionColors = language === 'zh' ? conversionColorsZh : conversionColorsEn;

  // 构建漏斗图数据
  const funnelData = useMemo(() => {
    const data: Array<{ name: string; value: number }> = [];
    if (!currentData) return data;
    
    const { conversions } = currentData;
    
    // 按顺序添加（从大到小）
    if (conversions.roomToBreakfast) {
      data.push({ name: labels.conversions.breakfast, value: conversions.roomToBreakfast });
    }
    if (conversions.roomToWestern) {
      data.push({ name: labels.conversions.western, value: conversions.roomToWestern });
    }
    if (conversions.roomToSpa) {
      data.push({ name: labels.conversions.spa, value: conversions.roomToSpa });
    }
    if (conversions.roomToMeeting) {
      data.push({ name: labels.conversions.meeting, value: conversions.roomToMeeting });
    }
    
    return data;
  }, [currentData, labels.conversions]);

  useEffect(() => {
    if (!chartRef.current) return;
    
    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    const option = {
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(10, 14, 39, 0.95)',
        borderColor: '#00f0ff',
        borderWidth: 1,
        textStyle: { color: '#fff', fontSize: 11 },
        formatter: (params: any) => {
          return `<div style="font-weight:bold;margin-bottom:4px;">${params.name}</div><div style="color:#00f0ff;font-size:14px;">${params.value}%</div>`;
        }
      },
      series: [{
        type: 'funnel',
        left: '10%',
        right: '25%',
        top: '5%',
        bottom: '5%',
        minSize: '20%',
        maxSize: '100%',
        sort: 'descending',
        gap: 3,
        label: {
          show: true,
          position: 'right',
          color: '#ffffff',
          fontSize: 10,
          formatter: '{b}: {c}%',
          distance: 6
        },
        labelLine: {
          show: true,
          length: 12,
          lineStyle: {
            color: 'rgba(0, 240, 255, 0.4)'
          }
        },
        itemStyle: {
          borderWidth: 0,
          borderColor: 'transparent'
        },
        emphasis: {
          label: {
            fontSize: 11,
            fontWeight: 'bold'
          }
        },
        data: funnelData.map((item) => ({
          ...item,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: conversionColors[item.name] || '#00f0ff' },
              { offset: 1, color: `${conversionColors[item.name] || '#00f0ff'}99` }
            ])
          }
        }))
      }]
    };

    chartInstance.current.setOption(option, true);

    const handleResize = () => chartInstance.current?.resize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [funnelData, conversionColors]);

  if (!currentData) return null;

  return (
    <Container>
      <Header>
        <Title>{labels.title}</Title>
        <BusinessTypeTag $type={businessType}>{businessType}</BusinessTypeTag>
      </Header>
      <ContentWrapper>
        <RevenueCard>
          <RevenueLabel>{labels.conversionRevenue}</RevenueLabel>
          <RevenueValue>
            {currentData.totalConversionRevenue}
            <span>%</span>
          </RevenueValue>
        </RevenueCard>
        <ChartContainer ref={chartRef} />
      </ContentWrapper>
    </Container>
  );
};

export default BusinessConversionChart;
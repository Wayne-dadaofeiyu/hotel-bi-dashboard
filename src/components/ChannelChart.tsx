import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import styled from 'styled-components';
import { useLanguage } from '../i18n/LanguageContext';
import { getText, channelLabels } from '../i18n/translations';

const ChartWrapper = styled.div`
  height: 100%;
  width: 100%;
`;

interface ChannelData {
  channelName: string;
  percentage: number;
  color?: string;
}

interface ChannelChartProps {
  data?: ChannelData[];
}

// 渠道名称映射
const channelNameMap: Record<string, { zh: string; en: string }> = {
  '大客户/协议单位': { zh: '大客户/协议单位', en: 'Corporate Accounts' },
  'OTA平台': { zh: 'OTA平台', en: 'OTA Platform' },
  'TMC商旅': { zh: 'TMC商旅', en: 'TMC Business Travel' },
  '新媒体': { zh: '新媒体', en: 'New Media' },
  '微信小程序': { zh: '微信小程序', en: 'WeChat Mini App' },
  '散客': { zh: '散客', en: 'Walk-in' },
};

// 方案中的真实数据
const defaultChannelData: ChannelData[] = [
  { channelName: '大客户/协议单位', percentage: 33.2, color: '#ff6b6b' },
  { channelName: 'OTA平台', percentage: 25.1, color: '#ffd93d' },
  { channelName: 'TMC商旅', percentage: 17.9, color: '#6bcb77' },
  { channelName: '新媒体', percentage: 11.3, color: '#4d96ff' },
  { channelName: '微信小程序', percentage: 8.1, color: '#9b5de5' },
  { channelName: '散客', percentage: 4.4, color: '#f15bb5' }
];

const ChannelChart: React.FC<ChannelChartProps> = ({ data = defaultChannelData }) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const { language } = useLanguage();

  // 翻译渠道名称
  const getChannelName = (name: string): string => {
    const mapping = channelNameMap[name];
    return mapping ? mapping[language] : name;
  };

  useEffect(() => {
    if (!chartRef.current) return;
    
    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    // 系列名称多语言
    const seriesName = language === 'zh' ? '客源渠道' : 'Guest Channels';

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
        formatter: '{b}: {c}%'
      },
      legend: {
        orient: 'vertical',
        right: '5%',
        top: 'center',
        textStyle: {
          color: '#ffffff',
          fontSize: 11
        },
        itemWidth: 10,
        itemHeight: 10,
        itemGap: 6
      },
      series: [
        {
          name: seriesName,
          type: 'pie',
          radius: ['35%', '60%'],
          center: ['35%', '50%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 3,
            borderColor: 'rgba(10, 14, 39, 0.8)',
            borderWidth: 1
          },
          label: {
            show: true,
            position: 'outside',
            color: '#ffffff',
            fontSize: 10,
            formatter: '{c}%',
            distanceToLabelLine: 3
          },
          labelLine: {
            show: true,
            length: 8,
            length2: 6,
            lineStyle: {
              color: 'rgba(0, 240, 255, 0.3)'
            }
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 12,
              fontWeight: 'bold'
            },
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 240, 255, 0.5)'
            }
          },
          data: data.map(item => ({
            value: item.percentage,
            name: getChannelName(item.channelName),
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
  }, [data, language]);

  return (
    <ChartWrapper ref={chartRef} />
  );
};

export default ChannelChart;
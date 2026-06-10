import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

interface ServiceQualityChartProps {
  data: {
    checkIn: number;
    roomClean: number;
    frontDesk: number;
    concierge: number;
    restaurant: number;
    gym: number;
  };
}

const ServiceQualityChart: React.FC<ServiceQualityChartProps> = ({ data }) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    const option = {
      tooltip: {
        backgroundColor: 'rgba(10, 30, 60, 0.9)',
        borderColor: '#00d4ff',
        borderWidth: 1,
        textStyle: {
          color: '#fff'
        }
      },
      radar: {
        indicator: [
          { name: '入住办理', max: 100 },
          { name: '客房清洁', max: 100 },
          { name: '前台服务', max: 100 },
          { name: '礼宾服务', max: 100 },
          { name: '餐饮服务', max: 100 },
          { name: '健身设施', max: 100 }
        ],
        center: ['50%', '55%'],
        radius: '65%',
        axisName: {
          color: 'rgba(255, 255, 255, 0.7)',
          fontSize: 10
        },
        splitArea: {
          areaStyle: {
            color: ['rgba(0, 212, 255, 0.02)', 'rgba(0, 212, 255, 0.04)']
          }
        },
        axisLine: {
          lineStyle: {
            color: 'rgba(0, 212, 255, 0.2)'
          }
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(0, 212, 255, 0.2)'
          }
        }
      },
      series: [{
        type: 'radar',
        data: [{
          value: [
            data.checkIn,
            data.roomClean,
            data.frontDesk,
            data.concierge,
            data.restaurant,
            data.gym
          ],
          name: '服务质量',
          symbol: 'circle',
          symbolSize: 4,
          lineStyle: {
            color: '#00d4ff',
            width: 2
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(0, 212, 255, 0.4)' },
              { offset: 1, color: 'rgba(0, 212, 255, 0.1)' }
            ])
          },
          itemStyle: {
            color: '#00d4ff'
          }
        }]
      }]
    };

    chartInstance.current.setOption(option);

    const handleResize = () => {
      chartInstance.current?.resize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [data]);

  return <div ref={chartRef} style={{ width: '100%', height: '100%' }} />;
};

export default ServiceQualityChart;

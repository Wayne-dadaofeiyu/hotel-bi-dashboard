import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

interface RoomTypeChartProps {
  data: Array<{ type: string; count: number; occupancy: number; revenue: number }>;
}

const RoomTypeChart: React.FC<RoomTypeChartProps> = ({ data }) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    const total = data.reduce((sum, item) => sum + item.count, 0);

    const option = {
      tooltip: {
        trigger: 'item',
        backgroundColor: 'rgba(10, 30, 60, 0.9)',
        borderColor: '#00d4ff',
        borderWidth: 1,
        textStyle: {
          color: '#fff'
        },
        formatter: (params: any) => {
          const item = data.find(d => d.type === params.name);
          return `${params.name}<br/>` +
            `房间数: ${params.value} (${params.percent}%)<br/>` +
            `入住率: ${item?.occupancy}%<br/>` +
            `营收: ${item?.revenue}万`;
        }
      },
      legend: {
        orient: 'vertical',
        right: '5%',
        top: 'center',
        textStyle: {
          color: 'rgba(255, 255, 255, 0.7)',
          fontSize: 11
        },
        itemWidth: 10,
        itemHeight: 10
      },
      series: [{
        type: 'pie',
        radius: ['45%', '70%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 5,
          borderColor: 'rgba(10, 22, 40, 0.8)',
          borderWidth: 2
        },
        label: {
          show: false
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 12,
            fontWeight: 'bold',
            color: '#fff'
          },
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 212, 255, 0.5)'
          }
        },
        data: data.map((item, index) => ({
          value: item.count,
          name: item.type,
          itemStyle: {
            color: ['#00d4ff', '#00ff88', '#ff6b6b', '#ffc107', '#a855f7'][index]
          }
        }))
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

export default RoomTypeChart;

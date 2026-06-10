import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

interface GuestSourceChartProps {
  data: Array<{ source: string; percentage: number; count: number }>;
}

const GuestSourceChart: React.FC<GuestSourceChartProps> = ({ data }) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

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
          const item = data.find(d => d.source === params.name);
          return `${params.name}<br/>` +
            `占比: ${params.percent}%<br/>` +
            `客人数: ${item?.count}人`;
        }
      },
      series: [{
        type: 'pie',
        radius: ['50%', '75%'],
        center: ['50%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 5,
          borderColor: 'rgba(10, 22, 40, 0.8)',
          borderWidth: 2
        },
        label: {
          show: true,
          position: 'outside',
          color: 'rgba(255, 255, 255, 0.8)',
          fontSize: 10,
          formatter: '{b}\n{d}%'
        },
        labelLine: {
          show: true,
          lineStyle: {
            color: 'rgba(0, 212, 255, 0.3)'
          }
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 212, 255, 0.5)'
          }
        },
        data: data.map((item, index) => ({
          value: item.percentage,
          name: item.source,
          itemStyle: {
            color: ['#00d4ff', '#00ff88', '#ffc107', '#ff6b6b', '#a855f7'][index]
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

export default GuestSourceChart;

import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

interface RevenueChartProps {
  data: Array<{ month: string; revenue: number; occupancyRate: number; revPAR: number }>;
}

const RevenueChart: React.FC<RevenueChartProps> = ({ data }) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    const option = {
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(10, 30, 60, 0.9)',
        borderColor: '#00d4ff',
        borderWidth: 1,
        textStyle: {
          color: '#fff'
        }
      },
      grid: {
        left: '10%',
        right: '5%',
        top: '15%',
        bottom: '15%'
      },
      xAxis: {
        type: 'category',
        data: data.map(item => item.month),
        axisLine: {
          lineStyle: {
            color: 'rgba(0, 212, 255, 0.3)'
          }
        },
        axisLabel: {
          color: 'rgba(255, 255, 255, 0.7)',
          fontSize: 10
        }
      },
      yAxis: {
        type: 'value',
        name: '营收(万元)',
        nameTextStyle: {
          color: 'rgba(255, 255, 255, 0.7)',
          fontSize: 10
        },
        axisLine: {
          lineStyle: {
            color: 'rgba(0, 212, 255, 0.3)'
          }
        },
        axisLabel: {
          color: 'rgba(255, 255, 255, 0.7)',
          fontSize: 10
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(0, 212, 255, 0.1)'
          }
        }
      },
      series: [{
        name: '营收',
        type: 'bar',
        data: data.map(item => item.revenue),
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#00d4ff' },
            { offset: 1, color: '#0099cc' }
          ])
        },
        barWidth: '50%'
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

export default RevenueChart;

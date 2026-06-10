import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

interface StaffPerformanceChartProps {
  data: Array<{
    department: string;
    staff: number;
    efficiency: number;
    satisfaction: number;
  }>;
}

const StaffPerformanceChart: React.FC<StaffPerformanceChartProps> = ({ data }) => {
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
        },
        axisPointer: {
          type: 'shadow'
        }
      },
      legend: {
        data: ['工作效率', '满意度'],
        textStyle: {
          color: 'rgba(255, 255, 255, 0.7)',
          fontSize: 10
        },
        top: 0
      },
      grid: {
        left: '10%',
        right: '10%',
        top: '25%',
        bottom: '20%'
      },
      xAxis: {
        type: 'category',
        data: data.map(item => item.department),
        axisLine: {
          lineStyle: {
            color: 'rgba(0, 212, 255, 0.3)'
          }
        },
        axisLabel: {
          color: 'rgba(255, 255, 255, 0.7)',
          fontSize: 10,
          interval: 0,
          rotate: 15
        }
      },
      yAxis: {
        type: 'value',
        min: 80,
        max: 100,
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
      series: [
        {
          name: '工作效率',
          type: 'bar',
          data: data.map(item => item.efficiency),
          barWidth: '30%',
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#00d4ff' },
              { offset: 1, color: '#0099cc' }
            ])
          }
        },
        {
          name: '满意度',
          type: 'bar',
          data: data.map(item => item.satisfaction),
          barWidth: '30%',
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#00ff88' },
              { offset: 1, color: '#00cc6a' }
            ])
          }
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
  }, [data]);

  return <div ref={chartRef} style={{ width: '100%', height: '100%' }} />;
};

export default StaffPerformanceChart;

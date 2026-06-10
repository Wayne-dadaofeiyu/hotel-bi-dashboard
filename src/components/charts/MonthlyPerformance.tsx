import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

interface MonthlyPerformanceProps {
  data: Array<{ month: string; revenue: number; occupancyRate: number; revPAR: number }>;
}

const MonthlyPerformance: React.FC<MonthlyPerformanceProps> = ({ data }) => {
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
      legend: {
        data: ['入住率', 'RevPAR'],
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
          fontSize: 9
        }
      },
      yAxis: [
        {
          type: 'value',
          name: '入住率(%)',
          nameTextStyle: {
            color: 'rgba(255, 255, 255, 0.7)',
            fontSize: 9
          },
          min: 75,
          max: 95,
          axisLine: {
            lineStyle: {
              color: 'rgba(0, 212, 255, 0.3)'
            }
          },
          axisLabel: {
            color: 'rgba(255, 255, 255, 0.7)',
            fontSize: 9
          },
          splitLine: {
            lineStyle: {
              color: 'rgba(0, 212, 255, 0.1)'
            }
          }
        },
        {
          type: 'value',
          name: 'RevPAR',
          nameTextStyle: {
            color: 'rgba(255, 255, 255, 0.7)',
            fontSize: 9
          },
          axisLine: {
            lineStyle: {
              color: 'rgba(0, 212, 255, 0.3)'
            }
          },
          axisLabel: {
            color: 'rgba(255, 255, 255, 0.7)',
            fontSize: 9
          },
          splitLine: {
            show: false
          }
        }
      ],
      series: [
        {
          name: '入住率',
          type: 'line',
          data: data.map(item => item.occupancyRate),
          smooth: true,
          symbol: 'circle',
          symbolSize: 4,
          lineStyle: {
            color: '#00d4ff',
            width: 2
          },
          itemStyle: {
            color: '#00d4ff'
          }
        },
        {
          name: 'RevPAR',
          type: 'bar',
          yAxisIndex: 1,
          data: data.map(item => item.revPAR),
          barWidth: '30%',
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(0, 255, 136, 0.8)' },
              { offset: 1, color: 'rgba(0, 255, 136, 0.3)' }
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

export default MonthlyPerformance;

import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts/core';
import { TooltipComponent, GridComponent, DatasetComponent } from 'echarts/components';
import { LineChart } from 'echarts/charts';
import { CanvasRenderer } from 'echarts/renderers';
import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';

echarts.use([TooltipComponent, GridComponent, DatasetComponent, LineChart, CanvasRenderer]);

interface Props {
  data: {
    cronProduct: string;
    countBU: number;
    cronStudyReview: string;
    busName: string;
  }[];
  height?: string;
}

export const CustomAreaChartLob: React.FC<Props> = ({ data, height = '400px' }) => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.EChartsType | null>(null);
  const { t } = useTranslation();
  const theme = useTheme();
  const axisColor = theme.palette.graphs.font;

  useEffect(() => {
    if (!chartRef.current || data.length === 0) return;

    const chart = echarts.init(chartRef.current);
    chartInstance.current = chart;

    const option = {
      tooltip: {
        trigger: 'axis',
        formatter: (params: any) => {
          const d = params[0];
          return `
            <div style="font-family:'Inter'; font-size: 0.875rem;">
              <div style="margin-bottom: 4px; font-weight: 600;">${d.name}</div>
              <div style="color:#2563EB;">
                ${t('dashboard.cards.byBu.tooltip.quantity')}: ${d.value}
              </div>
            </div>
          `;
        },
        axisPointer: {
          type: 'line',
        },
      },
      grid: {
        left: '5%',
        right: '4%',
        bottom: '3%',
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        data: data.map((d) => d.busName),
        boundaryGap: false,
        axisLabel: {
          interval: 0,
          color: axisColor,
          formatter: (value: string) => (value.length > 11 ? `${value.slice(0, 11)}...` : value),
        },
        axisTick: {
          alignWithLabel: true,
        },
        axisLine: {
          lineStyle: {
            color: '#d4c9c9',
          },
        },
      },
      yAxis: {
        type: 'value',
        axisLabel: {
          color: axisColor,
        },
        splitLine: {
          show: true,
          lineStyle: {
            color: '#3d3d3d6e',
            type: 'dashed',
          },
        },
      },
      series: [
        {
          data: data.map((d) => d.countBU),
          type: 'line',
          areaStyle: {
            color: '#E6E8F2',
          },
          lineStyle: {
            color: '#165dff',
            width: 2,
          },
          symbol: 'none',
          smooth: true,
        },
      ],
    };

    chart.setOption(option);

    const resizeObserver = new ResizeObserver(() => {
      chart.resize();
    });
    resizeObserver.observe(chartRef.current);

    return () => {
      resizeObserver.disconnect();
      chart.dispose();
    };
  }, [data, theme, t]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
      <div
        style={{
          fontSize: '0.875rem',
          color: axisColor,
          marginLeft: '1rem',
          marginBottom: '-1.3rem',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {t('dashboard.cards.byBu.tooltip.quantity')}
      </div>

      <Box
        sx={{
          width: 'auto',
          overflowX: 'auto',
          paddingRight: 2,
          marginRight: '-1rem',
        }}
      >
        <div
          ref={chartRef}
          style={{
            width: `${Math.max(data.length * 60, 600)}px`,
            height,
            minWidth: '100%',
          }}
        />
      </Box>
    </Box>
  );
};
